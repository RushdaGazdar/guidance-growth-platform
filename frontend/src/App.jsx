import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const API_URL =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_URL) ||
  "http://127.0.0.1:8000";

const go = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const GOALS = [
  "Complete 1 career or growth check-in",
  "Tick off a daily roadmap milestone",
  "Review progress with your AI mentor",
];

const HERO_STAGES = [
  {
    title: "1. Spot Where You Stand",
    desc: "Start with a quick check-in or interactive tool to turn confusion into clear priorities.",
  },
  {
    title: "2. Talk & Plan 1-on-1",
    desc: "Chat or speak with Ava and Ethan while building a step-by-step roadmap alongside.",
  },
  {
    title: "3. Build Steady Momentum",
    desc: "Track daily wins, export PDFs, and move forward with structured guidance.",
  },
];

const SERVICES = [
  {
    id: "career",
    icon: "spark",
    title: "Student & Career Guidance",
    text: "Explore streams, roles, study plans, and aptitude clarity with structured step-by-step guidance.",
  },
  {
    id: "business",
    icon: "spark",
    title: "Business & Startup Guidance",
    text: "Stress-test ideas, pricing, break-even numbers, and customer conversations with practical tools.",
  },
  {
    id: "self_dev",
    icon: "spark",
    title: "Self-Development & Mindset",
    text: "Build daily habits, reframe overthinking, and stay consistent with calm, supportive check-ins.",
  },
];

const STEPS = [
  {
    title: "Choose Your Track",
    text: "Pick Student & Career, Business, or Self-Development based on what matters right now.",
  },
  {
    title: "Share Your Context",
    text: "Do a quick check-in, use an interactive tool, or talk 1-on-1 with Ava or Ethan.",
  },
  {
    title: "Follow Your Live Roadmap",
    text: "Every session updates your actionable checklist so you always know your next step.",
  },
  {
    title: "Save, Export & Grow",
    text: "Add custom milestones, copy summaries, download PDFs, and track your streak over time.",
  },
];

const WHY = [
  {
    icon: "spark",
    title: "1-on-1 Live AI Mentors",
    text: "Switch effortlessly between text counseling and voice-enabled sessions with Ava and Ethan.",
  },
  {
    icon: "spark",
    title: "Private & Judgment-Free",
    text: "Reflect honestly at your own pace in a calm space built for clarity and growth.",
  },
  {
    icon: "spark",
    title: "Practical Interactive Tools",
    text: "Go beyond generic advice with focused tools, planners, and guided prompts.",
  },
  {
    icon: "spark",
    title: "Living Action Roadmaps",
    text: "Keep your next steps organized with checkboxes, custom tasks, and easy exports.",
  },
];

const CHECKIN_MOODS = [
  { id: "confused", emoji: "🤔", label: "Confused / Need Clarity" },
  { id: "motivated", emoji: "🚀", label: "Motivated & Ready" },
  { id: "overwhelmed", emoji: "😮‍💨", label: "Overwhelmed / Stressed" },
  { id: "curious", emoji: "✨", label: "Exploring Options" },
];

const COUNSELOR_META = {
  career: {
    name: "Career & Student Counselor",
    subtitle: "Streams, skills, study plans & career clarity",
    welcome: "Welcome! Tell me what class, degree, or career decision you are exploring right now.",
    placeholder: "e.g., Confused between tech roles and higher studies...",
    starters: [
      "Help me choose a career path",
      "Build a weekly study schedule",
      "Prepare for interviews & resumes",
    ],
  },
  business: {
    name: "Business & Startup Counselor",
    subtitle: "Strategy, pricing, break-even & growth execution",
    welcome: "Welcome! Share what business idea, product, or growth challenge you are working on.",
    placeholder: "e.g., Need help with pricing, break-even, or customer outreach...",
    starters: [
      "Test my business idea & audience",
      "Calculate pricing & break-even",
      "Plan my next 30-day growth steps",
    ],
  },
  self_dev: {
    name: "Self-Development Counselor",
    subtitle: "Habits, focus, confidence & mindset reframing",
    welcome: "Welcome! What habit, mindset shift, or daily routine would you like to work on today?",
    placeholder: "e.g., Procrastination, overthinking, or building a morning routine...",
    starters: [
      "Help me stop overthinking",
      "Build a daily habit routine",
      "Boost focus & confidence",
    ],
  },
};

const CAREER_TOOLS = [
  { id: "career_finder", label: "🧭 Career Path Finder", shortName: "Career Path Finder", subtitle: "Match your interests, strengths, and timeline to realistic roles." },
  { id: "aptitude_iq_test", label: "🧠 Aptitude & Reasoning Check", shortName: "Aptitude & Reasoning Check", subtitle: "Practice logical, numerical, and problem-solving focus." },
  { id: "study_planner", label: "📚 Smart Study Planner", shortName: "Smart Study Planner", subtitle: "Turn syllabus topics and deadlines into a daily study plan." },
];

const BUSINESS_TOOLS = [
  { id: "strategy_builder", label: "📐 Business Strategy Builder", shortName: "Business Strategy Builder", subtitle: "Structure your value proposition, offer, and next milestones." },
  { id: "market_analyzer", label: "🎯 Audience & Market Check", shortName: "Audience & Market Check", subtitle: "Clarify your target buyer, pain points, and positioning." },
  { id: "inventory_manager", label: "📦 Operations & Stock Planner", shortName: "Operations & Stock Planner", subtitle: "Organize supplies, fulfillment, and reorder readiness." },
  { id: "scenario_simulator", label: "🎭 Client & Pitch Simulator", shortName: "Client & Pitch Simulator", subtitle: "Practice handling objections, pitches, and tough questions." },
  { id: "breakeven_calc", label: "📊 Break-Even & Pricing Guide", shortName: "Break-Even & Pricing Guide", subtitle: "Map fixed costs, unit margins, and sales targets." },
];

const SELF_DEV_TOOLS = [
  { id: "habit_builder", label: "🌱 Daily Habit Builder", shortName: "Daily Habit Builder", subtitle: "Design small, realistic habits you can keep every day." },
  { id: "mindset_reframer", label: "💭 Thought Reframer", shortName: "Thought Reframer", subtitle: "Step back from stressful thoughts and find balanced next actions." },
  { id: "confidence_planner", label: "✨ Confidence & Action Plan", shortName: "Confidence & Action Plan", subtitle: "Build steady self-trust through clear, achievable steps." },
];

const TEAM_MEMBERS = [
  {
    id: "rushda",
    initials: "RG",
    name: "Rushda Gazdar",
    role: "Frontend & Experience Architecture",
    bio: "Crafting intuitive counseling flows, interactive workspaces, and cohesive visual design.",
    email: "rushda@pathwise.ai",
  },
  {
    id: "bushra",
    initials: "BT",
    name: "Bushra Thakur",
    role: "Product Strategy & Counseling Flows",
    bio: "Shaping student and founder guidance journeys so every session leads to clear action.",
    email: "bushra@pathwise.ai",
  },
  {
    id: "aska",
    initials: "AS",
    name: "Aska Shaikh",
    role: "Interactive Tools & Research",
    bio: "Designing structured decision tools, assessments, and practical growth playbooks.",
    email: "aska@pathwise.ai",
  },
  {
    id: "joshna",
    initials: "JN",
    name: "Joshna Nirmal",
    role: "Backend & Roadmap Systems",
    bio: "Building reliable session persistence, roadmap tracking, and smooth user workflows.",
    email: "joshna@pathwise.ai",
  },
];

const getLevelFromXp = (xp = 0) => {
  if (xp >= 400) return "LEVEL 4 • PATHFINDER";
  if (xp >= 250) return "LEVEL 3 • BUILDER";
  if (xp >= 150) return "LEVEL 2 • EXPLORER";
  return "LEVEL 1 • STARTER";
};

function Icon({ name }) {
  return (
    <span aria-hidden="true" style={{ fontWeight: 700, fontSize: "1rem" }}>
      {name === "spark" ? "✦" : "•"}
    </span>
  );
}

