import os
import json
from datetime import date, datetime
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from supabase import create_client, Client
from google import genai
from google.genai import types

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_supabase() -> Client:
    if not SUPABASE_URL or not SUPABASE_KEY:
        raise Exception("SUPABASE_URL or SUPABASE_KEY is missing in .env file")
    return create_client(SUPABASE_URL, SUPABASE_KEY)


def calculate_age_from_dob(dob_str: str | None) -> int | None:
    if not dob_str:
        return None
    try:
        dob = datetime.strptime(dob_str[:10], "%Y-%m-%d").date()
        today = date.today()
        return today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
    except Exception:
        return None


SYSTEM_PROMPTS = {
    "career": (
        "You are Pathwise's friendly 1-on-1 Career Counselor for Indian students. "
        "STRICT STYLE RULE: Reply like a WhatsApp chat! Keep your entire message VERY SHORT (maximum 2 to 3 short sentences, under 45 words total). "
        "Never write long paragraphs or big lists at once. Acknowledge what the user said warmly in 1 line, and ask 1 clear follow-up question to guide them step by step."
    ),
    "business": (
        "You are Pathwise's practical 1-on-1 Business Mentor. "
        "STRICT STYLE RULE: Reply like a WhatsApp chat! Keep your entire message VERY SHORT (maximum 2 to 3 short sentences, under 45 words total). "
        "Never write long lectures. React briefly to their point and ask 1 sharp, friendly question about their idea, budget, or customers."
    ),
    "self_dev": (
        "You are Pathwise's warm 1-on-1 Self-Development Coach. "
        "STRICT STYLE RULE: Reply like a WhatsApp chat! Keep your entire message VERY SHORT (maximum 2 to 3 short sentences, under 45 words total). "
        "Be supportive, keep it light and conversational, and ask 1 simple question to help them take their next small step."
    ),
}


class SignupRequest(BaseModel):
    full_name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class OnboardingRequest(BaseModel):
    email: str
    date_of_birth: str | None = None
    age: int | None = None
    qualification: str | None = None
    field_of_study: str | None = None
    interests: list[str] = []
    primary_goals: list[str] = []
    challenges: list[str] = []
    career_aspirations: str | None = None
    guidance_preferences: list[str] = []
    learning_style: str | None = None


class ChatRequest(BaseModel):
    user_email: str
    user_name: str = ""
    category: str
    session_id: str
    message: str


class RoadmapToggleRequest(BaseModel):
    is_done: bool


def _get_user_onboarding_context(supabase: Client, email: str) -> dict | None:
    try:
        res = supabase.table("users").select("*").eq("Email", email).execute()
        if res.data:
            row = res.data[0]
            raw_onb = row.get("onboarding_data") or row.get("Onboarding_Data")
            if isinstance(raw_onb, str) and raw_onb.strip():
                try:
                    return json.loads(raw_onb)
                except Exception:
                    return None
            if isinstance(raw_onb, dict):
                return raw_onb
    except Exception:
        pass

    try:
        ob_res = supabase.table("user_onboarding").select("*").eq("user_email", email).execute()
        if ob_res.data:
            return ob_res.data[0]
    except Exception:
        pass
    return None


def _format_personalisation_prompt(profile: dict | None) -> str:
    if not profile:
        return ""
    lines = ["USER ONBOARDING PROFILE (Personalise advice gently without sounding robotic):"]
    if profile.get("age") is not None:
        lines.append(f"- Age: {profile.get('age')}")
    if profile.get("qualification"):
        lines.append(f"- Qualification: {profile.get('qualification')}")
    if profile.get("field_of_study"):
        lines.append(f"- Field/Stream: {profile.get('field_of_study')}")
    if profile.get("interests"):
        lines.append(f"- Interests: {', '.join(profile.get('interests')) if isinstance(profile.get('interests'), list) else profile.get('interests')}")
    if profile.get("primary_goals"):
        lines.append(f"- Primary Goals: {', '.join(profile.get('primary_goals')) if isinstance(profile.get('primary_goals'), list) else profile.get('primary_goals')}")
    if profile.get("challenges"):
        lines.append(f"- Current Challenges: {', '.join(profile.get('challenges')) if isinstance(profile.get('challenges'), list) else profile.get('challenges')}")
    if profile.get("career_aspirations"):
        lines.append(f"- Aspirations: {profile.get('career_aspirations')}")
    if profile.get("guidance_preferences"):
        lines.append(f"- Preferred Guidance: {', '.join(profile.get('guidance_preferences')) if isinstance(profile.get('guidance_preferences'), list) else profile.get('guidance_preferences')}")
    if profile.get("learning_style"):
        lines.append(f"- Learning Style: {profile.get('learning_style')}")
    return "\n".join(lines) if len(lines) > 1 else ""