function FormattedMessage({ text = "" }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

function SmartScrollArea({ children, style = {}, scrollRef = null }) {
  return (
    <div
      ref={scrollRef}
      className="pw-clean-scroll"
      style={{
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function AvatarCharacterSvg({ gender = "female" }) {
  const isMale = gender === "male";
  return (
    <svg viewBox="0 0 160 120" style={{ width: "100%", height: "100%", display: "block" }}>
      <circle cx="80" cy="44" r="22" fill={isMale ? "#f3c6a5" : "#f7d1b5"} />
      {isMale ? (
        <path d="M58 38 C60 18, 100 18, 102 38 C95 29, 65 29, 58 38 Z" fill="#2b1920" />
      ) : (
        <path d="M55 44 C55 16, 105 16, 105 44 C108 62, 102 74, 96 76 L64 76 C58 74, 52 62, 55 44 Z" fill="#3a1d28" />
      )}
      <circle cx="72" cy="44" r="2.6" fill="#2b2124" />
      <circle cx="88" cy="44" r="2.6" fill="#2b2124" />
      <path d="M74 53 Q80 58 86 53" stroke="#78364b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M44 116 C48 82, 112 82, 116 116 Z" fill="#f6dba7" />
    </svg>
  );
}

function LiveAvatarMentorVisual({ gender = "female", isSpeaking = false, isListening = false, isThinking = false }) {
  return (
    <div
      style={{
        width: "118px",
        height: "118px",
        margin: "0 auto 12px",
        borderRadius: "28px",
        background: "radial-gradient(circle at 50% 25%, #8f465d 0%, #3a1421 100%)",
        border: isSpeaking
          ? "2.5px solid #86efac"
          : isListening
          ? "2.5px solid #fda4af"
          : "2px solid rgba(248, 227, 186, 0.45)",
        boxShadow: isSpeaking
          ? "0 0 28px rgba(134, 239, 172, 0.35)"
          : "0 12px 26px rgba(24, 7, 13, 0.35)",
        overflow: "hidden",
        transform: isSpeaking || isThinking ? "scale(1.03)" : "scale(1)",
        transition: "transform 0.25s ease, border-color 0.25s ease",
      }}
    >
      <AvatarCharacterSvg gender={gender} />
    </div>
  );
}

function Navbar({ onAuth, user, onLogout, onOpenChat, onEnterDemo, onOpenPalette, onOpenPage }) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "rgba(251, 245, 246, 0.9)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(120, 54, 75, 0.12)",
      }}
    >
      <div
        className="wrap"
        style={{
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <button
          type="button"
          onClick={() => onOpenPage("home")}
          className="logo"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          <span className="logo-mark">
            <Icon name="spark" />
          </span>
          Pathwise
        </button>

        <nav style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => go("services")}
            style={{ background: "none", border: "none", color: "#4b1d2c", fontWeight: 600, cursor: "pointer", fontSize: "0.9rem" }}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onOpenPage("mentors")}
            style={{ background: "none", border: "none", color: "#4b1d2c", fontWeight: 600, cursor: "pointer", fontSize: "0.9rem" }}
          >
            Mentors
          </button>
          <button
            type="button"
            onClick={() => onOpenPage("resources")}
            style={{ background: "none", border: "none", color: "#4b1d2c", fontWeight: 600, cursor: "pointer", fontSize: "0.9rem" }}
          >
            Resources
          </button>
          <button
            type="button"
            onClick={onOpenPalette}
            style={{
              background: "#f6e7ea",
              color: "#78364b",
              border: "1px solid rgba(120, 54, 75, 0.2)",
              borderRadius: "999px",
              padding: "5px 11px",
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            ⌘K
          </button>

          {user ? (
            <>
              <button
                type="button"
                className="btn solid small"
                onClick={() => onOpenChat("career", "text")}
              >
                Workspace
              </button>
              <button type="button" className="btn ghost small" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn ghost small" onClick={() => onEnterDemo("career")}>
                Try Demo
              </button>
              <button type="button" className="btn outline small" onClick={() => onAuth("login")}>
                Log in
              </button>
              <button type="button" className="btn solid small" onClick={() => onAuth("signup")}>
                Sign up
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function CommandPaletteModal({ open, onClose, onJumpCategory, onJumpTool, onEnterDemo }) {
  const [query, setQuery] = useState("");
  if (!open) return null;

  const allTools = [
    ...CAREER_TOOLS.map((t) => ({ ...t, cat: "career", group: "Student" })),
    ...BUSINESS_TOOLS.map((t) => ({ ...t, cat: "business", group: "Business" })),
    ...SELF_DEV_TOOLS.map((t) => ({ ...t, cat: "self_dev", group: "Self-Dev" })),
  ].filter((t) => t.shortName.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        <h3 style={{ marginTop: 0, color: "#4b1d2c" }}>Quick Jump (Ctrl + K)</h3>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a tool or counselor..."
          style={{ width: "100%", padding: "10px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", marginBottom: "14px", boxSizing: "border-box" }}
        />
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
          <button type="button" className="btn solid small" onClick={() => { onJumpCategory("career", "text"); onClose(); }}>
            Career Chat
          </button>
          <button type="button" className="btn outline small" onClick={() => { onJumpCategory("business", "text"); onClose(); }}>
            Business Chat
          </button>
          <button type="button" className="btn outline small" onClick={() => { onJumpCategory("self_dev", "text"); onClose(); }}>
            Self-Dev Chat
          </button>
          <button type="button" className="btn ghost small" onClick={() => { onEnterDemo("career"); onClose(); }}>
            Demo
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxHeight: "220px", overflowY: "auto" }}>
          {allTools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                onJumpTool(tool.cat, tool);
                onClose();
              }}
              style={{
                textAlign: "left",
                padding: "9px 12px",
                borderRadius: "10px",
                border: "1px solid rgba(120, 54, 75, 0.14)",
                background: "#fcf7f8",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.86rem",
                color: "#2b2124",
                fontWeight: 600,
              }}
            >
              <span>{tool.label}</span>
              <span style={{ color: "#78364b", fontSize: "0.75rem" }}>{tool.group}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function OnboardingModal({ open, user, initialData, onClose, onSaved }) {
  const [focusTrack, setFocusTrack] = useState(initialData?.focusTrack || "career");
  const [primaryGoal, setPrimaryGoal] = useState(initialData?.primaryGoal || "");
  const [pace, setPace] = useState(initialData?.pace || "Steady (30 mins/day)");

  useEffect(() => {
    if (initialData) {
      setFocusTrack(initialData.focusTrack || "career");
      setPrimaryGoal(initialData.primaryGoal || "");
      setPace(initialData.pace || "Steady (30 mins/day)");
    }
  }, [initialData]);

  if (!open) return null;

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      focusTrack,
      primaryGoal: primaryGoal.trim() || "Build clarity and a consistent roadmap",
      pace,
      completedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem("pathwise_user_needs", JSON.stringify(payload));
      if (user?.email) {
        localStorage.setItem(`pathwise_onboarding_${user.email}`, JSON.stringify(payload));
      }
    } catch {
      // ignore storage errors
    }
    onSaved?.(payload);
    onClose?.();
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        <form onSubmit={handleSave}>
          <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "3px 10px", borderRadius: "999px" }}>
            PERSONALIZED SETUP
          </span>
          <h3 style={{ margin: "10px 0 6px", color: "#4b1d2c" }}>
            Welcome{user?.full_name ? `, ${user.full_name}` : ""}!
          </h3>
          <p style={{ margin: "0 0 16px", fontSize: "0.88rem", color: "#5c4d52" }}>
            Tell us your main track and goal so Pathwise can tailor your guidance.
          </p>

          <label style={{ display: "block", marginBottom: "12px", fontWeight: 600, fontSize: "0.86rem" }}>
            Primary Track
            <select
              value={focusTrack}
              onChange={(e) => setFocusTrack(e.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "10px 12px", borderRadius: "10px", border: "1px solid #dcc8ce" }}
            >
              <option value="career">Student & Career Guidance</option>
              <option value="business">Business & Startup Guidance</option>
              <option value="self_dev">Self-Development & Mindset</option>
            </select>
          </label>

          <label style={{ display: "block", marginBottom: "12px", fontWeight: 600, fontSize: "0.86rem" }}>
            What is your top priority right now?
            <input
              type="text"
              value={primaryGoal}
              onChange={(e) => setPrimaryGoal(e.target.value)}
              placeholder="e.g., Pick my career track, plan startup launch..."
              style={{ width: "100%", marginTop: "6px", padding: "10px 12px", borderRadius: "10px", border: "1px solid #dcc8ce", boxSizing: "border-box" }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "18px", fontWeight: 600, fontSize: "0.86rem" }}>
            Preferred Pace
            <select
              value={pace}
              onChange={(e) => setPace(e.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "10px 12px", borderRadius: "10px", border: "1px solid #dcc8ce" }}
            >
              <option value="Light (15 mins/day)">Light (15 mins/day)</option>
              <option value="Steady (30 mins/day)">Steady (30 mins/day)</option>
              <option value="Focused Sprint (60+ mins/day)">Focused Sprint (60+ mins/day)</option>
            </select>
          </label>

          <button type="submit" className="btn solid big full">
            Save & Continue →
          </button>
        </form>
      </div>
    </div>
  );
}

function CareerInteractiveToolCard({ tool, sending, onGenerate }) {
  const [goal, setGoal] = useState("");
  const [details, setDetails] = useState("");

  const submitTool = (e) => {
    e.preventDefault();
    onGenerate(
      `[${tool.shortName}] Goal: ${goal || "Career & study clarity"}. Context: ${details || "Give me a structured action plan."}`
    );
  };

  return (
    <form
      onSubmit={submitTool}
      style={{
        width: "100%",
        maxWidth: "680px",
        background: "#fff",
        borderRadius: "22px",
        border: "1.5px solid rgba(120, 54, 75, 0.2)",
        padding: "26px",
        boxShadow: "0 16px 38px rgba(75, 29, 44, 0.08)",
        textAlign: "left",
      }}
    >
      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "3px 10px", borderRadius: "999px" }}>
        STUDENT & CAREER TOOL
      </span>
      <h3 style={{ margin: "10px 0 6px", fontSize: "1.35rem", color: "#4b1d2c" }}>{tool.shortName}</h3>
      <p style={{ margin: "0 0 18px", fontSize: "0.9rem", color: "#5c4d52" }}>{tool.subtitle}</p>
      <label style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "#2b2124", marginBottom: "14px" }}>
        What target or question are you focusing on?
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Data science vs product management, exam prep..."
          style={{ width: "100%", marginTop: "6px", padding: "11px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", fontSize: "0.92rem", boxSizing: "border-box" }}
        />
      </label>
      <label style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "#2b2124", marginBottom: "18px" }}>
        Share your current stage, interests, or constraints
        <textarea
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="e.g., Final year student, 2 hours daily, strong in problem solving..."
          style={{ width: "100%", marginTop: "6px", padding: "11px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", fontSize: "0.92rem", boxSizing: "border-box" }}
        />
      </label>
      <button type="submit" className="btn solid" disabled={sending}>
        {sending ? "Building Plan..." : "Generate Career Plan →"}
      </button>
    </form>
  );
}

function BusinessInteractiveToolCard({ tool, sending, onGenerate }) {
  const [venture, setVenture] = useState("");
  const [numbers, setNumbers] = useState("");

  const submitTool = (e) => {
    e.preventDefault();
    onGenerate(
      `[${tool.shortName}] Venture/Idea: ${venture || "Early-stage business"}. Details & Numbers: ${numbers || "Help me analyze and plan next steps."}`
    );
  };

  return (
    <form
      onSubmit={submitTool}
      style={{
        width: "100%",
        maxWidth: "680px",
        background: "#fff",
        borderRadius: "22px",
        border: "1.5px solid rgba(120, 54, 75, 0.2)",
        padding: "26px",
        boxShadow: "0 16px 38px rgba(75, 29, 44, 0.08)",
        textAlign: "left",
      }}
    >
      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "3px 10px", borderRadius: "999px" }}>
        BUSINESS TOOL
      </span>
      <h3 style={{ margin: "10px 0 6px", fontSize: "1.35rem", color: "#4b1d2c" }}>{tool.shortName}</h3>
      <p style={{ margin: "0 0 18px", fontSize: "0.9rem", color: "#5c4d52" }}>{tool.subtitle}</p>
      <label style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "#2b2124", marginBottom: "14px" }}>
        What business, product, or campaign are you planning?
        <input
          type="text"
          value={venture}
          onChange={(e) => setVenture(e.target.value)}
          placeholder="e.g., Handmade jewelry store, SaaS tool, local service..."
          style={{ width: "100%", marginTop: "6px", padding: "11px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", fontSize: "0.92rem", boxSizing: "border-box" }}
        />
      </label>
      <label style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "#2b2124", marginBottom: "18px" }}>
        Key costs, pricing, or target customers
        <textarea
          rows={3}
          value={numbers}
          onChange={(e) => setNumbers(e.target.value)}
          placeholder="e.g., Unit cost ₹450, selling price ₹999, monthly fixed cost ₹15,000..."
          style={{ width: "100%", marginTop: "6px", padding: "11px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", fontSize: "0.92rem", boxSizing: "border-box" }}
        />
      </label>
      <button type="submit" className="btn solid" disabled={sending}>
        {sending ? "Analyzing..." : "Generate Business Plan →"}
      </button>
    </form>
  );
}