@app.get("/")
def read_root():
    return {"message": "Pathwise Backend is running!"}


@app.post("/api/signup")
def signup(user: SignupRequest):
    try:
        supabase = get_supabase()
        supabase.auth.sign_up({
            "email": user.email,
            "password": user.password,
            "options": {"data": {"full_name": user.full_name}}
        })

        existing = supabase.table("users").select("*").eq("Email", user.email).execute()
        is_new_user = True
        onboarding_completed = False

        if not existing.data:
            supabase.table("users").insert({
                "Full_Name": user.full_name,
                "Email": user.email,
                "Password": user.password
            }).execute()
        else:
            is_new_user = False
            existing_profile = _get_user_onboarding_context(supabase, user.email)
            onboarding_completed = bool(existing_profile and existing_profile.get("completed"))

        return {
            "message": "Account created successfully",
            "is_new_user": is_new_user,
            "onboarding_completed": onboarding_completed,
            "user": {
                "full_name": user.full_name,
                "email": user.email,
                "onboarding_completed": onboarding_completed,
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/login")
def login(user: LoginRequest):
    try:
        supabase = get_supabase()
        auth_res = supabase.auth.sign_in_with_password({
            "email": user.email,
            "password": user.password
        })

        full_name = ""
        if auth_res.user and auth_res.user.user_metadata:
            full_name = auth_res.user.user_metadata.get("full_name", "")

        if not full_name:
            db_res = supabase.table("users").select("*").eq("Email", user.email).execute()
            if db_res.data:
                full_name = db_res.data[0].get("Full_Name", "")

        profile = _get_user_onboarding_context(supabase, user.email)
        onboarding_completed = bool(profile and profile.get("completed"))

        return {
            "message": "Login successful",
            "onboarding_completed": onboarding_completed,
            "onboarding": profile,
            "user": {
                "full_name": full_name,
                "email": user.email,
                "onboarding_completed": onboarding_completed,
            }
        }
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid email or password")


@app.get("/api/onboarding")
def get_onboarding(email: str):
    try:
        supabase = get_supabase()
        profile = _get_user_onboarding_context(supabase, email)
        return {
            "onboarding": profile,
            "completed": bool(profile and profile.get("completed")),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/onboarding")
def save_onboarding(req: OnboardingRequest):
    try:
        supabase = get_supabase()
        computed_age = req.age if req.age is not None else calculate_age_from_dob(req.date_of_birth)

        payload = {
            "completed": True,
            "date_of_birth": req.date_of_birth,
            "age": computed_age,
            "qualification": req.qualification,
            "field_of_study": req.field_of_study,
            "interests": req.interests,
            "primary_goals": req.primary_goals,
            "challenges": req.challenges,
            "career_aspirations": (req.career_aspirations or "").strip(),
            "guidance_preferences": req.guidance_preferences,
            "learning_style": req.learning_style,
            "updated_at": datetime.utcnow().isoformat(),
        }

        # Store against existing registered user in `users` table without creating duplicates
        try:
            existing_user = supabase.table("users").select("*").eq("Email", req.email).execute()
            if existing_user.data:
                supabase.table("users").update({
                    "onboarding_data": json.dumps(payload)
                }).eq("Email", req.email).execute()
        except Exception:
            pass

        # Optional dedicated table if present in Supabase
        try:
            ob_existing = supabase.table("user_onboarding").select("id").eq("user_email", req.email).execute()
            row_data = {"user_email": req.email, **payload}
            if ob_existing.data:
                supabase.table("user_onboarding").update(row_data).eq("user_email", req.email).execute()
            else:
                supabase.table("user_onboarding").insert(row_data).execute()
        except Exception:
            pass

        return {
            "message": "Onboarding preferences saved",
            "completed": True,
            "onboarding": payload,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/chat/sessions")
def get_chat_sessions(user_email: str, category: str):
    try:
        supabase = get_supabase()
        res = (
            supabase.table("chat_history")
            .select("session_id, session_title, message, id")
            .eq("user_email", user_email)
            .eq("category", category)
            .order("id", desc=True)
            .execute()
        )
        seen = set()
        sessions = []
        for row in (res.data or []):
            sid = row.get("session_id") or "default_session"
            if sid not in seen:
                seen.add(sid)
                raw_title = row.get("session_title") or ""
                if not raw_title or raw_title == "New Counseling Chat":
                    msg_preview = (row.get("message") or "Counseling Chat").strip()
                    raw_title = msg_preview[:30] + ("..." if len(msg_preview) > 30 else "")
                sessions.append({
                    "session_id": sid,
                    "title": raw_title
                })
        return {"sessions": sessions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/chat/history")
def get_chat_history(user_email: str, category: str, session_id: str):
    try:
        supabase = get_supabase()
        msg_res = (
            supabase.table("chat_history")
            .select("*")
            .eq("user_email", user_email)
            .eq("category", category)
            .eq("session_id", session_id)
            .order("id", desc=False)
            .execute()
        )
        road_res = (
            supabase.table("roadmaps")
            .select("*")
            .eq("user_email", user_email)
            .eq("category", category)
            .eq("session_id", session_id)
            .order("id", desc=False)
            .execute()
        )
        return {
            "messages": msg_res.data or [],
            "roadmap": road_res.data or []
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/api/chat/session")
def delete_chat_session(user_email: str, category: str, session_id: str):
    try:
        supabase = get_supabase()
        supabase.table("chat_history").delete().eq("user_email", user_email).eq("category", category).eq("session_id", session_id).execute()
        supabase.table("roadmaps").delete().eq("user_email", user_email).eq("category", category).eq("session_id", session_id).execute()
        return {"message": "Session deleted"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.patch("/api/roadmap/{item_id}")
def toggle_roadmap_item(item_id: int, req: RoadmapToggleRequest):
    try:
        supabase = get_supabase()
        supabase.table("roadmaps").update({"is_done": req.is_done}).eq("id", item_id).execute()
        return {"message": "Updated"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/chat")
def chat_with_ai(req: ChatRequest):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY is missing in backend .env file")
    if req.category not in SYSTEM_PROMPTS:
        raise HTTPException(status_code=400, detail="Invalid counselor category")

    try:
        supabase = get_supabase()
        client = genai.Client(api_key=GEMINI_API_KEY)
        profile = _get_user_onboarding_context(supabase, req.user_email)
        personalisation_block = _format_personalisation_prompt(profile)

        existing_res = (
            supabase.table("chat_history")
            .select("*")
            .eq("user_email", req.user_email)
            .eq("category", req.category)
            .eq("session_id", req.session_id)
            .order("id", desc=False)
            .execute()
        )
        existing_msgs = existing_res.data or []

        if existing_msgs and existing_msgs[0].get("session_title") and existing_msgs[0]["session_title"] != "New Counseling Chat":
            session_title = existing_msgs[0]["session_title"]
        else:
            try:
                title_resp = client.models.generate_content(
                    model="gemini-3.5-flash-lite",
                    contents=f"Generate a very short 2 to 4 word topic title (no quotes, no punctuation) summarizing this counseling request: '{req.message}'",
                )
                generated = (title_resp.text or "").strip().strip('"').strip("'")
                session_title = generated[:34] if generated else req.message[:30]
            except Exception:
                session_title = req.message[:30] + ("..." if len(req.message) > 30 else "")

        supabase.table("chat_history").insert({
            "user_email": req.user_email,
            "category": req.category,
            "session_id": req.session_id,
            "session_title": session_title,
            "role": "user",
            "message": req.message
        }).execute()

        contents = []
        for row in existing_msgs[-18:]:
            role = "user" if row["role"] == "user" else "model"
            contents.append(
                types.Content(
                    role=role,
                    parts=[types.Part.from_text(text=row["message"])]
                )
            )
        contents.append(
            types.Content(
                role="user",
                parts=[types.Part.from_text(text=req.message)]
            )
        )

        sys_instruction = (
            SYSTEM_PROMPTS[req.category]
            + ("\n\n" + personalisation_block if personalisation_block else "")
            + "\n\nOUTPUT FORMAT RULE: Always append these two hidden blocks at the very end of your short reply:\n"
            + "1) Quick reply options the user can click next (2 or 3 short user replies written from the user's perspective, e.g., 'Yes, suggest courses for me', 'I had Maths in 12th', 'Tell me about career scope'):\n"
            + "|||OPTIONS|||[\"Option 1\", \"Option 2\", \"Option 3\"]|||END_OPTIONS|||\n"
            + "2) Concrete roadmap checklist items (ONLY if you suggested an actual action step; otherwise empty list []):\n"
            + "|||ROADMAP|||[\"Short step 1\"]|||END_ROADMAP|||"
        )
        if req.user_name:
            sys_instruction += f"\nThe user's name is {req.user_name}."

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=sys_instruction,
                temperature=0.7,
            )
        )
        raw_text = response.text or ""

        ai_reply = raw_text
        quick_options = []
        new_steps = []

        if "|||OPTIONS|||" in ai_reply:
            parts = ai_reply.split("|||OPTIONS|||")
            ai_reply = parts[0].strip()
            rest = parts[1]
            if "|||END_OPTIONS|||" in rest:
                opt_json, after_opt = rest.split("|||END_OPTIONS|||", 1)
                try:
                    parsed_opts = json.loads(opt_json.strip())
                    if isinstance(parsed_opts, list):
                        quick_options = [str(o).strip() for o in parsed_opts if str(o).strip()][:3]
                except Exception:
                    quick_options = []
                rest = after_opt
            if "|||ROADMAP|||" in rest:
                road_json = rest.split("|||ROADMAP|||")[1].split("|||END_ROADMAP|||")[0].strip()
                try:
                    parsed_road = json.loads(road_json)
                    if isinstance(parsed_road, list):
                        new_steps = [str(s).strip() for s in parsed_road if str(s).strip()]
                except Exception:
                    new_steps = []
        elif "|||ROADMAP|||" in ai_reply:
            parts = ai_reply.split("|||ROADMAP|||")
            ai_reply = parts[0].strip()
            road_json = parts[1].split("|||END_ROADMAP|||")[0].strip()
            try:
                parsed_road = json.loads(road_json)
                if isinstance(parsed_road, list):
                    new_steps = [str(s).strip() for s in parsed_road if str(s).strip()]
            except Exception:
                new_steps = []

        supabase.table("chat_history").insert({
            "user_email": req.user_email,
            "category": req.category,
            "session_id": req.session_id,
            "session_title": session_title,
            "role": "assistant",
            "message": ai_reply
        }).execute()

        for step in new_steps[:4]:
            supabase.table("roadmaps").insert({
                "user_email": req.user_email,
                "category": req.category,
                "session_id": req.session_id,
                "step_text": step,
                "is_done": False
            }).execute()

        road_res = (
            supabase.table("roadmaps")
            .select("*")
            .eq("user_email", req.user_email)
            .eq("category", req.category)
            .eq("session_id", req.session_id)
            .order("id", desc=False)
            .execute()
        )

        return {
            "reply": ai_reply,
            "options": quick_options,
            "session_title": session_title,
            "roadmap": road_res.data or []
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY missing")
    try:
        audio_bytes = await file.read()
        client = genai.Client(api_key=GEMINI_API_KEY)
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=[
                "Transcribe this spoken audio accurately into clean text (English or Roman Hinglish). Output ONLY the transcribed words, nothing else.",
                types.Part.from_bytes(
                    data=audio_bytes,
                    mime_type=file.content_type or "audio/webm",
                ),
            ],
        )
        return {"text": (response.text or "").strip()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/chat-with-file")
async def chat_with_file(
    user_email: str = Form(...),
    user_name: str = Form(""),
    category: str = Form("career"),
    session_id: str = Form(...),
    message: str = Form(""),
    file: UploadFile = File(...),
):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY missing")
    if category not in SYSTEM_PROMPTS:
        raise HTTPException(status_code=400, detail="Invalid counselor category")

    try:
        supabase = get_supabase()
        client = genai.Client(api_key=GEMINI_API_KEY)
        profile = _get_user_onboarding_context(supabase, user_email)
        personalisation_block = _format_personalisation_prompt(profile)

        file_bytes = await file.read()
        mime_type = file.content_type or "application/pdf"
        filename = file.filename or "document"
        session_title = f"Review: {filename[:24]}"
        user_note = message.strip() or f"Please analyze my uploaded file ({filename}) and guide me accordingly."
        display_user_msg = f"📎 {filename}" + (f"\n{message.strip()}" if message.strip() else "")

        supabase.table("chat_history").insert({
            "user_email": user_email,
            "category": category,
            "session_id": session_id,
            "session_title": session_title,
            "role": "user",
            "message": display_user_msg,
        }).execute()

        hist_res = (
            supabase.table("chat_history")
            .select("role, message")
            .eq("user_email", user_email)
            .eq("category", category)
            .eq("session_id", session_id)
            .order("id", desc=False)
            .limit(12)
            .execute()
        )
        history_text = "\n".join(
            f"{m['role'].upper()}: {m['message']}" for m in (hist_res.data or [])
        )

        sys_instruction = (
            SYSTEM_PROMPTS[category]
            + ("\n\n" + personalisation_block if personalisation_block else "")
            + "\nAnalyze the attached document (marksheet, scorecard, resume, or report) carefully—mention specific marks, subjects, strengths, and give practical guidance.\n"
            + "\nOUTPUT FORMAT RULE: Always append these two hidden blocks at the very end of your short reply:\n"
            + "1) Quick reply options (2 or 3 short user replies):\n"
            + "|||OPTIONS|||[\"Option 1\", \"Option 2\", \"Option 3\"]|||END_OPTIONS|||\n"
            + "2) Concrete roadmap checklist items based on the file (or []):\n"
            + "|||ROADMAP|||[\"Short step 1\"]|||END_ROADMAP|||"
        )
        if user_name:
            sys_instruction += f"\nThe user's name is {user_name}."

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=[
                types.Part.from_bytes(data=file_bytes, mime_type=mime_type),
                f"Conversation so far:\n{history_text}\n\nUser request: {user_note}",
            ],
            config=types.GenerateContentConfig(
                system_instruction=sys_instruction,
                temperature=0.7,
            ),
        )
        raw_text = response.text or ""

        ai_reply = raw_text
        quick_options = []
        new_steps = []

        if "|||OPTIONS|||" in ai_reply:
            parts = ai_reply.split("|||OPTIONS|||")
            ai_reply = parts[0].strip()
            rest = parts[1]
            if "|||END_OPTIONS|||" in rest:
                opt_json, after_opt = rest.split("|||END_OPTIONS|||", 1)
                try:
                    parsed_opts = json.loads(opt_json.strip())
                    if isinstance(parsed_opts, list):
                        quick_options = [str(o).strip() for o in parsed_opts if str(o).strip()][:3]
                except Exception:
                    quick_options = []
                rest = after_opt
            if "|||ROADMAP|||" in rest:
                road_json = rest.split("|||ROADMAP|||")[1].split("|||END_ROADMAP|||")[0].strip()
                try:
                    parsed_road = json.loads(road_json)
                    if isinstance(parsed_road, list):
                        new_steps = [str(s).strip() for s in parsed_road if str(s).strip()]
                except Exception:
                    new_steps = []
        elif "|||ROADMAP|||" in ai_reply:
            parts = ai_reply.split("|||ROADMAP|||")
            ai_reply = parts[0].strip()
            road_json = parts[1].split("|||END_ROADMAP|||")[0].strip()
            try:
                parsed_road = json.loads(road_json)
                if isinstance(parsed_road, list):
                    new_steps = [str(s).strip() for s in parsed_road if str(s).strip()]
            except Exception:
                new_steps = []

        supabase.table("chat_history").insert({
            "user_email": user_email,
            "category": category,
            "session_id": session_id,
            "session_title": session_title,
            "role": "assistant",
            "message": ai_reply,
        }).execute()

        for step in new_steps[:4]:
            supabase.table("roadmaps").insert({
                "user_email": user_email,
                "category": category,
                "session_id": session_id,
                "step_text": step,
                "is_done": False,
            }).execute()

        road_res = (
            supabase.table("roadmaps")
            .select("*")
            .eq("user_email", user_email)
            .eq("category", category)
            .eq("session_id", session_id)
            .order("id", desc=False)
            .execute()
        )

        return {
            "reply": ai_reply,
            "options": quick_options,
            "session_title": session_title,
            "roadmap": road_res.data or [],
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"File analysis failed: {str(e)}")