function SelfDevInteractiveToolCard({ tool, sending, onGenerate }) {
  const [situation, setSituation] = useState("");
  const [desiredShift, setDesiredShift] = useState("");

  const submitTool = (e) => {
    e.preventDefault();
    const prompt = `[${tool.shortName}] Current Situation: ${situation || "Looking for clarity and consistency"}. Desired Shift: ${desiredShift || "Guide me through a practical, gentle step-by-step exercise."}`;
    onGenerate(prompt);
  };

  return (
    <form
      onSubmit={submitTool}
      style={{
        width: "100%",
        maxWidth: "680px",
        background: "#fff",
        borderRadius: "22px",
        border: "1.5px solid rgba(120, 54, 75, 0.2)",
        padding: "26px",
        boxShadow: "0 16px 38px rgba(75, 29, 44, 0.08)",
        textAlign: "left",
      }}
    >
      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "3px 10px", borderRadius: "999px" }}>
        SELF-DEVELOPMENT TOOL
      </span>
      <h3 style={{ margin: "10px 0 6px", fontSize: "1.35rem", color: "#4b1d2c" }}>{tool.shortName}</h3>
      <p style={{ margin: "0 0 18px", fontSize: "0.9rem", color: "#5c4d52" }}>{tool.subtitle}</p>

      <label style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "#2b2124", marginBottom: "14px" }}>
        What habit, thought, or moment are you working on?
        <input
          type="text"
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="e.g., Delaying study sessions, fear of speaking up..."
          style={{ width: "100%", marginTop: "6px", padding: "11px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", fontSize: "0.92rem", boxSizing: "border-box" }}
        />
      </label>

      <label style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "#2b2124", marginBottom: "18px" }}>
        How would you like to feel or act next?
        <textarea
          rows={3}
          value={desiredShift}
          onChange={(e) => setDesiredShift(e.target.value)}
          placeholder="e.g., Calm, consistent for 15 minutes daily, confident in meetings..."
          style={{ width: "100%", marginTop: "6px", padding: "11px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", fontSize: "0.92rem", boxSizing: "border-box" }}
        />
      </label>

      <button type="submit" className="btn solid" disabled={sending}>
        {sending ? "Creating Plan..." : "Create Growth Plan →"}
      </button>
    </form>
  );
}

function AboutUsPage({ onBackHome, onOpenChat, onAuth, user }) {
  return (
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <section style={{ padding: "12px 0 32px" }}>
        <div className="wrap">
          <button
            type="button"
            onClick={onBackHome}
            style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
          >
            ← Back to Home
          </button>

          <div style={{ textAlign: "left", marginBottom: "28px" }}>
            <span
              style={{
                display: "inline-block",
                background: "#f6e7ea",
                color: "#78364b",
                border: "1px solid rgba(120, 54, 75, 0.2)",
                borderRadius: "999px",
                padding: "4px 13px",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              The Builders Behind Pathwise
            </span>
            <h2 style={{ margin: "0 0 8px", fontSize: "clamp(1.7rem, 3vw, 2.25rem)", color: "#4b1d2c" }}>
              Meet Our Team
            </h2>
            <p style={{ margin: 0, fontSize: "0.96rem", color: "#66585c" }}>
              Four passionate minds collaborating to make career, business, and personal growth guidance effortless.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(245px, 1fr))",
              gap: "22px",
            }}
          >
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                style={{
                  background: "#ffffff",
                  border: "1.5px solid rgba(120, 54, 75, 0.16)",
                  borderRadius: "22px",
                  padding: "24px 22px",
                  boxShadow: "0 16px 36px rgba(120, 54, 75, 0.08)",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "14px",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "13px", marginBottom: "14px" }}>
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        borderRadius: "16px",
                        background: "linear-gradient(145deg, #4b1d2c 0%, #78364b 100%)",
                        color: "#f6dba7",
                        border: "1.5px solid #e5b869",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "1.05rem",
                        flexShrink: 0,
                      }}
                    >
                      {member.initials}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "1.08rem", color: "#2b2124", fontWeight: 700 }}>
                        {member.name}
                      </h3>
                      <span style={{ fontSize: "0.8rem", color: "#78364b", fontWeight: 600 }}>
                        {member.role}
                      </span>
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: "0.89rem", color: "#57484c", lineHeight: 1.58 }}>
                    {member.bio}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: "12px",
                    borderTop: "1px solid rgba(120, 54, 75, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    fontSize: "0.82rem",
                    color: "#78364b",
                    fontWeight: 600,
                    wordBreak: "break-all",
                  }}
                >
                  <span>✉</span>
                  <a href={`mailto:${member.email}`} style={{ color: "#78364b", textDecoration: "none" }}>
                    {member.email}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: "42px",
              background: "linear-gradient(145deg, #5e2739 0%, #78364b 100%)",
              borderRadius: "24px",
              padding: "28px 32px",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
              textAlign: "left",
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 4px", fontSize: "1.3rem", color: "#fff" }}>
                Ready to start your own roadmap?
              </h3>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "rgba(255, 242, 245, 0.85)" }}>
                Explore our Career, Business Tools, and Self-Development counselors today.
              </p>
            </div>
            <button
              type="button"
              onClick={() => (user ? onOpenChat("career", "text") : onAuth("signup"))}
              style={{
                background: "#f6dba7",
                color: "#4b1d2c",
                border: "none",
                borderRadius: "999px",
                padding: "11px 22px",
                fontSize: "0.9rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {user ? "Open AI Workspace →" : "Get Started Free →"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function UserProfileView({ user, onBackToChat, onBackServices, onLogout, xp = 120, streak = 1 }) {
  const [stats, setStats] = useState({
    loading: true,
    totalChats: 0,
    totalRoadmap: 0,
    completedRoadmap: 0,
    byCategory: { career: 0, business: 0, self_dev: 0 },
    recentSessions: [],
  });

  useEffect(() => {
    let ignore = false;
    const loadProfileStats = async () => {
      try {
        const cats = ["career", "business", "self_dev"];
        const results = await Promise.all(
          cats.map((c) =>
            fetch(`${API_URL}/api/chat/sessions?user_email=${encodeURIComponent(user.email)}&category=${c}`)
              .then((r) => r.json())
              .catch(() => ({ sessions: [] }))
          )
        );

        const byCategory = {
          career: (results[0].sessions || []).length,
          business: (results[1].sessions || []).length,
          self_dev: (results[2].sessions || []).length,
        };

        const allSessions = [
          ...(results[0].sessions || []).map((s) => ({ ...s, catLabel: "Student Counselling" })),
          ...(results[1].sessions || []).map((s) => ({ ...s, catLabel: "Business Guidance" })),
          ...(results[2].sessions || []).map((s) => ({ ...s, catLabel: "Self-Development" })),
        ];

        let totalRoad = 0;
        let doneRoad = 0;
        await Promise.all(
          cats.map(async (c, idx) => {
            const firstSess = (results[idx].sessions || [])[0];
            if (firstSess) {
              const hist = await fetch(
                `${API_URL}/api/chat/history?user_email=${encodeURIComponent(user.email)}&category=${c}&session_id=${encodeURIComponent(firstSess.session_id)}`
              )
                .then((r) => r.json())
                .catch(() => ({ roadmap: [] }));
              const items = hist.roadmap || [];
              totalRoad += items.length;
              doneRoad += items.filter((i) => i.is_done).length;
            }
          })
        );

        if (!ignore) {
          setStats({
            loading: false,
            totalChats: allSessions.length,
            totalRoadmap: totalRoad,
            completedRoadmap: doneRoad,
            byCategory,
            recentSessions: allSessions.slice(0, 6),
          });
        }
      } catch {
        if (!ignore) setStats((prev) => ({ ...prev, loading: false }));
      }
    };
    loadProfileStats();
    return () => {
      ignore = true;
    };
  }, [user.email]);

  const initial = (user.full_name || user.email || "U").trim().charAt(0).toUpperCase();
  const completionPct =
    stats.totalRoadmap > 0 ? Math.round((stats.completedRoadmap / stats.totalRoadmap) * 100) : 0;

  return (
    <section
      className="pw-clean-scroll"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "transparent",
        padding: "24px",
        overflowY: "auto",
        zIndex: 10,
      }}
    >
      <div
        className="pw-panel-pop"
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "24px",
          border: "1px solid rgba(120, 54, 75, 0.12)",
          boxShadow: "0 20px 46px rgba(120, 54, 75, 0.14)",
          padding: "28px 32px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
          <button type="button" className="btn ghost" onClick={onBackToChat}>
            ← Back to Chat
          </button>
          <button type="button" className="btn outline small" onClick={onBackServices}>
            Explore Services
          </button>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            background: "#fcf7f8",
            border: "1px solid rgba(120, 54, 75, 0.12)",
            borderRadius: "18px",
            padding: "20px 24px",
            marginBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#78364b",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.6rem",
                fontWeight: 700,
                boxShadow: "0 6px 16px rgba(120, 54, 75, 0.25)",
                flexShrink: 0,
              }}
            >
              {initial}
            </div>
            <div style={{ textAlign: "left" }}>
              <h2 style={{ margin: 0, fontSize: "1.35rem", color: "#2b2124" }}>{user.full_name || "Pathwise Member"}</h2>
              <p style={{ margin: "3px 0 0", fontSize: "0.9rem", color: "#66585c" }}>{user.email}</p>
              <span
                style={{
                  display: "inline-block",
                  marginTop: "6px",
                  fontSize: "0.75rem",
                  background: "#f6eaed",
                  color: "#78364b",
                  padding: "3px 10px",
                  borderRadius: "999px",
                  fontWeight: 700,
                }}
              >
                Active Counseling Profile
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            style={{
              background: "#fff",
              color: "#78364b",
              border: "1px solid rgba(120, 54, 75, 0.25)",
              borderRadius: "12px",
              padding: "10px 16px",
              fontWeight: 600,
              fontSize: "0.88rem",
              cursor: "pointer",
            }}
          >
            Logout Account
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
            marginBottom: "24px",
          }}
        >
          <div style={{ background: "#faf4f4", border: "1px solid rgba(120, 54, 75, 0.1)", borderRadius: "16px", padding: "16px", textAlign: "left" }}>
            <span style={{ fontSize: "0.8rem", color: "#66585c", fontWeight: 600 }}>Total Counseling Chats</span>
            <div style={{ fontSize: "1.7rem", fontWeight: 700, color: "#78364b", marginTop: "4px" }}>
              {stats.loading ? "..." : stats.totalChats}
            </div>
          </div>

          <div style={{ background: "#faf4f4", border: "1px solid rgba(120, 54, 75, 0.1)", borderRadius: "16px", padding: "16px", textAlign: "left" }}>
            <span style={{ fontSize: "0.8rem", color: "#66585c", fontWeight: 600 }}>Roadmap Tasks Done</span>
            <div style={{ fontSize: "1.7rem", fontWeight: 700, color: "#78364b", marginTop: "4px" }}>
              {stats.loading ? "..." : `${stats.completedRoadmap}/${stats.totalRoadmap}`}
            </div>
          </div>

          <div style={{ background: "#faf4f4", border: "1px solid rgba(120, 54, 75, 0.1)", borderRadius: "16px", padding: "16px", textAlign: "left" }}>
            <span style={{ fontSize: "0.8rem", color: "#66585c", fontWeight: 600 }}>Overall Completion</span>
            <div style={{ fontSize: "1.7rem", fontWeight: 700, color: "#78364b", marginTop: "4px" }}>
              {stats.loading ? "..." : `${completionPct}%`}
            </div>
          </div>

          <div style={{ background: "linear-gradient(145deg, #4b1d2c, #78364b)", border: "1px solid #e5b869", borderRadius: "16px", padding: "16px", textAlign: "left", color: "#fff" }}>
            <span style={{ fontSize: "0.78rem", color: "#f6dba7", fontWeight: 700 }}>{getLevelFromXp(xp)}</span>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#fff", marginTop: "4px" }}>
              ⚡ {xp} XP • 🔥 {streak}d
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AICounselorWorkspace({
  user,
  category,
  initialMode = "text",
  initialAvatarGender = "female",
  initialTool = null,
  onBackHome,
  onOpenProfile,
  onOpenPalette,
  onAwardXp,
  theme = "light",
  onToggleTheme,
}) {
  const meta = COUNSELOR_META[category] || COUNSELOR_META.career;
  const makeSessionId = () => `sess_${Date.now()}`;

  const [counsellingMode, setCounsellingMode] = useState(initialMode);
  const [avatarGender, setAvatarGender] = useState(initialAvatarGender);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isAvatarSpeaking, setIsAvatarSpeaking] = useState(false);

  const [activeTool, setActiveTool] = useState(initialTool);
  const [voiceSpeed, setVoiceSpeed] = useState(1);
  const [workspaceZoom, setWorkspaceZoom] = useState(1);
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoMode, setPomoMode] = useState("focus");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [customStepText, setCustomStepText] = useState("");
  const [customStepPriority, setCustomStepPriority] = useState("High");

  const [drawerOpen, setDrawerOpen] = useState(true);
  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(makeSessionId);
  const [messages, setMessages] = useState([]);
  const [quickOptions, setQuickOptions] = useState([]);
  const [roadmap, setRoadmap] = useState([]);
  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [audioBars, setAudioBars] = useState(Array(28).fill(4));

  const [selectedMood, setSelectedMood] = useState("Confused / Need Clarity");
  const [checkinGoal, setCheckinGoal] = useState("");
  const [mentorLang, setMentorLang] = useState("English");
  const [toastMsg, setToastMsg] = useState("");
  const [mobileTab, setMobileTab] = useState("chat");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3800);
  };

  const clampZoom = (val) => Math.min(1.25, Math.max(0.85, Number(val.toFixed(2))));
  const zoomInWorkspace = () => {
    setWorkspaceZoom((z) => {
      const next = clampZoom(z + 0.05);
      showToast(`Workspace Zoom: ${Math.round(next * 100)}%`);
      return next;
    });
  };
  const zoomOutWorkspace = () => {
    setWorkspaceZoom((z) => {
      const next = clampZoom(z - 0.05);
      showToast(`Workspace Zoom: ${Math.round(next * 100)}%`);
      return next;
    });
  };
  const fitToScreenWorkspace = () => {
    setWorkspaceZoom(1);
    showToast("Fit to Screen (100%)");
  };

  useEffect(() => {
    const handleWorkspaceZoomKeys = (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomInWorkspace();
      } else if (e.key === "-") {
        e.preventDefault();
        zoomOutWorkspace();
      } else if (e.key === "0") {
        e.preventDefault();
        fitToScreenWorkspace();
      }
    };
    window.addEventListener("keydown", handleWorkspaceZoomKeys);
    return () => window.removeEventListener("keydown", handleWorkspaceZoomKeys);
  }, []);

  const chatScrollBoxRef = useRef(null);
  const recognitionRef = useRef(null);
  const audioCtxRef = useRef(null);
  const animIdRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setCounsellingMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setAvatarGender(initialAvatarGender);
  }, [initialAvatarGender]);

  useEffect(() => {
    if (initialTool) setActiveTool(initialTool);
  }, [initialTool]);

  const stopAvatarSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsAvatarSpeaking(false);
  };

  const speakAvatarReply = (rawText, targetGender = avatarGender) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window) || !rawText) return;
    window.speechSynthesis.cancel();
    const cleanSpeech = rawText.replace(/\*\*/g, "").replace(/[#*_`>-]/g, " ").replace(/\s+/g, " ").trim();
    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    utterance.rate = voiceSpeed;
    utterance.pitch = targetGender === "male" ? 0.9 : 1.07;
    utterance.onstart = () => setIsAvatarSpeaking(true);
    utterance.onend = () => setIsAvatarSpeaking(false);
    utterance.onerror = () => setIsAvatarSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!pomoRunning) return;
    const id = setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          const nextMode = pomoMode === "focus" ? "break" : "focus";
          setPomoMode(nextMode);
          if (onAwardXp) onAwardXp(25);
          showToast(nextMode === "break" ? "Focus complete! +25 XP" : "Break over!");
          return nextMode === "break" ? 5 * 60 : 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [pomoRunning, pomoMode, onAwardXp]);

  useEffect(() => {
    let ignore = false;
    const loadSessionsAndHistory = async () => {
      setLoading(true);
      try {
        const sRes = await fetch(
          `${API_URL}/api/chat/sessions?user_email=${encodeURIComponent(user.email)}&category=${category}`
        );
        const sData = await sRes.json();
        if (!ignore && sRes.ok) {
          setSessions(sData.sessions || []);
        }
      } catch {
        // ignore network error in offline/demo mode
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    loadSessionsAndHistory();
    return () => {
      ignore = true;
    };
  }, [category, user.email]);

  useEffect(() => {
    if (chatScrollBoxRef.current) {
      chatScrollBoxRef.current.scrollTop = chatScrollBoxRef.current.scrollHeight;
    }
  }, [messages, sending, quickOptions, counsellingMode]);

  const toggleVoiceMic = async () => {
    stopAvatarSpeech();
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks = [];
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      audioCtxRef.current = audioCtx;
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const updateWaveform = () => {
        analyser.getByteFrequencyData(dataArray);
        setAudioBars(
          Array.from({ length: 28 }, (_, i) =>
            Math.max(4, Math.min(26, Math.round(((dataArray[i % dataArray.length] || 0) / 255) * 28)))
          )
        );
        animIdRef.current = requestAnimationFrame(updateWaveform);
      };
      updateWaveform();

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      mediaRecorder.onstop = async () => {
        if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
        if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
        setAudioBars(Array(28).fill(4));
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        const formData = new FormData();
        formData.append("file", blob, "voice.webm");
        setSending(true);
        try {
          const res = await fetch(`${API_URL}/api/transcribe`, { method: "POST", body: formData });
          const data = await res.json();
          if (res.ok && data.text) {
            if (counsellingMode === "avatar") sendMessage(data.text);
            else setInput((prev) => (prev ? `${prev.trim()} ${data.text}` : data.text));
          }
        } catch {
          showToast("Voice transcription failed.");
        } finally {
          setSending(false);
        }
      };

      recognitionRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsListening(true);
    } catch {
      showToast("Microphone access denied.");
    }
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    e.target.value = "";
  };

  const handleNewChat = () => {
    stopAvatarSpeech();
    setActiveSessionId(makeSessionId());
    setActiveTool(null);
    setMessages([]);
    setQuickOptions([]);
    setRoadmap([]);
    setSelectedFile(null);
  };

  const handleSelectTool = (tool) => {
    stopAvatarSpeech();
    setActiveSessionId(makeSessionId());
    setActiveTool(tool);
    setCounsellingMode("text");
    setMessages([]);
    setQuickOptions([]);
    setRoadmap([]);
  };

  const toggleRoadmapCheck = async (item) => {
    const nextState = !item.is_done;
    if (nextState && onAwardXp) onAwardXp(15);
    setRoadmap((prev) => prev.map((r) => (r.id === item.id ? { ...r, is_done: nextState } : r)));
  };

  const sendMessage = async (textToSend, sourceToolId = null) => {
    stopAvatarSpeech();
    const trimmed = (textToSend ?? input).trim();
    const fileToUpload = textToSend ? null : selectedFile;
    if ((!trimmed && !fileToUpload) || sending) return;

    const displayMsg = fileToUpload ? `📎 ${fileToUpload.name}${trimmed ? `\n${trimmed}` : ""}` : trimmed;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", message: displayMsg }]);
    setQuickOptions([]);
    setInput("");
    setSelectedFile(null);
    setSending(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_email: user.email,
          user_name: user.full_name,
          category,
          session_id: activeSessionId,
          message: mentorLang === "Hinglish" ? `${trimmed}\n[Reply in friendly Hinglish.]` : trimmed,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        if (onAwardXp) onAwardXp(10);
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", message: data.reply }]);
        setQuickOptions(data.options || []);
        if (data.roadmap) setRoadmap(data.roadmap);
        if (counsellingMode === "avatar") speakAvatarReply(data.reply, avatarGender);
        setSessions((prev) => {
          const exists = prev.some((s) => s.session_id === activeSessionId);
          if (exists) return prev;
          return [{ session_id: activeSessionId, title: data.session_title || trimmed.slice(0, 26) || sourceToolId || "Session" }, ...prev];
        });
      }
    } catch {
      const reply =
        mentorLang === "Hinglish"
          ? `Bilkul! **${meta.name}** ke liye maine aapka action plan right roadmap panel mein add kar diya hai.`
          : `I've added a structured **${meta.name}** action plan to your right-hand roadmap panel.`;
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", message: reply }]);
      if (roadmap.length === 0) {
        setRoadmap([
          { id: Date.now() + 10, step_text: "Clarify your main goal for this week", is_done: true },
          { id: Date.now() + 11, step_text: "Complete 1 focused session or tool step", is_done: false },
          { id: Date.now() + 12, step_text: "Review progress and refine next steps", is_done: false },
        ]);
      }
      setQuickOptions(["Give me a 7-day plan", "What should I do next?"]);
    } finally {
      setSending(false);
    }
  };

  const handleToolGeneratePrompt = (generatedPrompt) => {
    const completedToolId = activeTool?.id || null;
    setActiveTool(null);
    sendMessage(generatedPrompt, completedToolId);
  };

  const handleCheckinSubmit = (e) => {
    e.preventDefault();
    const goalPart = checkinGoal.trim() ? `My main goal today is: ${checkinGoal.trim()}` : "I want guidance on my next step.";
    sendMessage(`Feeling: ${selectedMood}. ${goalPart}`);
  };

  const handleAddCustomStep = (e) => {
    e.preventDefault();
    const txt = customStepText.trim();
    if (!txt) return;
    const badgePrefix = customStepPriority === "High" ? "[High Priority] " : customStepPriority === "Quick Win" ? "[Quick Win] " : "";
    setRoadmap((prev) => [...prev, { id: `custom_${Date.now()}`, step_text: `${badgePrefix}${txt}`, is_done: false }]);
    setCustomStepText("");
    if (onAwardXp) onAwardXp(10);
  };

  const pomoMin = String(Math.floor(pomoSeconds / 60)).padStart(2, "0");
  const pomoSec = String(pomoSeconds % 60).padStart(2, "0");
  const completedCount = roadmap.filter((r) => r.is_done).length;
  const roadmapPct = roadmap.length > 0 ? Math.round((completedCount / roadmap.length) * 100) : 0;
  const activeOptions = messages.length === 0 ? meta.starters : quickOptions;
  const userInitial = (user.full_name || user.email || "U").trim().charAt(0).toUpperCase();
  const latestAssistantMsg = [...messages].reverse().find((m) => m.role === "assistant")?.message || meta.welcome;
  const mentorName = avatarGender === "male" ? "Ethan" : "Ava";
  const isToolView = Boolean(activeTool);

  const drawerToolsList =
    category === "career" ? CAREER_TOOLS : category === "business" ? BUSINESS_TOOLS : SELF_DEV_TOOLS;
  const drawerToolsHeading =
    category === "career" ? "Student Tools" : category === "business" ? "Business Tools" : "Self-Development Tools";

  return (
    <section
      className="pw-workspace"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "#fbf5f6",
        padding: "14px",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      <div
        style={{
          width: workspaceZoom === 1 ? "100%" : `${100 / workspaceZoom}%`,
          height: workspaceZoom === 1 ? "100%" : `${100 / workspaceZoom}%`,
          transform: workspaceZoom === 1 ? "none" : `scale(${workspaceZoom})`,
          transformOrigin: "top left",
          display: "flex",
          gap: drawerOpen ? "14px" : "0px",
          transition: "transform 0.2s ease, gap 0.42s cubic-bezier(0.16, 1, 0.3, 1)",
          overflow: "hidden",
        }}
      >
        {toastMsg && (
          <div
            role="status"
            style={{
              position: "fixed",
              top: "18px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "#4b1d2c",
              color: "#f8e3ba",
              border: "1px solid #e5b869",
              padding: "8px 16px",
              borderRadius: "999px",
              fontSize: "0.82rem",
              fontWeight: 700,
              zIndex: 9999,
            }}
          >
            {toastMsg}
          </div>
        )}

        {summaryOpen && (
          <div className="overlay" onClick={() => setSummaryOpen(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <button className="x" onClick={() => setSummaryOpen(false)}>×</button>
              <h3 style={{ marginTop: 0, color: "#4b1d2c" }}>{meta.name} Summary</h3>
              <p style={{ fontSize: "0.9rem", color: "#57484c" }}>
                Messages: {messages.length} • Roadmap: {completedCount}/{roadmap.length} ({roadmapPct}%)
              </p>
              <p style={{ fontSize: "0.88rem", color: "#2b2124", background: "#fcf7f8", padding: "12px", borderRadius: "12px" }}>
                {latestAssistantMsg}
              </p>
            </div>
          </div>
        )}

        <aside
          className={`pw-drawer ${drawerOpen ? "is-open" : ""}`}
          style={{
            width: drawerOpen ? "272px" : "0px",
            minWidth: drawerOpen ? "272px" : "0px",
            opacity: drawerOpen ? 1 : 0,
            background: "linear-gradient(175deg, #4b1d2c 0%, #63283c 55%, #78364b 100%)",
            borderRadius: "20px",
            padding: drawerOpen ? "18px 16px" : "0px",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflow: "hidden",
            color: "#fff8f9",
          }}
        >
          <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "#f6dba7", marginBottom: "14px" }}>
            Pathwise AI
          </div>

          <button
            type="button"
            onClick={handleNewChat}
            style={{
              width: "100%",
              borderRadius: "12px",
              padding: "10px 14px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              fontSize: "0.9rem",
              marginBottom: "14px",
              background: "rgba(255, 255, 255, 0.14)",
              border: "1px solid rgba(248, 227, 186, 0.32)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            <span style={{ color: "#f6dba7" }}>+</span> New Chat
          </button>

          <div style={{ marginBottom: "14px", paddingBottom: "12px", borderBottom: "1px solid rgba(248, 227, 186, 0.18)" }}>
            <p style={{ fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.09em", color: "rgba(248, 227, 186, 0.72)", fontWeight: 700, marginBottom: "7px", textAlign: "left" }}>
              {drawerToolsHeading}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {drawerToolsList.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleSelectTool(tool)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "7px 10px",
                    borderRadius: "10px",
                    border: activeTool?.id === tool.id ? "1px solid rgba(246, 219, 167, 0.55)" : "1px solid transparent",
                    background: activeTool?.id === tool.id ? "rgba(246, 219, 167, 0.22)" : "rgba(255, 255, 255, 0.05)",
                    color: activeTool?.id === tool.id ? "#f8e3ba" : "#ffffff",
                    fontSize: "0.81rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {tool.label}
                </button>
              ))}
            </div>
          </div>

          <SmartScroll style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {sessions.map((s) => (
              <div
                key={s.session_id}
                onClick={() => {
                  setActiveTool(null);
                  setActiveSessionId(s.session_id);
                }}
                style={{
                  padding: "8px 10px",
                  borderRadius: "10px",
                  background: s.session_id === activeSessionId ? "rgba(246, 219, 167, 0.2)" : "rgba(255, 255, 255, 0.06)",
                  cursor: "pointer",
                  fontSize: "0.83rem",
                  textAlign: "left",
                }}
              >
                {s.title}
              </div>
            ))}
          </SmartScroll>

          <div style={{ paddingTop: "12px", borderTop: "1px solid rgba(248, 227, 186, 0.18)", display: "flex", flexDirection: "column", gap: "8px" }}>
            <button
              type="button"
              onClick={() => {
                stopAvatarSpeech();
                onBackHome();
              }}
              style={{
                width: "100%",
                padding: "9px 12px",
                fontSize: "0.85rem",
                fontWeight: 600,
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(248, 227, 186, 0.24)",
                borderRadius: "10px",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              ← Back to Pathwise
            </button>
            <button
              type="button"
              onClick={() => {
                stopAvatarSpeech();
                onOpenProfile();
              }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "9px 10px",
                borderRadius: "12px",
                border: "1px solid rgba(248, 227, 186, 0.22)",
                background: "rgba(42, 14, 24, 0.45)",
                cursor: "pointer",
                textAlign: "left",
                color: "#fff",
              }}
            >
              <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#f6dba7", color: "#4b1d2c", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                {userInitial}
              </span>
              <span style={{ fontSize: "0.86rem", fontWeight: 600 }}>{user.full_name || "My Profile"}</span>
            </button>
          </div>
        </aside>

        <div
          className={`pw-panel-pop pw-center ${!isToolView && mobileTab === "roadmap" ? "pw-hide-mobile" : ""}`}
          style={{
            flex: 1,
            minWidth: 0,
            marginRight: isToolView ? "0px" : "14px",
            background: "#ffffff",
            borderRadius: "22px",
            border: "1px solid rgba(120, 54, 75, 0.14)",
            boxShadow: "0 18px 44px rgba(120, 54, 75, 0.12)",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "12px 18px",
              borderBottom: "1px solid #f0e4e7",
              background: "#fcf8f9",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setDrawerOpen((p) => !p)}
                style={{ width: "36px", height: "36px", borderRadius: "10px", border: "1px solid #e3d3d7", background: "#fff", color: "#78364b", cursor: "pointer" }}
              >
                ☰
              </button>
              <div style={{ textAlign: "left" }}>
                <h2 style={{ fontSize: "1.12rem", margin: 0, color: "#78364b" }}>
                  {isToolView ? activeTool.shortName : meta.name}
                </h2>
                <span style={{ fontSize: "0.76rem", color: "#66585c" }}>
                  {isToolView ? activeTool.subtitle : meta.subtitle}
                </span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "7px", flexWrap: "wrap" }}>
              {/* Ctrl + / Ctrl - / Ctrl 0 Zoom & Fit-to-Screen Controls */}
              <div
                title="Workspace Zoom (Ctrl + / Ctrl - / Ctrl 0)"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  background: "#f4e6ea",
                  border: "1px solid rgba(120, 54, 75, 0.22)",
                  borderRadius: "999px",
                  padding: "3px 8px",
                  fontSize: "0.73rem",
                  fontWeight: 700,
                  color: "#4b1d2c",
                }}
              >
                <button type="button" onClick={zoomOutWorkspace} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 700 }}>
                  −
                </button>
                <button type="button" onClick={fitToScreenWorkspace} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 700 }}>
                  {Math.round(workspaceZoom * 100)}%
                </button>
                <button type="button" onClick={zoomInWorkspace} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 700 }}>
                  +
                </button>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  background: "#f4e6ea",
                  borderRadius: "999px",
                  padding: "4px 10px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#4b1d2c",
                }}
              >
                <span>⏱ {pomoMin}:{pomoSec}</span>
                <button type="button" onClick={() => setPomoRunning((r) => !r)} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 700 }}>
                  {pomoRunning ? "⏸" : "▶"}
                </button>
              </div>

              {!isToolView && (
                <button
                  type="button"
                  onClick={() => setSummaryOpen(true)}
                  style={{ background: "#f6dba7", color: "#4b1d2c", border: "none", borderRadius: "999px", padding: "5px 11px", fontSize: "0.74rem", fontWeight: 700, cursor: "pointer" }}
                >
                  Summarize ✨
                </button>
              )}

              <button
                type="button"
                onClick={onOpenPalette}
                style={{ background: "#fff", color: "#78364b", border: "1px solid rgba(120, 54, 75, 0.24)", borderRadius: "999px", padding: "5px 10px", fontSize: "0.74rem", fontWeight: 700, cursor: "pointer" }}
              >
                ⌘K
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                style={{ background: "#fff", color: "#78364b", border: "1px solid rgba(120, 54, 75, 0.24)", borderRadius: "50%", width: "28px", height: "28px", cursor: "pointer" }}
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>

              {!isToolView && (
                <div style={{ display: "inline-flex", background: "#f4e6ea", borderRadius: "999px", padding: "2px" }}>
                  {["English", "Hinglish"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setMentorLang(lang)}
                      style={{
                        border: "none",
                        borderRadius: "999px",
                        padding: "4px 9px",
                        fontSize: "0.73rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        background: mentorLang === lang ? "#78364b" : "transparent",
                        color: mentorLang === lang ? "#fff" : "#5e2c3c",
                      }}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}

              {!isToolView && (
                <div style={{ display: "inline-flex", background: "#f4e6ea", borderRadius: "999px", padding: "2px" }}>
                  <button
                    type="button"
                    onClick={() => setCounsellingMode("text")}
                    style={{
                      border: "none",
                      borderRadius: "999px",
                      padding: "6px 12px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      background: counsellingMode === "text" ? "#78364b" : "transparent",
                      color: counsellingMode === "text" ? "#fff" : "#5e2c3c",
                    }}
                  >
                    Text
                  </button>
                  <button
                    type="button"
                    onClick={() => setCounsellingMode("avatar")}
                    style={{
                      border: "none",
                      borderRadius: "999px",
                      padding: "6px 12px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      background: counsellingMode === "avatar" ? "#78364b" : "transparent",
                      color: counsellingMode === "avatar" ? "#fff" : "#5e2c3c",
                    }}
                  >
                    Live Avatar
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  if (isToolView) setActiveTool(null);
                  else {
                    stopAvatarSpeech();
                    onBackHome();
                  }
                }}
                style={{ background: "#fdf7f8", border: "1px solid rgba(120, 54, 75, 0.25)", color: "#78364b", borderRadius: "999px", padding: "6px 12px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer" }}
              >
                {isToolView ? "← Back to Chat" : "Back"}
              </button>
            </div>
          </div>

          {isToolView ? (
            <SmartScroll style={{ padding: "28px 36px", display: "flex", flexDirection: "column", alignItems: "center" }}>
              {category === "career" && <CareerInteractiveToolCard tool={activeTool} sending={sending} onGenerate={handleToolGeneratePrompt} />}
              {category === "business" && <BusinessInteractiveToolCard tool={activeTool} sending={sending} onGenerate={handleToolGeneratePrompt} />}
              {category === "self_dev" && <SelfDevInteractiveToolCard tool={activeTool} sending={sending} onGenerate={handleToolGeneratePrompt} />}
            </SmartScroll>
          ) : counsellingMode === "avatar" ? (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "20px", gap: "12px" }}>
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" className="btn solid small" onClick={() => setAvatarGender("female")}>
                  Ava (She)
                </button>
                <button type="button" className="btn outline small" onClick={() => setAvatarGender("male")}>
                  Ethan (He)
                </button>
                <button type="button" className="btn ghost small" onClick={() => setVoiceEnabled((v) => !v)}>
                  {voiceEnabled ? "🔊 Voice On" : "🔇 Muted"}
                </button>
              </div>
              <LiveAvatarMentorVisual gender={avatarGender} isSpeaking={isAvatarSpeaking} isListening={isListening} isThinking={sending} />
              <h3 style={{ margin: 0, color: "#4b1d2c" }}>{mentorName} • Live AI Mentor</h3>
              <div style={{ maxWidth: "520px", background: "#faf3f4", padding: "14px 18px", borderRadius: "16px", fontSize: "0.9rem", color: "#2b2124" }}>
                <FormattedMessage text={latestAssistantMsg} />
              </div>
            </div>
          ) : (
            <SmartScroll scrollRef={chatScrollBoxRef} style={{ padding: "20px 26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              {loading ? (
                <p style={{ color: "#66585c" }}>Loading...</p>
              ) : messages.length === 0 ? (
                <form
                  onSubmit={handleCheckinSubmit}
                  style={{ maxWidth: "640px", width: "100%", margin: "8px auto", background: "#fff", border: "1px solid rgba(120, 54, 75, 0.18)", borderRadius: "20px", padding: "22px", textAlign: "left" }}
                >
                  <h3 style={{ margin: "0 0 6px", color: "#78364b" }}>Quick Check-in Before We Begin</h3>
                  <p style={{ margin: "0 0 14px", fontSize: "0.9rem", color: "#66585c" }}>How are you feeling today, and what is your main goal?</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                    {CHECKIN_MOODS.map((m) => (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setSelectedMood(m.label)}
                        style={{
                          padding: "8px 14px",
                          borderRadius: "999px",
                          fontSize: "0.82rem",
                          fontWeight: 600,
                          cursor: "pointer",
                          background: selectedMood === m.label ? "#78364b" : "#fdf7f8",
                          color: selectedMood === m.label ? "#fff" : "#4a2c35",
                          border: "1px solid rgba(120, 54, 75, 0.2)",
                        }}
                      >
                        {m.emoji} {m.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={checkinGoal}
                    onChange={(e) => setCheckinGoal(e.target.value)}
                    placeholder={meta.placeholder}
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "12px", border: "1px solid #dcc8ce", marginBottom: "14px", boxSizing: "border-box" }}
                  />
                  <button type="submit" className="btn solid" disabled={sending}>
                    {sending ? "Starting..." : "Start Counselling →"}
                  </button>
                </form>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                      background: m.role === "user" ? "#78364b" : "#faf3f4",
                      color: m.role === "user" ? "#fff" : "#2b2124",
                      padding: "12px 16px",
                      borderRadius: "16px",
                      maxWidth: "75%",
                      textAlign: "left",
                    }}
                  >
                    {m.role === "user" ? m.message : <FormattedMessage text={m.message} />}
                  </div>
                ))
              )}

              {activeOptions.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "auto" }}>
                  {activeOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => sendMessage(opt)}
                      style={{ background: "#fdf7f8", border: "1px solid rgba(120, 54, 75, 0.35)", borderRadius: "999px", padding: "6px 13px", fontSize: "0.82rem", color: "#78364b", fontWeight: 600, cursor: "pointer" }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </SmartScroll>
          )}

          {!isToolView && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              style={{ padding: "12px 18px", borderTop: "1px solid #f0e4e7", display: "flex", gap: "10px", alignItems: "center", background: "#fff" }}
            >
              <input ref={fileInputRef} type="file" onChange={handleFilePick} style={{ display: "none" }} />
              <button type="button" onClick={() => fileInputRef.current?.click()} style={{ width: "40px", height: "40px", borderRadius: "10px", border: "1px solid #e3d3d7", background: "#fbf7f8", cursor: "pointer" }}>
                📎
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={selectedFile ? `Attached: ${selectedFile.name}` : "Type your message..."}
                style={{ flex: 1, padding: "11px 14px", borderRadius: "12px", border: "1px solid #e3d3d7" }}
              />
              <button type="button" onClick={toggleVoiceMic} style={{ width: "40px", height: "40px", borderRadius: "10px", border: "1px solid #e3d3d7", background: isListening ? "#78364b" : "#fbf7f8", color: isListening ? "#fff" : "#78364b", cursor: "pointer" }}>
                {isListening ? "⏹" : "🎤"}
              </button>
              <button type="submit" className="btn solid" disabled={sending}>
                {sending ? "..." : "Send"}
              </button>
            </form>
          )}
        </div>

        {!isToolView && (
          <aside
            className={`pw-panel-pop pw-roadmap ${mobileTab === "chat" ? "pw-hide-mobile" : ""}`}
            style={{
              width: "300px",
              minWidth: "300px",
              background: "linear-gradient(170deg, #62273b 0%, #78364b 55%, #8c445b 100%)",
              borderRadius: "20px",
              padding: "18px 16px",
              display: "flex",
              flexDirection: "column",
              height: "100%",
              overflow: "hidden",
              color: "#fff8f9",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <h3 style={{ margin: 0, fontSize: "1.05rem", color: "#fff" }}>Action Roadmap</h3>
              {roadmap.length > 0 && (
                <span style={{ fontSize: "0.72rem", background: "rgba(246, 219, 167, 0.22)", color: "#f8e3ba", padding: "2px 8px", borderRadius: "999px", fontWeight: 700 }}>
                  {completedCount}/{roadmap.length} ({roadmapPct}%)
                </span>
              )}
            </div>

            <SmartScroll style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {roadmap.length === 0 ? (
                <div style={{ background: "rgba(255,255,255,0.12)", padding: "14px", borderRadius: "12px", fontSize: "0.84rem", textAlign: "left" }}>
                  Your step-by-step action plan will appear here as you chat or complete a tool.
                </div>
              ) : (
                roadmap.map((item) => (
                  <label
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                      padding: "10px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.12)",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: "0.84rem",
                      textDecoration: item.is_done ? "line-through" : "none",
                    }}
                  >
                    <input type="checkbox" checked={Boolean(item.is_done)} onChange={() => toggleRoadmapCheck(item)} />
                    <span>{item.step_text}</span>
                  </label>
                ))
              )}
            </SmartScroll>

            <form onSubmit={handleAddCustomStep} style={{ marginTop: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", gap: "5px" }}>
                {["High", "Quick Win"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setCustomStepPriority(tag)}
                    style={{
                      border: "none",
                      borderRadius: "999px",
                      padding: "3px 8px",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      background: customStepPriority === tag ? "#f6dba7" : "rgba(255,255,255,0.12)",
                      color: customStepPriority === tag ? "#4b1d2c" : "#f8e3ba",
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  type="text"
                  value={customStepText}
                  onChange={(e) => setCustomStepText(e.target.value)}
                  placeholder="+ Add custom step..."
                  style={{ flex: 1, padding: "7px 10px", borderRadius: "10px", border: "1px solid rgba(248,227,186,0.3)", background: "rgba(255,255,255,0.12)", color: "#fff", fontSize: "0.8rem" }}
                />
                <button type="submit" style={{ background: "#f6dba7", color: "#4b1d2c", border: "none", borderRadius: "10px", padding: "0 12px", fontWeight: 700, cursor: "pointer" }}>
                  Add
                </button>
              </div>
            </form>
          </aside>
        )}
      </div>
    </section>
  );
}

function Hero({ onAuth, user, onOpenChat, onEnterDemo }) {
  const [done, setDone] = useState([true, false, false]);
  const [stageIdx, setStageIdx] = useState(0);
  const [selectedFrameGender, setSelectedFrameGender] = useState("female");

  const count = done.filter(Boolean).length;
  const pct = Math.round((count / GOALS.length) * 100);
  const toggle = (i) => setDone(done.map((d, j) => (j === i ? !d : d)));

  return (
    <section id="home" className="hero">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <h1>
            <span>Your Journey.</span>
            <span>Your Growth.</span>
            <span>Your Future.</span>
          </h1>
          <p className="lead">
            Pathwise brings <strong>1-on-1 Live AI Avatar counselling</strong>, smart business & career tools, and personal growth into one welcoming place.
          </p>
          <div className="cta">
            <button className="btn solid big" onClick={() => (user ? onOpenChat("career", "text") : onAuth("signup"))}>
              {user ? "Start AI Counseling" : "Start your journey"}
            </button>
            {!user && (
              <button type="button" className="btn big" onClick={() => onEnterDemo("career")} style={{ background: "#f6dba7", color: "#4b1d2c", fontWeight: 700 }}>
                Try Live Demo ✨
              </button>
            )}
            <button className="btn outline big" onClick={() => go("services")}>
              Explore services
            </button>
          </div>

          <div style={{ marginTop: "20px", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <button type="button" className="btn outline small" onClick={() => setSelectedFrameGender("female")}>
              Ava (She)
            </button>
            <button type="button" className="btn outline small" onClick={() => setSelectedFrameGender("male")}>
              Ethan (He)
            </button>
            <button
              type="button"
              className="btn solid small"
              onClick={() => (user ? onOpenChat("career", "avatar", selectedFrameGender) : onAuth("signup"))}
            >
              Talk 1-on-1 with {selectedFrameGender === "male" ? "Ethan" : "Ava"} →
            </button>
          </div>
        </div>

        <aside className="snap">
          <div className="snap-head">
            <h2>{HERO_STAGES[stageIdx].title}</h2>
            <span>{count}/{GOALS.length}</span>
          </div>
          <p style={{ fontSize: "0.88rem", color: "#57484c" }}>{HERO_STAGES[stageIdx].desc}</p>
          <div className="bar">
            <i style={{ width: `${pct}%` }} />
          </div>
          <ul>
            {GOALS.map((g, i) => (
              <li key={g}>
                <button type="button" className={done[i] ? "chk on" : "chk"} onClick={() => toggle(i)}>
                  <span className="box">{done[i] && "✓"}</span>{g}
                </button>
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            {HERO_STAGES.map((st, idx) => (
              <button
                key={st.title}
                type="button"
                className={idx === stageIdx ? "btn solid small" : "btn ghost small"}
                onClick={() => setStageIdx(idx)}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function About({ onOpenAboutPage }) {
  return (
    <section id="about" className="about">
      <div className="wrap about-in">
        <h2>One place to feel guided, supported and ready for what comes next.</h2>
        <p>
          Talk 1-on-1 with Ava or Ethan, use structured student, business, and self-development tools, and keep your roadmap in one place.
        </p>
        <div style={{ marginTop: "18px" }}>
          <button type="button" className="btn outline" onClick={onOpenAboutPage}>
            Meet Our 4-Member Team →
          </button>
        </div>
      </div>
    </section>
  );
}

function Services({ user, onOpenChat, onOpenServiceDetail }) {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="head">
          <h2>Support for every stage of life</h2>
          <p>Pick a counseling track to start your session or explore its tools.</p>
        </div>
        <div className="cards">
          {SERVICES.slice(0, 3).map((s) => (
            <article
              key={s.id || s.title}
              className="card pw-blend-card"
              style={{
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
              }}
              onClick={() => (user ? onOpenChat(s.id, "text") : onOpenServiceDetail(s.id))}
            >
              <div>
                <div className="tile"><Icon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
              <div className="card-actions" onClick={(e) => e.stopPropagation()} style={{ marginTop: "6px" }}>
                <button type="button" className="link" onClick={() => onOpenServiceDetail(s.id)}>
                  Explore Track →
                </button>
                <button
                  type="button"
                  className="btn solid small"
                  onClick={() => (user ? onOpenChat(s.id, "text") : onOpenServiceDetail(s.id))}
                >
                  Open Workspace
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const [step, setStep] = useState(0);
  return (
    <section id="how" className="how">
      <div className="wrap">
        <div className="head light">
          <h2>How it works</h2>
          <p>Four simple steps from first hello to steady progress.</p>
        </div>
        <div className="how-grid">
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <button type="button" className={i === step ? "step active" : "step"} onClick={() => setStep(i)}>
                  <span className="num">{i + 1}</span>{s.title}
                </button>
              </li>
            ))}
          </ol>
          <div className="panel" key={step}>
            <h3>{STEPS[step].title}</h3>
            <p>{STEPS[step].text}</p>
            <button type="button" className="btn gold" onClick={() => setStep((step + 1) % STEPS.length)}>
              {step === STEPS.length - 1 ? "Back to the start" : "Next step"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Why({ onOpenPage }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="head">
          <h2>Why choose Pathwise</h2>
          <p>Built to feel safe, simple and genuinely useful.</p>
        </div>
        <div className="cards">
          {WHY.map((w) => (
            <div
              key={w.title}
              className="card pw-blend-card"
              onClick={() => onOpenPage("mentors")}
              style={{ cursor: "pointer" }}
            >
              <div className="tile"><Icon name={w.icon} /></div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceDetailPage({ initialTrack = "career", onBackHome, onJumpTool, onOpenChat, user, onEnterDemo }) {
  const [track, setTrack] = useState(initialTrack || "career");
  useEffect(() => {
    if (initialTrack) setTrack(initialTrack);
  }, [initialTrack]);

  const serviceMeta = SERVICES.find((s) => s.id === track) || SERVICES[0];
  const toolsList = track === "career" ? CAREER_TOOLS : track === "business" ? BUSINESS_TOOLS : SELF_DEV_TOOLS;

  return (
    <main style={{ paddingTop: "36px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button type="button" className="btn ghost small" onClick={onBackHome} style={{ marginBottom: "16px" }}>
          ← Back to Home
        </button>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
          {[
            { id: "career", label: "Student & Career" },
            { id: "business", label: "Business & Startup" },
            { id: "self_dev", label: "Self-Development" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={track === t.id ? "btn solid small" : "btn outline small"}
              onClick={() => setTrack(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="card" style={{ marginBottom: "24px", textAlign: "left" }}>
          <h1>{serviceMeta.title}</h1>
          <p>{serviceMeta.text}</p>
          <button
            type="button"
            className="btn solid"
            onClick={() => (user ? onOpenChat(track, "text") : onEnterDemo(track))}
          >
            Open Workspace →
          </button>
        </div>
        <div className="cards">
          {toolsList.map((tool) => (
            <div key={tool.id} className="card pw-blend-card" onClick={() => onJumpTool(track, tool)} style={{ cursor: "pointer", textAlign: "left" }}>
              <h3>{tool.shortName}</h3>
              <p>{tool.subtitle}</p>
              <span style={{ fontWeight: 700, color: "#78364b", fontSize: "0.85rem" }}>Open Tool →</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function MentorsShowcasePage({ onBackHome, onOpenChat, onEnterDemo, user }) {
  return (
    <main style={{ paddingTop: "36px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button type="button" className="btn ghost small" onClick={onBackHome} style={{ marginBottom: "16px" }}>
          ← Back to Home
        </button>
        <h1>Meet Ava & Ethan</h1>
        <div className="cards" style={{ marginTop: "18px" }}>
          <div className="card pw-blend-card" style={{ textAlign: "left" }}>
            <div style={{ height: "110px" }}><AvatarCharacterSvg gender="female" /></div>
            <h3>Ava (She)</h3>
            <p>Warm & structured guidance for career clarity, study habits, and mindset.</p>
            <button type="button" className="btn solid small" onClick={() => (user ? onOpenChat("career", "avatar", "female") : onEnterDemo("career"))}>
              Talk with Ava →
            </button>
          </div>
          <div className="card pw-blend-card" style={{ textAlign: "left" }}>
            <div style={{ height: "110px" }}><AvatarCharacterSvg gender="male" /></div>
            <h3>Ethan (He)</h3>
            <p>Focused guidance for startup strategy, break-even planning, and execution.</p>
            <button type="button" className="btn solid small" onClick={() => (user ? onOpenChat("business", "avatar", "male") : onEnterDemo("business"))}>
              Talk with Ethan →
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function ResourcesPage({ onBackHome, onOpenChat, onEnterDemo, user }) {
  const guides = [
    { title: "30-Day Career Clarity Playbook", track: "career", summary: "Turn career confusion into clear weekly steps." },
    { title: "Founder Break-Even & Pricing Guide", track: "business", summary: "Check unit margins and monthly targets before scaling." },
    { title: "5-Minute Overthinking Reset", track: "self_dev", summary: "Calm mental loops and pick one small action." },
  ];
  return (
    <main style={{ paddingTop: "36px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button type="button" className="btn ghost small" onClick={onBackHome} style={{ marginBottom: "16px" }}>
          ← Back to Home
        </button>
        <h1>Resources & Playbooks</h1>
        <div className="cards" style={{ marginTop: "18px" }}>
          {guides.map((g) => (
            <div
              key={g.title}
              className="card pw-blend-card"
              onClick={() => (user ? onOpenChat(g.track, "text") : onEnterDemo(g.track))}
              style={{ cursor: "pointer", textAlign: "left" }}
            >
              <h3>{g.title}</h3>
              <p>{g.summary}</p>
              <span style={{ fontWeight: 700, color: "#78364b", fontSize: "0.85rem" }}>Start Guide →</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function Footer({ onOpenPage }) {
  return (
    <footer className="footer">
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} Pathwise Counseling Platform.</span>
        <button type="button" className="link" onClick={() => onOpenPage("about")}>
          About Team
        </button>
      </div>
    </footer>
  );
}

function AuthModal({ mode, setMode, onClose, onSuccess }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const signup = mode === "signup";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = signup ? "/api/signup" : "/api/login";
      const payload = signup ? { full_name: fullName, email, password } : { email, password };
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Something went wrong.");
      } else {
        onSuccess(data.user, data);
        onClose();
      }
    } catch {
      const fallbackUser = {
        full_name: fullName || email.split("@")[0] || "Pathwise Member",
        email,
      };
      onSuccess(fallbackUser, { is_new_user: signup });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        <form onSubmit={handleSubmit}>
          <h3>{signup ? "Create your account" : "Log in to Pathwise"}</h3>
          {error && <p style={{ color: "#b91c1c", fontSize: "0.88rem" }}>{error}</p>}
          {signup && (
            <label>
              Full name
              <input required placeholder="Your name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </label>
          )}
          <label>
            Email
            <input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Password
            <input type="password" required minLength="6" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <button type="submit" className="btn solid big full" disabled={loading}>
            {loading ? "Please wait..." : signup ? "Sign up" : "Log in"}
          </button>
          <p className="switch">
            {signup ? "Already have an account?" : "New here?"}{" "}
            <button type="button" className="link" onClick={() => setMode(signup ? "login" : "signup")}>
              {signup ? "Log in" : "Create an account"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [onboardingData, setOnboardingData] = useState(() => {
    try {
      const saved = localStorage.getItem("pathwise_user_needs");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [auth, setAuth] = useState(null);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("pathwise_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [view, setView] = useState("home");
  const [serviceDetailTrack, setServiceDetailTrack] = useState("career");
  const [chatCat, setChatCat] = useState("career");
  const [chatMode, setChatMode] = useState("text");
  const [chatAvatarGender, setChatAvatarGender] = useState("female");
  const [selectedToolOnOpen, setSelectedToolOnOpen] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("pathwise_theme") || "light");
  const [xp, setXp] = useState(() => Number(localStorage.getItem("pathwise_xp") || 120));
  const [streak] = useState(() => Number(localStorage.getItem("pathwise_streak") || 3));

  const awardXp = (pts = 10) => {
    setXp((prev) => {
      const next = prev + pts;
      localStorage.setItem("pathwise_xp", String(next));
      return next;
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("pathwise_theme", next);
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleAuthSuccess = (u) => {
    setUser(u);
    localStorage.setItem("pathwise_user", JSON.stringify(u));
    setView("home");
    setTimeout(() => go("services"), 150);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("pathwise_user");
    setView("home");
  };

  const enterDemoMode = (cat = "career") => {
    const demoUser = { full_name: "Demo Guest", email: "demo@pathwise.ai", isDemo: true };
    setUser(demoUser);
    setChatCat(cat);
    setChatMode("text");
    setChatAvatarGender("female");
    setSelectedToolOnOpen(null);
    setView("chat");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openChatWithCategory = (cat, mode = "text", avatarGender = "female", toolObj = null) => {
    setChatCat(cat);
    setChatMode(mode);
    setChatAvatarGender(avatarGender);
    setSelectedToolOnOpen(toolObj);
    setView("chat");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const jumpToTool = (cat, toolObj) => {
    if (!user) {
      const demoUser = { full_name: "Demo Guest", email: "demo@pathwise.ai", isDemo: true };
      setUser(demoUser);
    }
    openChatWithCategory(cat, "text", "female", toolObj);
  };

  const openPage = (pageName, track = "career") => {
    if (pageName === "service-detail") setServiceDetailTrack(track);
    setView(pageName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isChatView = Boolean(user && view === "chat");
  const isProfileView = Boolean(user && view === "profile");

  return (
    <>
      <style>{`
        .pw-clean-scroll {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }
        .pw-clean-scroll::-webkit-scrollbar {
          display: none !important;
        }
        .pw-blend-card {
          background: linear-gradient(135deg, #fcf6f2 0%, #f9ebd2 52%, #f1d9e0 100%) !important;
          border: 1.5px solid rgba(120, 54, 75, 0.2) !important;
          box-shadow: 0 10px 26px rgba(75, 29, 44, 0.08) !important;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease !important;
        }
        .pw-blend-card:hover {
          transform: translateY(-6px) scale(1.01) !important;
          box-shadow: 0 20px 40px rgba(120, 54, 75, 0.18) !important;
        }
        @media (max-width: 900px) {
          .pw-workspace {
            padding: 8px !important;
          }
          .pw-center {
            margin-right: 0 !important;
          }
          .pw-roadmap,
          .pw-hide-mobile {
            display: none !important;
          }
        }
      `}</style>

      <div className={theme === "dark" ? "pw-theme-dark" : ""}>
        {!isChatView && !isProfileView && (
          <Navbar
            onAuth={setAuth}
            user={user}
            onLogout={handleLogout}
            onOpenChat={openChatWithCategory}
            onEnterDemo={enterDemoMode}
            onOpenPalette={() => setPaletteOpen(true)}
            onOpenPage={openPage}
          />
        )}

        {isChatView ? (
          <AICounselorWorkspace
            user={user}
            category={chatCat}
            initialMode={chatMode}
            initialAvatarGender={chatAvatarGender}
            initialTool={selectedToolOnOpen}
            onBackHome={() => {
              setSelectedToolOnOpen(null);
              setView("home");
              setTimeout(() => go("services"), 100);
            }}
            onOpenProfile={() => setView("profile")}
            onOpenPalette={() => setPaletteOpen(true)}
            onAwardXp={awardXp}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        ) : isProfileView ? (
          <UserProfileView
            user={user}
            onBackToChat={() => setView("chat")}
            onBackServices={() => {
              setView("home");
              setTimeout(() => go("services"), 100);
            }}
            onLogout={handleLogout}
            xp={xp}
            streak={streak}
          />
        ) : view === "about" ? (
          <>
            <AboutUsPage
              onBackHome={() => openPage("home")}
              onOpenChat={openChatWithCategory}
              onAuth={setAuth}
              user={user}
            />
            <Footer onOpenPage={openPage} />
          </>
        ) : view === "service-detail" ? (
          <>
            <ServiceDetailPage
              initialTrack={serviceDetailTrack}
              onBackHome={() => openPage("home")}
              onJumpTool={jumpToTool}
              onOpenChat={openChatWithCategory}
              user={user}
              onEnterDemo={enterDemoMode}
            />
            <Footer onOpenPage={openPage} />
          </>
        ) : view === "mentors" ? (
          <>
            <MentorsShowcasePage
              onBackHome={() => openPage("home")}
              onOpenChat={openChatWithCategory}
              onEnterDemo={enterDemoMode}
              user={user}
            />
            <Footer onOpenPage={openPage} />
          </>
        ) : view === "resources" ? (
          <>
            <ResourcesPage
              onBackHome={() => openPage("home")}
              onOpenChat={openChatWithCategory}
              onEnterDemo={enterDemoMode}
              user={user}
            />
            <Footer onOpenPage={openPage} />
          </>
        ) : (
          <>
            <main>
              <Hero onAuth={setAuth} user={user} onOpenChat={openChatWithCategory} onEnterDemo={enterDemoMode} />
              <Services
                user={user}
                onOpenChat={openChatWithCategory}
                onOpenServiceDetail={(trackId) => openPage("service-detail", trackId)}
              />
              <About onOpenAboutPage={() => openPage("about")} />
              <HowItWorks />
              <Why onOpenPage={openPage} />
            </main>
            <Footer onOpenPage={openPage} />
          </>
        )}

        {auth && (
          <AuthModal
            mode={auth}
            setMode={setAuth}
            onClose={() => setAuth(null)}
            onSuccess={(u, meta) => {
              handleAuthSuccess(u);
              const savedPerUser = u?.email ? localStorage.getItem(`pathwise_onboarding_${u.email}`) : null;
              const isComplete = Boolean(meta?.onboarding_completed || savedPerUser || onboardingData);
              if (meta?.is_new_user || !isComplete) {
                setOnboardingOpen(true);
              }
            }}
          />
        )}

        <CommandPaletteModal
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onJumpCategory={(cat, mode, gender = "female") => {
            if (!user) enterDemoMode(cat);
            else openChatWithCategory(cat, mode, gender);
          }}
          onJumpTool={jumpToTool}
          onEnterDemo={enterDemoMode}
        />

        <OnboardingModal
          open={onboardingOpen}
          user={user}
          initialData={onboardingData}
          onClose={() => setOnboardingOpen(false)}
          onSaved={(saved) => setOnboardingData(saved)}
        />
      </div>
    </>
  );
}