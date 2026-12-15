import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const API_URL = import.meta.env?.VITE_API_URL || "http://127.0.0.1:8000";
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const getLevelFromXp = (xp) => {
  if (xp >= 500) return "Pathwise Master";
  if (xp >= 200) return "Growth Builder";
  return "Explorer";
};

/* ============================================================================
   1. 3-QUESTION ONBOARDING MODAL FOR NEW USERS (SAVES TO pathwise_user_needs)
   ============================================================================ */
function OnboardingModal({ open, onComplete, onClose }) {
  const [step, setStep] = useState(1);
  const [primaryGoal, setPrimaryGoal] = useState("");
  const [currentStage, setCurrentStage] = useState("");
  const [biggestChallenge, setBiggestChallenge] = useState("");

  useEffect(() => {
    if (open) setStep(1);
  }, [open]);

  if (!open) return null;

  const handleFinish = () => {
    const needsData = {
      primaryGoal,
      currentStage,
      biggestChallenge,
      completedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem("pathwise_user_needs", JSON.stringify(needsData));
    } catch {}
    onComplete(needsData);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(38, 12, 22, 0.68)",
        backdropFilter: "blur(6px)",
        zIndex: 10000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "520px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#fcf8f6",
          borderRadius: "24px",
          border: "2px solid #d8a657",
          boxShadow: "0 28px 64px rgba(43, 14, 24, 0.42)",
          padding: "26px 28px",
          textAlign: "left",
          position: "relative",
          color: "#2b2124",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close onboarding"
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            border: "1px solid rgba(120, 54, 75, 0.25)",
            background: "#fff",
            color: "#78364b",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          ×
        </button>

        <div style={{ marginBottom: "16px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.74rem",
              fontWeight: 700,
              color: "#78364b",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: "6px",
            }}
          >
            <span>Personalize Your Pathwise</span>
            <span>Question {step} of 3</span>
          </div>
          <div style={{ width: "100%", height: "7px", background: "#edd8de", borderRadius: "999px", overflow: "hidden" }}>
            <div
              style={{
                width: `${(step / 3) * 100}%`,
                height: "100%",
                background: "linear-gradient(90deg, #4b1d2c, #d8a657)",
                transition: "width 0.3s ease",
              }}
            />
          </div>
        </div>

        {step === 1 && (
          <div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1.28rem", color: "#4b1d2c" }}>
              1. What brings you to Pathwise today?
            </h3>
            <p style={{ margin: "0 0 14px", fontSize: "0.86rem", color: "#66585c" }}>
              Choose your primary focus so Ava &amp; Ethan can tailor your guidance.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px", marginBottom: "18px" }}>
              {[
                { label: "Student & Career Counseling", desc: "Stream selection after 10th/12th, Aptitude & IQ Test & roadmaps" },
                { label: "Business & Startup Guidance", desc: "Idea validation, pricing, break-even & customer strategy" },
                { label: "Self-Development & Mindset", desc: "Daily habits, confidence & calm exam/work focus" },
              ].map((opt) => {
                const active = primaryGoal === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setPrimaryGoal(opt.label)}
                    style={{
                      textAlign: "left",
                      padding: "12px 15px",
                      borderRadius: "14px",
                      border: active ? "2px solid #78364b" : "1px solid rgba(120, 54, 75, 0.2)",
                      background: active ? "#f6eaed" : "#ffffff",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "#4b1d2c" }}>{opt.label}</div>
                    <div style={{ fontSize: "0.78rem", color: "#66585c", marginTop: "2px" }}>{opt.desc}</div>
                  </button>
                );
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="button"
                disabled={!primaryGoal}
                onClick={() => setStep(2)}
                style={{
                  background: !primaryGoal ? "rgba(120, 54, 75, 0.4)" : "#78364b",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "10px 22px",
                  fontWeight: 600,
                  cursor: !primaryGoal ? "not-allowed" : "pointer",
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1.28rem", color: "#4b1d2c" }}>
              2. Where are you in your journey right now?
            </h3>
            <p style={{ margin: "0 0 14px", fontSize: "0.86rem", color: "#66585c" }}>
              Select your current academic or professional stage.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "18px" }}>
              {[
                "School (Class 9–12)",
                "College / Undergraduate",
                "Early-Stage Founder",
                "Working Professional",
              ].map((st) => {
                const active = currentStage === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setCurrentStage(st)}
                    style={{
                      textAlign: "left",
                      padding: "13px",
                      borderRadius: "14px",
                      border: active ? "2px solid #78364b" : "1px solid rgba(120, 54, 75, 0.2)",
                      background: active ? "#f6eaed" : "#ffffff",
                      fontWeight: 600,
                      fontSize: "0.86rem",
                      color: "#4b1d2c",
                      cursor: "pointer",
                    }}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                type="button"
                onClick={() => setStep(1)}
                style={{
                  background: "#fff",
                  border: "1px solid rgba(120, 54, 75, 0.25)",
                  color: "#78364b",
                  borderRadius: "12px",
                  padding: "10px 18px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!currentStage}
                onClick={() => setStep(3)}
                style={{
                  background: !currentStage ? "rgba(120, 54, 75, 0.4)" : "#78364b",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "10px 22px",
                  fontWeight: 600,
                  cursor: !currentStage ? "not-allowed" : "pointer",
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1.28rem", color: "#4b1d2c" }}>
              3. What is your biggest roadblock?
            </h3>
            <p style={{ margin: "0 0 14px", fontSize: "0.86rem", color: "#66585c" }}>
              We will open your matching counseling workspace immediately.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px", marginBottom: "18px" }}>
              {[
                "Too many choices — I need clarity & a roadmap",
                "I want to test my IQ & aptitude strengths first",
                "Validating business pricing, budget & customers",
                "Overthinking, exam stress & daily consistency",
              ].map((ch) => {
                const active = biggestChallenge === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setBiggestChallenge(ch)}
                    style={{
                      textAlign: "left",
                      padding: "12px 15px",
                      borderRadius: "14px",
                      border: active ? "2px solid #78364b" : "1px solid rgba(120, 54, 75, 0.2)",
                      background: active ? "#f6eaed" : "#ffffff",
                      fontWeight: 600,
                      fontSize: "0.86rem",
                      color: "#4b1d2c",
                      cursor: "pointer",
                    }}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                type="button"
                onClick={() => setStep(2)}
                style={{
                  background: "#fff",
                  border: "1px solid rgba(120, 54, 75, 0.25)",
                  color: "#78364b",
                  borderRadius: "12px",
                  padding: "10px 18px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!biggestChallenge}
                onClick={handleFinish}
                style={{
                  background: !biggestChallenge ? "rgba(120, 54, 75, 0.4)" : "#4b1d2c",
                  color: "#f6dba7",
                  border: "1.5px solid #d8a657",
                  borderRadius: "12px",
                  padding: "10px 22px",
                  fontWeight: 700,
                  cursor: !biggestChallenge ? "not-allowed" : "pointer",
                }}
              >
                Open My Workspace ✨
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   2. CATEGORIES & ALL 11 INTERACTIVE TOOLS (INCLUDING APTITUDE & IQ TEST)
   ============================================================================ */
const CATEGORIES = [
  {
    id: "career",
    badge: "Students & Career",
    title: "Student & Career Counseling",
    icon: "cap",
    summary: "Subject streams, college paths, skill roadmaps, and structured exam preparation.",
    chips: ["Class 10 Stream Choice", "Tech vs Design Roadmap", "Internship Prep"],
  },
  {
    id: "business",
    badge: "Founders & Growth",
    title: "Business Counseling",
    icon: "chart",
    summary: "Validate ideas, refine pricing, prioritize customers, and plan early traction.",
    chips: ["Validate Startup Idea", "First 100 Customers", "Pricing & Positioning"],
  },
  {
    id: "self_dev",
    badge: "Mindset & Habits",
    title: "Self-Development Counseling",
    icon: "leaf",
    summary: "Build realistic routines, manage academic stress, and strengthen daily confidence.",
    chips: ["Beat Procrastination", "Calm Exam Anxiety", "7-Day Focus Reset"],
  },
];

const CAREER_TOOLS = [
  {
    id: "career_clarity_assessment",
    shortName: "Career Clarity",
    title: "Career Clarity Assessment",
    subtitle: "3-minute evaluation to match your strengths with ideal streams & roles",
    badge: "Assessment",
    buttonText: "Assess",
    fields: [
      { key: "stage", label: "Current Academic Stage", type: "select", options: ["Class 9–10", "Class 11–12", "Undergraduate College", "Final Year / Job Seeker"] },
      { key: "subjects", label: "Favorite Subjects or Activities", placeholder: "e.g., Coding, Maths, Design, Writing, Biology..." },
      { key: "workStyle", label: "Preferred Work Style", type: "select", options: ["Analytical & Problem Solving", "Creative & Visual", "People, Leadership & Management", "Hands-On Research & Building"] },
    ],
    buildPrompt: (d) =>
      `Run a Career Clarity Assessment for me. Stage: ${d.stage || "Student"}. Favorite subjects/activities: ${d.subjects || "General"}. Work style: ${d.workStyle || "Analytical"}. Recommend my top 3 matching career paths, required core skills, and an immediate 30-day exploration step.`,
  },
  {
    id: "aptitude_iq_test",
    shortName: "Aptitude & IQ Test",
    title: "Aptitude & IQ Assessment",
    subtitle: "Interactive MCQ test measuring Quantitative, Logical & Verbal reasoning",
    badge: "Interactive Quiz",
    buttonText: "Start Test",
    isQuiz: true,
    questions: [
      {
        id: "q1",
        skill: "Numerical Reasoning",
        question: "A student scores 72, 84, and 90 in three tests. What score is needed in the 4th test to achieve an exact average of 84?",
        options: ["88", "90", "92", "96"],
        answerIndex: 1,
        explanation: "84 × 4 = 336 total needed. 72 + 84 + 90 = 246, so 336 − 246 = 90.",
      },
      {
        id: "q2",
        skill: "Logical Pattern",
        question: "Find the next number in the sequence: 3, 7, 15, 31, 63, ?",
        options: ["95", "125", "127", "131"],
        answerIndex: 2,
        explanation: "Each term doubles and adds 1 (63 × 2 + 1 = 127).",
      },
      {
        id: "q3",
        skill: "Deductive Logic",
        question: "All top builders practice daily. Riya practices daily. Which conclusion is strictly valid?",
        options: [
          "Riya is definitely a top builder",
          "Riya follows a habit shared by top builders",
          "No one else practices daily",
          "Daily practice guarantees success",
        ],
        answerIndex: 1,
        explanation: "Affirming the consequent does not prove membership, only shared habit.",
      },
      {
        id: "q4",
        skill: "Quantitative Ratio",
        question: "If 4 developers complete a prototype in 12 days, how many days will 6 developers take at the same pace?",
        options: ["6 days", "8 days", "9 days", "18 days"],
        answerIndex: 1,
        explanation: "Total work = 4 × 12 = 48 dev-days; 48 ÷ 6 = 8 days.",
      },
      {
        id: "q5",
        skill: "Verbal & Analytical",
        question: "Which word does NOT belong with the others?",
        options: ["Hypothesis", "Algorithm", "Conjecture", "Assumption"],
        answerIndex: 1,
        explanation: "Algorithm is a deterministic procedure; the other three are untested premises.",
      },
    ],
  },
  {
    id: "career_roadmap_generator",
    shortName: "Career Roadmap",
    title: "Career Roadmap Generator",
    subtitle: "Step-by-step milestone plan from beginner to job-ready",
    badge: "Roadmap",
    buttonText: "Generate",
    fields: [
      { key: "targetRole", label: "Target Career / Role", placeholder: "e.g., Full-Stack Developer, Data Analyst, Product Designer..." },
      { key: "timeline", label: "Target Timeline", type: "select", options: ["3 Months Intensive", "6 Months Balanced", "1 Year Comprehensive"] },
      { key: "currentLevel", label: "Current Skill Level", type: "select", options: ["Complete Beginner", "Know Basics", "Built Small Projects"] },
    ],
    buildPrompt: (d) =>
      `Build a structured Career Roadmap for becoming a ${d.targetRole || "Software Engineer"} within ${d.timeline || "6 Months"}. Current level: ${d.currentLevel || "Beginner"}. Break it into clear monthly phases, portfolio projects, and weekly study hours.`,
  },
  {
    id: "skill_gap_analyzer",
    shortName: "Skill Gap Analyzer",
    title: "Skill Gap Analyzer",
    subtitle: "Compare your current skills against industry requirements",
    badge: "Diagnostics",
    buttonText: "Analyze",
    fields: [
      { key: "goalRole", label: "Target Role or Internship", placeholder: "e.g., AI/ML Intern, Frontend Engineer, Business Analyst..." },
      { key: "knownSkills", label: "Skills You Already Have", placeholder: "e.g., Python, HTML/CSS, Excel, Public Speaking..." },
      { key: "hours", label: "Weekly Study Hours Available", type: "select", options: ["5–8 hrs/week", "10–15 hrs/week", "20+ hrs/week"] },
    ],
    buildPrompt: (d) =>
      `Perform a Skill Gap Analysis for ${d.goalRole || "my target role"}. Skills I already have: ${d.knownSkills || "basic fundamentals"}. Available time: ${d.hours || "10 hrs/week"}. Identify my top 4 missing industry skills ranked by priority and the fastest way to close each gap.`,
  },
  {
    id: "resume_linkedin_optimizer",
    shortName: "Resume & LinkedIn",
    title: "Resume & LinkedIn Optimizer",
    subtitle: "Turn raw project notes into high-impact bullet points & headlines",
    badge: "Profile Boost",
    buttonText: "Optimize",
    fields: [
      { key: "role", label: "Target Role", placeholder: "e.g., Software Engineering Intern" },
      { key: "rawBullets", label: "Your Current Experience / Project Notes", placeholder: "Paste rough resume points or describe a project you built..." },
      { key: "focus", label: "Optimization Goal", type: "select", options: ["ATS Resume Bullet Points", "LinkedIn Headline & About Summary", "Both Resume & LinkedIn"] },
    ],
    buildPrompt: (d) =>
      `Optimize my profile for ${d.role || "an internship"} (${d.focus || "Both Resume & LinkedIn"}). Here are my raw project/experience notes: "${d.rawBullets || "Built a full-stack web app"}". Rewrite them using strong action verbs and measurable impact.`,
  },
];

const BUSINESS_TOOLS = [
  {
    id: "startup_idea_validator",
    shortName: "Idea Validator",
    title: "Startup Idea Validator",
    subtitle: "Stress-test demand, target customer pain & monetization viability",
    badge: "Validation",
    buttonText: "Validate",
    fields: [
      { key: "idea", label: "Startup or Business Idea", placeholder: "Describe what you want to build or sell in 1–2 sentences..." },
      { key: "audience", label: "Target Customer", placeholder: "e.g., College students, local cafes, D2C brands..." },
      { key: "model", label: "Revenue Model", type: "select", options: ["Monthly Subscription (SaaS)", "One-Time Purchase / E-Commerce", "Service / Agency Retainer", "Marketplace Commission"] },
    ],
    buildPrompt: (d) =>
      `Validate this startup idea rigorously: "${d.idea || "New online platform"}". Target customer: ${d.audience || "Early adopters"}. Revenue model: ${d.model || "Subscription"}. Score its demand viability, highlight the 2 biggest risks, and give a 48-hour no-code validation test.`,
  },
  {
    id: "business_model_canvas",
    shortName: "Lean Canvas",
    title: "1-Page Lean Business Canvas",
    subtitle: "Generate a crisp Value Proposition, Channels & Revenue blueprint",
    badge: "Strategy",
    buttonText: "Build Canvas",
    fields: [
      { key: "venture", label: "Venture Name & Core Offering", placeholder: "e.g., EcoBox — sustainable packaging for local bakeries" },
      { key: "advantage", label: "Your Unfair Advantage / Edge", placeholder: "e.g., 30% cheaper local supplier network, faster delivery..." },
      { key: "budget", label: "Starting Capital", type: "select", options: ["Bootstrapped (₹0–₹25,000)", "Micro-Seed (₹25,000–₹2 Lakhs)", "Funded (₹2 Lakhs+)"] },
    ],
    buildPrompt: (d) =>
      `Create a 1-Page Lean Business Canvas for "${d.venture || "my startup"}". Unfair advantage: ${d.advantage || "direct customer access"}. Budget: ${d.budget || "Bootstrapped"}. Cover Problem, Solution, Unique Value Proposition, Customer Segments, Channels, and Key Metrics concisely.`,
  },
  {
    id: "pricing_profit_calculator",
    shortName: "Pricing & Margin",
    title: "Pricing & Break-Even Planner",
    subtitle: "Calculate unit economics, healthy margins & first-100 customer targets",
    badge: "Unit Economics",
    buttonText: "Calculate",
    fields: [
      { key: "offer", label: "Product or Service Offer", placeholder: "e.g., Handmade jewelry box, UI design package, SaaS tool..." },
      { key: "cost", label: "Estimated Cost per Unit / Delivery", placeholder: "e.g., ₹350" },
      { key: "goal", label: "Monthly Profit Target", placeholder: "e.g., ₹50,000/month" },
    ],
    buildPrompt: (d) =>
      `Design a Pricing & Break-Even Plan for "${d.offer || "my product"}". Unit/delivery cost: ${d.cost || "low"}. Monthly profit goal: ${d.goal || "₹50,000/month"}. Suggest 3 pricing tiers (Starter, Core, Premium), calculate gross margin, and show exact sales volume needed to hit the goal.`,
  },
];

const SELF_DEV_TOOLS = [
  {
    id: "habit_routine_architect",
    shortName: "Habit Architect",
    title: "7-Day Focus & Habit Architect",
    subtitle: "Design a realistic daily routine without burnout or overwhelm",
    badge: "Routine",
    buttonText: "Build Routine",
    fields: [
      { key: "goal", label: "Main Habit or Goal to Build", placeholder: "e.g., Study 3 focused hours daily, wake up at 6:30 AM, workout..." },
      { key: "blocker", label: "Biggest Distraction / Blocker", type: "select", options: ["Phone & Social Media Scrolling", "Procrastination & Overthinking", "Low Energy After Classes/Work", "Inconsistent Schedule"] },
      { key: "window", label: "Best Energy Window", type: "select", options: ["Early Morning", "Afternoon", "Late Evening / Night"] },
    ],
    buildPrompt: (d) =>
      `Act as my Habit Architect. Goal: "${d.goal || "Daily deep focus"}". Main blocker: ${d.blocker || "Procrastination"}. Peak energy window: ${d.window || "Morning"}. Give me a realistic 7-day habit stacking schedule and a 2-minute anti-procrastination trigger.`,
  },
  {
    id: "exam_stress_reset",
    shortName: "Stress & Anxiety Reset",
    title: "Cognitive Stress & Overthinking Reset",
    subtitle: "Reframe academic or founder pressure into calm, actionable steps",
    badge: "Mindset",
    buttonText: "Reframe",
    fields: [
      { key: "situation", label: "What is stressing you out right now?", placeholder: "e.g., Upcoming semester exams, startup launch fear, public speaking..." },
      { key: "intensity", label: "Current Stress Level", type: "select", options: ["Mild Overwhelm", "Moderate Pressure", "High Anxiety / Stuck"] },
    ],
    buildPrompt: (d) =>
      `Help me do a calm Cognitive Stress Reset. Current situation: "${d.situation || "Exam and workload pressure"}". Intensity: ${d.intensity || "Moderate"}. Separate what is inside my control vs outside my control, and give me 3 immediate grounding actions for today.`,
  },
  {
    id: "decision_clarity_matrix",
    shortName: "Decision Matrix",
    title: "2-Option Decision Clarity Matrix",
    subtitle: "Weigh two tough choices objectively across risk, growth & regret",
    badge: "Clarity",
    buttonText: "Compare",
    fields: [
      { key: "optionA", label: "Option A", placeholder: "e.g., Take campus placement job now" },
      { key: "optionB", label: "Option B", placeholder: "e.g., Pursue Master's degree / build startup" },
      { key: "priority", label: "Top Priority Right Now", type: "select", options: ["Long-Term Learning & Growth", "Financial Stability", "Speed & Momentum", "Work-Life Balance"] },
    ],
    buildPrompt: (d) =>
      `Run a Decision Clarity Matrix comparing Option A ("${d.optionA || "Option A"}") vs Option B ("${d.optionB || "Option B"}"). My #1 priority is ${d.priority || "Long-Term Growth"}. Compare both on 1-year upside, downside risk, and give a clear recommendation.`,
  },
];

/* ============================================================================
   3. COMMAND PALETTE, ICONS, SCROLL AREA, AVATAR SVG & TOOL WORKSPACE MODAL
   ============================================================================ */
function CommandPaletteModal({
  open,
  onClose,
  onJumpCategory,
  onJumpTool,
  onEnterDemo,
  onToggleTheme,
  theme,
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  if (!open) return null;

  const commands = [
    { id: "cmd_demo", group: "Quick Actions", title: "Try Live Demo Workspace", subtitle: "Open AI Counselor without signup", action: () => onEnterDemo("career") },
    { id: "cmd_career", group: "AI Mentors", title: "Student & Career Counseling", subtitle: "1-on-1 Academic & Career Mentor", action: () => onJumpCategory("career", "text") },
    { id: "cmd_business", group: "AI Mentors", title: "Business & Startup Counseling", subtitle: "Founder Strategy & Growth Mentor", action: () => onJumpCategory("business", "text") },
    { id: "cmd_self", group: "AI Mentors", title: "Self-Development & Mindset", subtitle: "Habits, Confidence & CBT Reframing", action: () => onJumpCategory("self_dev", "text") },
    { id: "cmd_avatar_f", group: "Live Avatars", title: "Talk 1-on-1 with Ava", subtitle: "Female Live Voice AI Mentor", action: () => onJumpCategory("career", "avatar", "female") },
    { id: "cmd_avatar_m", group: "Live Avatars", title: "Talk 1-on-1 with Ethan", subtitle: "Male Live Voice AI Mentor", action: () => onJumpCategory("career", "avatar", "male") },
    { id: "cmd_theme", group: "Preferences", title: `Switch to ${theme === "dark" ? "Warm Cream" : "Midnight Burgundy"} Mode`, subtitle: "Toggle app color theme", action: onToggleTheme },
    ...CAREER_TOOLS.map((t) => ({ id: t.id, group: "Student Tools", title: t.shortName, subtitle: t.subtitle, action: () => onJumpTool("career", t) })),
    ...BUSINESS_TOOLS.map((t) => ({ id: t.id, group: "Business Tools", title: t.shortName, subtitle: t.subtitle, action: () => onJumpTool("business", t) })),
    ...SELF_DEV_TOOLS.map((t) => ({ id: t.id, group: "Self-Dev Tools", title: t.shortName, subtitle: t.subtitle, action: () => onJumpTool("self_dev", t) })),
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? commands.filter((c) => c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q) || c.group.toLowerCase().includes(q))
    : commands.slice(0, 9);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(38, 12, 22, 0.56)",
        backdropFilter: "blur(6px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px 16px 24px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "560px",
          background: "#ffffff",
          borderRadius: "20px",
          border: "1.5px solid rgba(120, 54, 75, 0.25)",
          boxShadow: "0 26px 60px rgba(43, 14, 24, 0.35)",
          overflow: "hidden",
          textAlign: "left",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 18px", borderBottom: "1px solid #f0e4e7", background: "#fcf8f9" }}>
          <span style={{ fontSize: "1rem", color: "#78364b" }}>⌘</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, AI mentors, or actions..."
            style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontSize: "0.95rem", color: "#2b2124" }}
          />
          <button
            type="button"
            onClick={onClose}
            style={{ border: "1px solid #e3d3d7", background: "#fff", color: "#78364b", borderRadius: "8px", padding: "3px 8px", fontSize: "0.75rem", fontWeight: 700, cursor: "pointer" }}
          >
            ESC
          </button>
        </div>

        <div style={{ maxHeight: "360px", overflowY: "auto", padding: "10px" }}>
          {filtered.length === 0 ? (
            <p style={{ padding: "18px", textAlign: "center", color: "#66585c", fontSize: "0.88rem", margin: 0 }}>
              No matching command found for "{query}".
            </p>
          ) : (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={() => {
                  cmd.action();
                  onClose();
                }}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  padding: "10px 12px",
                  borderRadius: "12px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#fdf4f6")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#2b2124" }}>{cmd.title}</div>
                  <div style={{ fontSize: "0.76rem", color: "#66585c" }}>{cmd.subtitle}</div>
                </div>
                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "3px 9px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                  {cmd.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const ICONS = {
  cap: "M2 9l10-5 10 5-10 5-10-5z M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  chart: "M3 3v18h18 M7 15l4-4 3 3 5-6",
  leaf: "M5 19c0-9 5-14 14-14 0 9-5 14-14 14z M5 19l8-8",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  heart: "M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z",
  spark: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3",
  users: "M16 20v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1 M10 11a3 3 0 100-6 3 3 0 000 6z M20 20v-1a3 3 0 00-2-3",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
    <path d={ICONS[name]} />
  </svg>
);

function SmartScrollArea({ children, scrollRef, style, pillColor = "rgba(120, 54, 75, 0.38)" }) {
  const internalRef = useRef(null);
  const elRef = scrollRef || internalRef;
  const hideTimerRef = useRef(null);
  const [pill, setPill] = useState({ visible: false, topPct: 0, heightPct: 18 });

  const handleScroll = () => {
    const el = elRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 4) return;

    const ratio = Math.min(1, Math.max(0, el.scrollTop / maxScroll));
    const hPct = Math.min(35, Math.max(12, Math.round((el.clientHeight / el.scrollHeight) * 100)));
    setPill({ visible: true, topPct: ratio * (100 - hPct), heightPct: hPct });

    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setPill((prev) => ({ ...prev, visible: false }));
    }, 650);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  return (
    <div style={{ position: "relative", flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div ref={elRef} onScroll={handleScroll} className="pw-clean-scroll" style={{ flex: 1, overflowY: "auto", ...style }}>
        {children}
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "8px",
          bottom: "8px",
          right: "5px",
          width: "6px",
          pointerEvents: "none",
          opacity: pill.visible ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        <span
          style={{
            position: "absolute",
            right: 0,
            top: `${pill.topPct}%`,
            height: `${pill.heightPct}%`,
            minHeight: "22px",
            width: "5px",
            borderRadius: "999px",
            background: pillColor,
          }}
        />
      </div>
    </div>
  );
}

function FormattedMessage({ text }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
      {text.split("\n").map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} style={{ height: "3px" }} />;
        const isBullet = /^(\*|-|\d+\.)\s+/.test(trimmed);
        const cleanLine = trimmed.replace(/^(\*|-)\s+/, "• ");
        const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
        return (
          <div key={i} style={{ paddingLeft: isBullet ? "10px" : "0", textAlign: "left" }}>
            {parts.map((part, j) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={j}>{part.slice(2, -2)}</strong>
              ) : (
                <span key={j}>{part}</span>
              )
            )}
          </div>
        );
      })}
    </div>
  );
}

function AvatarCharacterSvg({
  gender = "female",
  blink = false,
  mouthOpen = 0,
  isThinking = false,
  isSpeaking = false,
}) {
  const isMale = gender === "male";
  const uid = isMale ? "male" : "female";

  return (
    <svg
      viewBox="0 0 200 200"
      style={{
        width: "100%",
        height: "100%",
        transform: isSpeaking ? "translateY(-1.5px)" : "translateY(0px)",
        transition: "transform 0.2s ease",
      }}
      role="img"
      aria-label={isMale ? "Ethan Male AI Mentor Avatar" : "Ava Female AI Mentor Avatar"}
    >
      <defs>
        <linearGradient id={`pwSkin_${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isMale ? "#edc4aa" : "#f6d2bd"} />
          <stop offset="100%" stopColor={isMale ? "#d7a386" : "#e5b398"} />
        </linearGradient>
        <linearGradient id={`pwBlazer_${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isMale ? "#6e2c41" : "#8a3d55"} />
          <stop offset="100%" stopColor={isMale ? "#3e1422" : "#521d2e"} />
        </linearGradient>
        <linearGradient id={`pwHair_${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#26141b" />
          <stop offset="100%" stopColor="#14090d" />
        </linearGradient>
      </defs>

      {!isMale && (
        <path
          d="M52 92 C48 44, 152 44, 148 92 C152 132, 142 156, 134 162 L66 162 C58 156, 48 132, 52 92 Z"
          fill={`url(#pwHair_${uid})`}
        />
      )}

      <path
        d={
          isMale
            ? "M30 200 C35 162, 64 150, 100 150 C136 150, 165 162, 170 200 Z"
            : "M36 200 C40 164, 68 152, 100 152 C132 152, 160 164, 164 200 Z"
        }
        fill={`url(#pwBlazer_${uid})`}
        stroke="#f6dba7"
        strokeWidth="1.5"
      />
      <path d="M82 152 L100 185 L118 152 Z" fill="#fff4e4" />
      {isMale && <path d="M96 158 L104 158 L102 184 L98 184 Z" fill="#8f3b54" />}

      <rect x={isMale ? "87" : "89"} y="129" width={isMale ? "26" : "22"} height="27" rx="10" fill={isMale ? "#d7a386" : "#e5b398"} />

      {isMale && (
        <>
          <ellipse cx="64" cy="96" rx="5.5" ry="9" fill="#d7a386" />
          <ellipse cx="136" cy="96" rx="5.5" ry="9" fill="#d7a386" />
        </>
      )}

      <path
        d={
          isMale
            ? "M65 84 C65 54, 135 54, 135 84 C135 117, 122 139, 100 139 C78 139, 65 117, 65 84 Z"
            : "M66 86 C66 56, 134 56, 134 86 C134 118, 120 138, 100 138 C80 138, 66 118, 66 86 Z"
        }
        fill={`url(#pwSkin_${uid})`}
      />

      <ellipse cx="78" cy="106" rx="6.5" ry="3.5" fill="rgba(216, 108, 128, 0.22)" />
      <ellipse cx="122" cy="106" rx="6.5" ry="3.5" fill="rgba(216, 108, 128, 0.22)" />

      {isMale ? (
        <path
          d="M63 85 C61 48, 139 46, 137 85 C134 67, 118 61, 102 62 C85 63, 70 68, 63 85 Z"
          fill={`url(#pwHair_${uid})`}
        />
      ) : (
        <path
          d="M63 86 C64 52, 136 50, 137 86 C130 68, 112 63, 96 67 C82 70, 70 76, 63 86 Z"
          fill={`url(#pwHair_${uid})`}
        />
      )}

      <path
        d={isThinking ? "M75 80 Q84 75 92 79" : "M75 81 Q84 77 92 81"}
        fill="none"
        stroke="#241219"
        strokeWidth={isMale ? "3" : "2.4"}
        strokeLinecap="round"
      />
      <path
        d={isThinking ? "M108 79 Q116 75 125 80" : "M108 81 Q116 77 125 81"}
        fill="none"
        stroke="#241219"
        strokeWidth={isMale ? "3" : "2.4"}
        strokeLinecap="round"
      />

      {blink ? (
        <>
          <path d="M77 92 Q84 96 91 92" fill="none" stroke="#241219" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M109 92 Q116 96 123 92" fill="none" stroke="#241219" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="84" cy="92" r="4.4" fill="#231218" />
          <circle cx="85.5" cy="90.5" r="1.4" fill="#ffffff" />
          <circle cx="116" cy="92" r="4.4" fill="#231218" />
          <circle cx="117.5" cy="90.5" r="1.4" fill="#ffffff" />
        </>
      )}

      <rect x="72" y="84" width="24" height="16" rx="6" fill="rgba(255,255,255,0.08)" stroke="#f6dba7" strokeWidth="2" />
      <rect x="104" y="84" width="24" height="16" rx="6" fill="rgba(255,255,255,0.08)" stroke="#f6dba7" strokeWidth="2" />
      <line x1="96" y1="91" x2="104" y2="91" stroke="#f6dba7" strokeWidth="2" />

      <path d="M100 94 L98 105 L102 106" fill="none" stroke="#b98368" strokeWidth="2" strokeLinecap="round" />

      {isMale && (
        <path
          d="M74 114 Q100 135 126 114"
          fill="none"
          stroke="rgba(52, 28, 36, 0.16)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      )}

      {mouthOpen > 0 ? (
        <ellipse
          cx="100"
          cy="118"
          rx={7 + mouthOpen * 0.25}
          ry={2.2 + mouthOpen * 0.45}
          fill="#78283e"
          stroke="#b8566e"
          strokeWidth="1.4"
        />
      ) : (
        <path d="M90 117 Q100 124 110 117" fill="none" stroke="#9e4258" strokeWidth="2.5" strokeLinecap="round" />
      )}
    </svg>
  );
}

function LiveAvatarMentorVisual({
  gender = "female",
  isSpeaking,
  isListening,
  isThinking,
}) {
  const [blink, setBlink] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(0);

  useEffect(() => {
    const blinkLoop = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3600);
    return () => clearInterval(blinkLoop);
  }, []);

  useEffect(() => {
    if (!isSpeaking) {
      setMouthOpen(0);
      return;
    }
    const talkInterval = setInterval(() => {
      const levels = [2, 6, 10, 4, 9, 1, 7];
      setMouthOpen(levels[Math.floor(Math.random() * levels.length)]);
    }, 115);
    return () => clearInterval(talkInterval);
  }, [isSpeaking]);

  return (
    <div
      style={{
        position: "relative",
        width: "164px",
        height: "164px",
        margin: "0 auto 10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "0px",
          borderRadius: "50%",
          border: isSpeaking
            ? "2px solid rgba(246, 219, 167, 0.78)"
            : isListening
            ? "2px solid rgba(255, 168, 188, 0.8)"
            : "1.5px solid rgba(248, 227, 186, 0.24)",
          transform: isSpeaking ? "scale(1.07)" : isListening ? "scale(1.05)" : "scale(1)",
          boxShadow: isSpeaking
            ? "0 0 28px rgba(246, 219, 167, 0.45)"
            : isListening
            ? "0 0 24px rgba(255, 168, 188, 0.4)"
            : "none",
          transition: "all 0.25s ease",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: "9px",
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%, #f8e3ba 0%, #c89458 100%)",
          padding: "3.5px",
          boxShadow: "0 12px 26px rgba(0, 0, 0, 0.28)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            background: "radial-gradient(circle at 50% 25%, #5b2235 0%, #31101b 100%)",
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <AvatarCharacterSvg gender={gender} blink={blink} mouthOpen={mouthOpen} isThinking={isThinking} isSpeaking={isSpeaking} />
        </div>
      </div>
    </div>
  );
}

function ToolWorkspaceModal({ tool, categoryId, onClose, onRunAiPrompt, onAwardXp }) {
  const [formValues, setFormValues] = useState({});
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setFormValues({});
    setQuizIndex(0);
    setSelectedAnswers({});
    setQuizSubmitted(false);
  }, [tool?.id]);

  if (!tool) return null;

  const isQuiz = Boolean(tool.isQuiz);
  const questions = tool.questions || [];
  const currentQ = questions[quizIndex];

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answerIndex) correct += 1;
    });
    return correct;
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(38, 12, 22, 0.58)",
        backdropFilter: "blur(6px)",
        zIndex: 9998,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "550px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#ffffff",
          borderRadius: "24px",
          border: "1.5px solid rgba(120, 54, 75, 0.25)",
          boxShadow: "0 26px 64px rgba(43, 14, 24, 0.34)",
          padding: "24px 26px",
          textAlign: "left",
          position: "relative",
          color: "#2b2124",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tool"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            border: "1px solid #e6d7db",
            background: "#fcf8f9",
            color: "#78364b",
            fontSize: "1.1rem",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          ×
        </button>

        <span
          style={{
            display: "inline-block",
            background: "#f6eaed",
            color: "#78364b",
            fontSize: "0.72rem",
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: "999px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "8px",
          }}
        >
          {tool.badge}
        </span>

        <h3 style={{ margin: "0 0 6px", fontSize: "1.3rem", color: "#4b1d2c" }}>{tool.title}</h3>
        <p style={{ margin: "0 0 16px", fontSize: "0.86rem", color: "#66585c" }}>{tool.subtitle}</p>

        {isQuiz ? (
          quizSubmitted ? (
            <div>
              {(() => {
                const score = calculateScore();
                const pct = Math.round((score / questions.length) * 100);
                const iqBand =
                  score >= 4
                    ? "125+ (High Analytical & Logical Aptitude)"
                    : score >= 3
                    ? "112–124 (Strong Problem Solver)"
                    : "100–111 (Developing Core Reasoning)";
                return (
                  <>
                    <div
                      style={{
                        background: "linear-gradient(135deg, #4b1d2c, #78364b)",
                        color: "#fff8f0",
                        borderRadius: "18px",
                        padding: "16px 18px",
                        marginBottom: "14px",
                      }}
                    >
                      <div style={{ fontSize: "0.75rem", opacity: 0.85, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Assessment Complete • +30 XP Earned
                      </div>
                      <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "#f6dba7", margin: "4px 0" }}>
                        {score} / {questions.length} ({pct}%)
                      </div>
                      <div style={{ fontSize: "0.86rem" }}>
                        Estimated Aptitude Band: <strong>{iqBand}</strong>
                      </div>
                    </div>

                    <div style={{ maxHeight: "190px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px", marginBottom: "14px" }}>
                      {questions.map((q, idx) => {
                        const isRight = selectedAnswers[idx] === q.answerIndex;
                        return (
                          <div
                            key={q.id}
                            style={{
                              padding: "10px 12px",
                              borderRadius: "12px",
                              background: isRight ? "#eef8f1" : "#fdf1f3",
                              border: `1px solid ${isRight ? "#bfe3ca" : "#f2c6ce"}`,
                              fontSize: "0.82rem",
                            }}
                          >
                            <strong>
                              Q{idx + 1} ({q.skill}):
                            </strong>{" "}
                            {isRight ? "Correct ✓" : `Correct answer: ${q.options[q.answerIndex]}`}
                            <div style={{ color: "#5c4d52", marginTop: "2px" }}>{q.explanation}</div>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuizIndex(0);
                          setSelectedAnswers({});
                          setQuizSubmitted(false);
                        }}
                        style={{
                          padding: "9px 16px",
                          borderRadius: "12px",
                          border: "1px solid #d7c3c8",
                          background: "#fff",
                          color: "#78364b",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Retake Test
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onRunAiPrompt(
                            categoryId,
                            `I just scored ${score}/${questions.length} (${pct}%) on the Pathwise Aptitude & IQ Test (${iqBand}). Recommend ideal career domains and a study plan tailored to my reasoning score.`
                          );
                          onClose();
                        }}
                        style={{
                          padding: "9px 18px",
                          borderRadius: "12px",
                          border: "none",
                          background: "#78364b",
                          color: "#fff",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Discuss Score with AI Mentor →
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", fontWeight: 700, color: "#78364b", marginBottom: "8px" }}>
                <span>
                  Question {quizIndex + 1} of {questions.length}
                </span>
                <span>{currentQ.skill}</span>
              </div>
              <div style={{ width: "100%", height: "6px", background: "#f2e5e8", borderRadius: "999px", overflow: "hidden", marginBottom: "14px" }}>
                <div style={{ width: `${((quizIndex + 1) / questions.length) * 100}%`, height: "100%", background: "#78364b", transition: "width 0.25s ease" }} />
              </div>

              <p style={{ fontSize: "0.98rem", fontWeight: 600, color: "#2b2124", marginBottom: "12px", lineHeight: 1.45 }}>
                {currentQ.question}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "18px" }}>
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedAnswers[quizIndex] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedAnswers((prev) => ({ ...prev, [quizIndex]: idx }))}
                      style={{
                        textAlign: "left",
                        padding: "10px 14px",
                        borderRadius: "12px",
                        border: chosen ? "2px solid #78364b" : "1px solid #e3d3d7",
                        background: chosen ? "#fdf4f6" : "#ffffff",
                        color: "#2b2124",
                        fontWeight: chosen ? 600 : 500,
                        fontSize: "0.88rem",
                        cursor: "pointer",
                      }}
                    >
                      <strong style={{ color: "#78364b", marginRight: "8px" }}>{String.fromCharCode(65 + idx)}.</strong>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button
                  type="button"
                  disabled={quizIndex === 0}
                  onClick={() => setQuizIndex((i) => Math.max(0, i - 1))}
                  style={{
                    padding: "9px 16px",
                    borderRadius: "12px",
                    border: "1px solid #e3d3d7",
                    background: "#fff",
                    color: quizIndex === 0 ? "#b8a8ac" : "#78364b",
                    fontWeight: 600,
                    cursor: quizIndex === 0 ? "not-allowed" : "pointer",
                  }}
                >
                  ← Previous
                </button>

                {quizIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    disabled={selectedAnswers[quizIndex] === undefined}
                    onClick={() => setQuizIndex((i) => i + 1)}
                    style={{
                      padding: "9px 18px",
                      borderRadius: "12px",
                      border: "none",
                      background: selectedAnswers[quizIndex] === undefined ? "rgba(120, 54, 75, 0.4)" : "#78364b",
                      color: "#fff",
                      fontWeight: 600,
                      cursor: selectedAnswers[quizIndex] === undefined ? "not-allowed" : "pointer",
                    }}
                  >
                    Next Question →
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={selectedAnswers[quizIndex] === undefined}
                    onClick={() => {
                      setQuizSubmitted(true);
                      onAwardXp?.(30);
                    }}
                    style={{
                      padding: "9px 20px",
                      borderRadius: "12px",
                      border: "none",
                      background: selectedAnswers[quizIndex] === undefined ? "rgba(120, 54, 75, 0.4)" : "#78364b",
                      color: "#fff",
                      fontWeight: 600,
                      cursor: selectedAnswers[quizIndex] === undefined ? "not-allowed" : "pointer",
                    }}
                  >
                    Submit &amp; View Score ✨
                  </button>
                )}
              </div>
            </div>
          )
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const prompt = tool.buildPrompt(formValues);
              onAwardXp?.(20);
              onRunAiPrompt(categoryId, prompt);
              onClose();
            }}
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {tool.fields.map((f) => (
              <div key={f.key}>
                <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "5px" }}>
                  {f.label}
                </label>
                {f.type === "select" ? (
                  <select
                    value={formValues[f.key] || f.options[0]}
                    onChange={(e) => setFormValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "12px",
                      border: "1px solid #dccad0",
                      background: "#fcf9fa",
                      fontSize: "0.9rem",
                      color: "#2b2124",
                    }}
                  >
                    {f.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    required
                    value={formValues[f.key] || ""}
                    onChange={(e) => setFormValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
                    placeholder={f.placeholder}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "12px",
                      border: "1px solid #dccad0",
                      background: "#fcf9fa",
                      fontSize: "0.9rem",
                      color: "#2b2124",
                    }}
                  />
                )}
              </div>
            ))}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: "10px 16px",
                  borderRadius: "12px",
                  border: "1px solid #dccad0",
                  background: "#fff",
                  color: "#66585c",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  padding: "10px 20px",
                  borderRadius: "12px",
                  border: "none",
                  background: "#78364b",
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {tool.buttonText} with AI ✨
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   4. MAIN PATHWISE APPLICATION (FIT-TO-SCREEN + STRUCTURED VARIETY + ONBOARDING)
   ============================================================================ */
export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem("pathwise_token") || "";
    } catch {
      return "";
    }
  });
  const [isDemoMode, setIsDemoMode] = useState(false);

  const [showOnboarding, setShowOnboarding] = useState(false);
  const [userNeeds, setUserNeeds] = useState(() => {
    try {
      const saved = localStorage.getItem("pathwise_user_needs");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authTab, setAuthTab] = useState("login");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [stats, setStats] = useState({ total_sessions: 0, total_messages: 0, xp: 0, level: "Explorer", streak: 1 });
  const [history, setHistory] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);

  const [category, setCategory] = useState("career");
  const [chatMode, setChatMode] = useState("text");
  const [avatarGender, setAvatarGender] = useState("female");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState("");

  const [activeTool, setActiveTool] = useState(null);

  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");

  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const [availableVoices, setAvailableVoices] = useState([]);

  const recognitionRef = useRef(null);
  const chatMessagesContainerRef = useRef(null);
  const workspaceCardRef = useRef(null);
  const activeToolCategoryRef = useRef("career");
  const sendMessageRef = useRef(null);
  const hasRestoredSessionRef = useRef(false);

  const activeCategory = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];
  const mentorName = avatarGender === "male" ? "Ethan" : "Ava";

  const scrollChatToBottom = (smooth = true) => {
    const el = chatMessagesContainerRef.current;
    if (el) {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: smooth ? "smooth" : "auto",
      });
    }
  };

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      if (voices.length > 0) setAvailableVoices(voices);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setNavMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("pathwise_theme");
      if (savedTheme === "dark") setTheme("dark");
    } catch {}
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("pathwise_theme", next);
      } catch {}
      return next;
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollChatToBottom(true);
    }, 60);
    return () => clearTimeout(timer);
  }, [messages.length, sending, chatMode]);

  useEffect(() => {
    if (token && !user && !isDemoMode) {
      loadUserData(token);
    }
  }, [token]);

  useEffect(() => {
    if (!user || isDemoMode) {
      hasRestoredSessionRef.current = false;
      return;
    }

    const storageKey = `pathwise_last_session_${user.email || "user"}`;
    const activeInHistory = activeSessionId && history.find((s) => s.id === activeSessionId);

    if (activeInHistory && messages.length > 0) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(activeInHistory));
      } catch {}
      return;
    }

    if (!hasRestoredSessionRef.current && history.length > 0) {
      hasRestoredSessionRef.current = true;
      let targetSession = null;
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          targetSession = history.find((s) => s.id === parsed.id) || parsed;
        }
      } catch {}
      if (!targetSession) targetSession = history[0];
      if (targetSession) {
        setActiveSessionId(targetSession.id);
        setCategory(targetSession.category || "career");
        setMessages(targetSession.messages || []);
      }
    }
  }, [user, isDemoMode, history, activeSessionId, messages.length]);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }
    setIsListening(false);
  };

  const handleModeSwitch = (nextMode) => {
    stopSpeech();
    stopListening();
    setVoiceStatus("");
    setChatMode(nextMode);
  };

  const handleGenderSwitch = (nextGender) => {
    stopSpeech();
    setAvatarGender(nextGender);
    setVoiceStatus(`Switched avatar to ${nextGender === "male" ? "Ethan" : "Ava"}`);
  };

  const speakAvatarReply = (rawText) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const cleanText = rawText
      .replace(/\*\*/g, "")
      .replace(/[#*_`>-]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 750);

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voices = availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();
    const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    const pool = enVoices.length > 0 ? enVoices : voices;

    let selectedVoice = null;
    if (avatarGender === "male") {
      selectedVoice =
        pool.find((v) => /david|mark|alex|daniel|guy|ryan|matthew|james|male/i.test(v.name)) ||
        pool.find((v) => !/zira|samantha|victoria|aria|jenny|female|woman/i.test(v.name)) ||
        pool[0];
      utterance.pitch = 0.94;
      utterance.rate = 0.99;
    } else {
      selectedVoice =
        pool.find((v) => /zira|samantha|victoria|aria|jenny|female|woman|google uk english female/i.test(v.name)) ||
        pool[0];
      utterance.pitch = 1.08;
      utterance.rate = 1.01;
    }

    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceStatus("Voice microphone requires Chrome or Edge browser.");
      return;
    }

    stopSpeech();

    if (isListening) {
      stopListening();
      setVoiceStatus("Mic paused.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      let finalTranscript = "";

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceStatus(`${mentorName} is listening... speak clearly`);
      };

      recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + " ";
          } else {
            interim += transcript;
          }
        }
        setInput((finalTranscript + interim).trim());
      };

      recognition.onerror = (e) => {
        setIsListening(false);
        setVoiceStatus(e.error === "not-allowed" ? "Microphone permission blocked." : "Could not hear clearly. Try again.");
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
        const spokenText = finalTranscript.trim();
        if (spokenText) {
          setVoiceStatus(`Sending to ${mentorName}...`);
          sendMessageRef.current?.(spokenText, true);
        } else {
          setVoiceStatus("");
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceStatus("Unable to start microphone.");
    }
  };

  const loadUserData = async (authToken) => {
    try {
      const headers = { Authorization: `Bearer ${authToken}` };
      const [meRes, histRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/api/auth/me`, { headers }),
        fetch(`${API_URL}/api/sessions`, { headers }),
        fetch(`${API_URL}/api/stats`, { headers }),
      ]);
      if (!meRes.ok) throw new Error("Session expired");
      const me = await meRes.json();
      setUser(me);
      setIsDemoMode(false);
      if (histRes.ok) setHistory(await histRes.json());
      if (statsRes.ok) {
        const s = await statsRes.json();
        setStats((prev) => ({
          ...prev,
          total_sessions: s.total_sessions ?? prev.total_sessions,
          total_messages: s.total_messages ?? prev.total_messages,
        }));
      }
    } catch {
      localStorage.removeItem("pathwise_token");
      setToken("");
      setUser(null);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const endpoint = authTab === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const payload =
        authTab === "signup"
          ? { name: authName, email: authEmail, password: authPassword }
          : { email: authEmail, password: authPassword };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Authentication failed");

      localStorage.setItem("pathwise_token", data.access_token);
      setToken(data.access_token);
      setUser(data.user);
      setIsDemoMode(false);
      await loadUserData(data.access_token);

      if (authTab === "signup") {
        setShowOnboarding(true);
      } else {
        setActivePage("workspace");
        setTimeout(() => go("workspace"), 120);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleOnboardingComplete = (needsData) => {
    setUserNeeds(needsData);
    setShowOnboarding(false);

    let targetCat = "career";
    if (needsData.primaryGoal?.includes("Business")) targetCat = "business";
    else if (needsData.primaryGoal?.includes("Self-Development")) targetCat = "self_dev";

    if (!user) {
      setIsDemoMode(true);
      setUser({ name: "Personalized Explorer", email: "explorer@pathwise.ai" });
      setActiveSessionId("demo_onboard_1");
    }

    setCategory(targetCat);
    setActivePage("workspace");

    const welcomeSummary = `Welcome! Based on your profile (**${needsData.primaryGoal}** • **${needsData.currentStage}**), I have tailored your workspace to solve: *"${needsData.biggestChallenge}"*. How would you like to begin today?`;
    setMessages([{ role: "assistant", text: welcomeSummary }]);
    setTimeout(() => go("workspace"), 120);
  };

  const enterDemoMode = (selectedCat = "career") => {
    setIsDemoMode(true);
    setUser({ name: "Guest Explorer", email: "demo@pathwise.ai" });
    setCategory(selectedCat);
    setActivePage("workspace");
    setActiveSessionId("demo_session_1");
    setStats({ total_sessions: 1, total_messages: 2, xp: 40, level: "Explorer", streak: 1 });
    setMessages([
      {
        role: "assistant",
        text: "Welcome to your live Pathwise Demo Workspace! Ask me anything about career roadmaps, startup ideas, or study habits—or launch any of the 11 interactive tools.",
      },
    ]);
    setTimeout(() => go("workspace"), 120);
  };

  const logout = () => {
    stopSpeech();
    stopListening();
    localStorage.removeItem("pathwise_token");
    setToken("");
    setUser(null);
    setIsDemoMode(false);
    setMessages([]);
    setHistory([]);
    setActiveSessionId(null);
    setActivePage("home");
  };

  const startNewChat = (newCat = category) => {
    stopSpeech();
    stopListening();
    setCategory(newCat);
    setActiveSessionId(null);
    setMessages([]);
    setChatError("");
  };

  const openChatWithCategory = (catId, mode = "text", preferredGender = null) => {
    stopSpeech();
    stopListening();
    setCategory(catId);
    setChatMode(mode);
    if (preferredGender) setAvatarGender(preferredGender);
    setActivePage("workspace");
    if (category !== catId) {
      setActiveSessionId(null);
      setMessages([]);
    }
    setTimeout(() => {
      workspaceCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const openTool = (catId, toolObj) => {
    activeToolCategoryRef.current = catId;
    setActiveTool(toolObj);
  };

  const jumpToTool = (catId, toolObj) => {
    if (!user) {
      enterDemoMode(catId);
    }
    setActivePage("workspace");
    setTimeout(() => {
      openTool(catId, toolObj);
    }, 120);
  };

  const awardXp = (points) => {
    setStats((prev) => {
      const nextXp = (prev.xp || 0) + points;
      return { ...prev, xp: nextXp, level: getLevelFromXp(nextXp) };
    });
  };

  const sendMessage = async (overrideText, fromVoice = false, overrideCategory = null) => {
    const trimmed = (typeof overrideText === "string" ? overrideText : input).trim();
    if (!trimmed || sending) return;

    const targetCategory = overrideCategory || category;
    if (overrideCategory && overrideCategory !== category) {
      setCategory(overrideCategory);
    }

    const shouldSpeak = fromVoice || chatMode === "avatar";
    setInput("");
    setChatError("");
    stopSpeech();
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setSending(true);
    setTimeout(() => scrollChatToBottom(true), 30);

    if (isDemoMode) {
      setTimeout(() => {
        const contextTag = userNeeds ? ` (tailored for **${userNeeds.currentStage}**)` : "";
        const replyText =
          targetCategory === "business"
            ? `Here is a focused startup action plan${contextTag} for **"${trimmed}"**:
• **Step 1 (48-Hour Validation):** Interview 5 target customers before writing code or buying inventory.
• **Step 2 (Core Offer):** Package a single high-value starter offer with clear pricing.
• **Step 3 (Traction Channel):** Pick 1 repeatable acquisition channel and track weekly conversions.`
            : targetCategory === "self_dev"
            ? `Let's break **"${trimmed}"** into calm, manageable steps${contextTag}:
• **2-Minute Rule:** Shrink today's starting action to just 2 minutes so friction disappears.
• **Single-Task Block:** Set a 25-minute distraction-free timer on your #1 priority.
• **Evening Review:** Write down 1 small win before sleeping to reinforce momentum.`
            : `Great question on **"${trimmed}"**${contextTag}! Here is your structured Pathwise roadmap:
• **Foundation (Weeks 1–2):** Master core concepts and build 1 small hands-on mini-project.
• **Skill Proof (Weeks 3–4):** Document your work clearly on GitHub/LinkedIn and take the Aptitude & IQ Test.
• **Next Milestone:** Would you like me to break this down into a day-by-day study schedule?`;

        setMessages((prev) => [...prev, { role: "assistant", text: replyText }]);
        awardXp(15);
        setSending(false);
        if (shouldSpeak) {
          setVoiceStatus(`${mentorName} is speaking...`);
          speakAvatarReply(replyText);
        }
      }, 650);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: trimmed,
          category: targetCategory,
          session_id: activeSessionId,
          user_context: userNeeds || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Could not get AI response");

      setActiveSessionId(data.session_id);
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
      awardXp(15);
      if (shouldSpeak) {
        setVoiceStatus(`${mentorName} is speaking...`);
        speakAvatarReply(data.reply);
      } else {
        setVoiceStatus("");
      }

      const [histRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/api/sessions`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${API_URL}/api/stats`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (histRes.ok) setHistory(await histRes.json());
      if (statsRes.ok) {
        const s = await statsRes.json();
        setStats((prev) => ({
          ...prev,
          total_sessions: s.total_sessions ?? prev.total_sessions,
          total_messages: s.total_messages ?? prev.total_messages,
        }));
      }
    } catch (err) {
      setChatError(err.message);
      setVoiceStatus("");
    } finally {
      setSending(false);
    }
  };

  sendMessageRef.current = sendMessage;

  const loadPastSession = (sess) => {
    stopSpeech();
    stopListening();
    setActiveSessionId(sess.id);
    setCategory(sess.category);
    setMessages(sess.messages || []);
    setChatError("");
    setActivePage("workspace");
    try {
      if (user?.email && !isDemoMode) {
        localStorage.setItem(`pathwise_last_session_${user.email}`, JSON.stringify(sess));
      }
    } catch {}
  };

  const deleteSession = async (e, sessId) => {
    e.stopPropagation();
    try {
      const res = await fetch(`${API_URL}/api/sessions/${sessId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setHistory((prev) => prev.filter((item) => item.id !== sessId));
        if (activeSessionId === sessId) {
          setActiveSessionId(null);
          setMessages([]);
        }
        try {
          if (user?.email) {
            const storageKey = `pathwise_last_session_${user.email}`;
            const saved = localStorage.getItem(storageKey);
            if (saved && JSON.parse(saved).id === sessId) {
              localStorage.removeItem(storageKey);
            }
          }
        } catch {}
      }
    } catch {}
  };

  const openPage = (pageId) => {
    setActivePage(pageId);
    setNavMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
        }
        html, body, #root {
          max-width: 100vw;
          overflow-x: hidden;
        }
        .pw-fit-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          width: 100%;
          overflow-x: hidden;
        }
        .pw-fit-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          width: 100%;
        }
        .pw-clean-scroll::-webkit-scrollbar {
          display: none;
        }
        .pw-clean-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .pw-card-hover {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .pw-card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 38px rgba(75, 29, 44, 0.14);
          border-color: #d8a657 !important;
        }
        .pw-pillar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 18px 22px;
          border-radius: 18px;
          background: #ffffff;
          border: 1.5px solid rgba(120, 54, 75, 0.18);
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .pw-pillar-row:hover {
          transform: translateX(6px);
          border-color: #d8a657;
          box-shadow: 0 12px 28px rgba(75, 29, 44, 0.1);
        }
        .pw-workspace-grid {
          display: grid;
          grid-template-columns: 250px minmax(0, 1fr);
          gap: 18px;
          align-items: stretch;
        }
        @media (max-width: 860px) {
          .pw-workspace-grid {
            grid-template-columns: 1fr;
          }
          .pw-pillar-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
        .pw-theme-dark {
          background-color: #180c11 !important;
          color: #f4ebe8 !important;
        }
        .pw-theme-dark .card,
        .pw-theme-dark .surface-card,
        .pw-theme-dark .panel-card,
        .pw-theme-dark .pw-pillar-row {
          background-color: #24131a !important;
          color: #f4ebe8 !important;
          border-color: rgba(246, 219, 167, 0.22) !important;
        }
        .pw-theme-dark .muted,
        .pw-theme-dark .subtle {
          color: #cbb5bc !important;
        }
        .pw-theme-dark h1,
        .pw-theme-dark h2,
        .pw-theme-dark h3,
        .pw-theme-dark h4 {
          color: #f8e3ba !important;
        }
      `}</style>

      <div className={`app-shell pw-fit-shell ${theme === "dark" ? "pw-theme-dark" : ""}`}>
        {/* TOP NAVIGATION BAR */}
        <header className="topbar" style={{ position: "sticky", top: 0, zIndex: 100 }}>
          <div className="container nav-inner" style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px 20px" }}>
            <a
              href="#top"
              className="brand"
              onClick={(e) => {
                e.preventDefault();
                openPage("home");
              }}
            >
              <span className="brand-mark">P</span>
              <span className="brand-name">Pathwise</span>
            </a>

            <nav className="nav-links" aria-label="Main navigation">
              {[
                { id: "home", label: "Home" },
                { id: "workspace", label: "AI Workspace" },
                { id: "tools", label: "11 Tools" },
                { id: "mentors", label: "Ava & Ethan" },
                { id: "guide", label: "FAQ & Stories" },
              ].map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => openPage(nav.id)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: activePage === nav.id ? 700 : 500,
                    color: activePage === nav.id ? "#78364b" : "inherit",
                    borderBottom: activePage === nav.id ? "2px solid #78364b" : "2px solid transparent",
                    padding: "4px 2px",
                  }}
                >
                  {nav.label}
                </button>
              ))}
            </nav>

            <div className="nav-actions" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                title="Quick Command Search (Ctrl + K)"
                style={{
                  background: theme === "dark" ? "#2f1922" : "#f7eef0",
                  border: "1px solid rgba(120, 54, 75, 0.24)",
                  color: theme === "dark" ? "#f6dba7" : "#78364b",
                  borderRadius: "10px",
                  padding: "6px 10px",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                ⌘K
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                title="Switch Color Theme"
                style={{
                  background: theme === "dark" ? "#2f1922" : "#f7eef0",
                  border: "1px solid rgba(120, 54, 75, 0.24)",
                  color: theme === "dark" ? "#f6dba7" : "#78364b",
                  borderRadius: "10px",
                  padding: "6px 10px",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>

              {user ? (
                <button type="button" onClick={() => openPage("workspace")} className="btn btn-primary btn-sm">
                  Workspace ({stats.xp} XP)
                </button>
              ) : (
                <button type="button" onClick={() => enterDemoMode("career")} className="btn btn-primary btn-sm">
                  Try Live Demo
                </button>
              )}

              <button
                type="button"
                onClick={() => setNavMenuOpen(true)}
                aria-label="Open side menu"
                style={{
                  background: "#4b1d2c",
                  color: "#f6dba7",
                  border: "1px solid #d8a657",
                  borderRadius: "10px",
                  padding: "6px 11px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                ☰
              </button>
            </div>
          </div>
        </header>

        {/* SLIDE-OUT SIDE NAVIGATION DRAWER */}
        {navMenuOpen && (
          <div
            onClick={() => setNavMenuOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(32, 10, 18, 0.55)",
              backdropFilter: "blur(4px)",
              zIndex: 9990,
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <aside
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "300px",
                maxWidth: "85vw",
                height: "100%",
                background: "#fcf8f6",
                borderLeft: "2px solid #d8a657",
                padding: "24px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#2b2124",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
                  <strong style={{ fontSize: "1.1rem", color: "#4b1d2c" }}>Pathwise Navigation</strong>
                  <button
                    type="button"
                    onClick={() => setNavMenuOpen(false)}
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      border: "1px solid #dccad0",
                      background: "#fff",
                      color: "#78364b",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    ×
                  </button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {[
                    { id: "home", label: "Home Overview" },
                    { id: "workspace", label: "AI Counseling Workspace" },
                    { id: "tools", label: "11 Interactive Tools & IQ Test" },
                    { id: "mentors", label: "Live Voice Avatars (Ava & Ethan)" },
                    { id: "guide", label: "Success Stories & FAQs" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openPage(item.id)}
                      style={{
                        textAlign: "left",
                        padding: "12px 14px",
                        borderRadius: "12px",
                        border: activePage === item.id ? "1.5px solid #78364b" : "1px solid transparent",
                        background: activePage === item.id ? "#f6eaed" : "#ffffff",
                        color: "#4b1d2c",
                        fontWeight: activePage === item.id ? 700 : 600,
                        cursor: "pointer",
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {userNeeds && (
                  <div
                    style={{
                      marginTop: "18px",
                      padding: "12px 14px",
                      borderRadius: "14px",
                      background: "#fdf4e7",
                      border: "1px solid #d8a657",
                      fontSize: "0.8rem",
                    }}
                  >
                    <div style={{ fontWeight: 700, color: "#4b1d2c", marginBottom: "4px" }}>Your Onboarding Profile</div>
                    <div style={{ color: "#5c4d52" }}>Goal: {userNeeds.primaryGoal}</div>
                    <div style={{ color: "#5c4d52" }}>Stage: {userNeeds.currentStage}</div>
                    <button
                      type="button"
                      onClick={() => {
                        setNavMenuOpen(false);
                        setShowOnboarding(true);
                      }}
                      style={{
                        marginTop: "8px",
                        background: "none",
                        border: "none",
                        padding: 0,
                        color: "#78364b",
                        fontWeight: 700,
                        textDecoration: "underline",
                        cursor: "pointer",
                        fontSize: "0.78rem",
                      }}
                    >
                      Update Preferences
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setNavMenuOpen(false);
                    setShowOnboarding(true);
                  }}
                  className="btn btn-outline"
                  style={{ width: "100%" }}
                >
                  Personalize in 3 Questions
                </button>
                {user ? (
                  <button type="button" onClick={logout} className="btn btn-primary" style={{ width: "100%" }}>
                    Log Out ({user.name})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setNavMenuOpen(false);
                      enterDemoMode("career");
                    }}
                    className="btn btn-primary"
                    style={{ width: "100%" }}
                  >
                    Launch Demo Workspace
                  </button>
                )}
              </div>
            </aside>
          </div>
        )}

        <main id="top" className="pw-fit-main">
          {/* PAGE 1: HOME OVERVIEW (FIT-TO-SCREEN + STRUCTURED VARIETY) */}
          {activePage === "home" && (
            <>
              <section className="hero" style={{ padding: "28px 0 22px" }}>
                <div className="container hero-grid" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px", alignItems: "center", gap: "28px" }}>
                  <div>
                    <span className="eyebrow">AI Career, Startup &amp; Mindset Counseling</span>
                    <h1 className="hero-title" style={{ fontSize: "clamp(1.9rem, 3.2vw, 2.75rem)", lineHeight: 1.15, margin: "10px 0 12px" }}>
                      Turn big decisions into a calm, step-by-step roadmap.
                    </h1>
                    <p className="hero-subtitle" style={{ fontSize: "0.98rem", marginBottom: "18px" }}>
                      1-on-1 guidance with AI mentors <strong>Ava</strong> &amp; <strong>Ethan</strong>, an interactive Aptitude &amp; IQ Assessment, and 11 structured planning tools for students and early-stage founders.
                    </p>

                    <div className="hero-cta" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      <button type="button" onClick={() => openPage("workspace")} className="btn btn-primary">
                        Open AI Workspace →
                      </button>
                      <button type="button" onClick={() => openPage("tools")} className="btn btn-outline">
                        Explore 11 Tools &amp; IQ Test
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowOnboarding(true)}
                        style={{
                          background: "#fdf4e7",
                          border: "1.5px solid #d8a657",
                          color: "#4b1d2c",
                          borderRadius: "14px",
                          padding: "10px 16px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        Personalize My Path ✨
                      </button>
                    </div>
                  </div>

                  {/* VISUAL 3-STEP FLOW DIAGRAM */}
                  <div
                    className="card"
                    style={{
                      background: "linear-gradient(155deg, #4b1d2c 0%, #2c0f19 100%)",
                      color: "#fff8f0",
                      border: "1.5px solid #d8a657",
                      borderRadius: "22px",
                      padding: "22px",
                    }}
                  >
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#f6dba7", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "6px" }}>
                      How Pathwise Works
                    </div>
                    <h3 style={{ margin: "0 0 14px", fontSize: "1.15rem", color: "#ffffff" }}>
                      From Confusion to Action in 3 Steps
                    </h3>

                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {[
                        { num: "01", title: "Choose Your Counseling Pillar", desc: "Student Career, Business Startup, or Self-Development." },
                        { num: "02", title: "Diagnose with Interactive Tools", desc: "Take the Aptitude & IQ Test, Skill Gap Analyzer, or Idea Validator." },
                        { num: "03", title: "Talk Live with Ava or Ethan", desc: "Voice or text mentorship with saved roadmaps & XP milestones." },
                      ].map((step) => (
                        <div
                          key={step.num}
                          style={{
                            display: "flex",
                            gap: "12px",
                            alignItems: "flex-start",
                            padding: "10px 12px",
                            borderRadius: "12px",
                            background: "rgba(255, 255, 255, 0.06)",
                            border: "1px solid rgba(246, 219, 167, 0.22)",
                          }}
                        >
                          <span
                            style={{
                              background: "#d8a657",
                              color: "#2c0f19",
                              fontWeight: 800,
                              fontSize: "0.75rem",
                              padding: "4px 8px",
                              borderRadius: "8px",
                            }}
                          >
                            {step.num}
                          </span>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#f8e3ba" }}>{step.title}</div>
                            <div style={{ fontSize: "0.78rem", color: "#ebd8dc", marginTop: "1px" }}>{step.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* VARIED STRUCTURED HORIZONTAL TRACK STRIPS (REPLACES UNIFORM REPETITIVE CARDS) */}
              <section className="section" style={{ padding: "14px 0 32px" }}>
                <div className="container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "10px", marginBottom: "16px" }}>
                    <div>
                      <span className="eyebrow">Three Counseling Pillars</span>
                      <h2 style={{ margin: "4px 0 0", fontSize: "1.45rem" }}>Dedicated guidance for every stage of growth</h2>
                    </div>
                    <button type="button" onClick={() => openPage("mentors")} className="btn btn-outline btn-sm">
                      Meet Ava &amp; Ethan →
                    </button>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {CATEGORIES.map((cat) => (
                      <div key={cat.id} className="pw-pillar-row">
                        <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: 1 }}>
                          <span className="icon-box" style={{ flexShrink: 0 }}>
                            <Icon name={cat.icon} />
                          </span>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                              <strong style={{ fontSize: "1.05rem", color: "#4b1d2c" }}>{cat.title}</strong>
                              <span className="pill">{cat.badge}</span>
                            </div>
                            <p className="muted" style={{ margin: "4px 0 0", fontSize: "0.88rem" }}>
                              {cat.summary}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (!user) enterDemoMode(cat.id);
                            else openChatWithCategory(cat.id, "text");
                          }}
                          className="btn btn-primary btn-sm"
                          style={{ whiteSpace: "nowrap" }}
                        >
                          Start {cat.badge} →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* PAGE 2: AI COUNSELING WORKSPACE (FIT-TO-SCREEN) */}
          {activePage === "workspace" && (
            <section id="workspace" className="section" style={{ padding: "22px 0" }}>
              <div className="container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
                {!user ? (
                  <div style={{ maxWidth: "460px", margin: "0 auto" }}>
                    <div className="card" style={{ padding: "24px", border: "1.5px solid #d8a657" }}>
                      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthTab("login");
                            setAuthError("");
                          }}
                          className={`btn ${authTab === "login" ? "btn-primary" : "btn-outline"}`}
                          style={{ flex: 1 }}
                        >
                          Log In
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthTab("signup");
                            setAuthError("");
                          }}
                          className={`btn ${authTab === "signup" ? "btn-primary" : "btn-outline"}`}
                          style={{ flex: 1 }}
                        >
                          Create Account
                        </button>
                      </div>

                      <h2 style={{ margin: "0 0 6px", fontSize: "1.35rem" }}>
                        {authTab === "login" ? "Welcome back to Pathwise" : "Create your Pathwise account"}
                      </h2>
                      <p className="muted" style={{ fontSize: "0.86rem", marginBottom: "16px" }}>
                        {authTab === "signup"
                          ? "Sign up to unlock your personalized 3-question setup and save sessions."
                          : "Access your saved roadmaps, aptitude results, and AI mentors."}
                      </p>

                      {authError && (
                        <div style={{ background: "#fdf1f3", color: "#9c2b43", padding: "10px 12px", borderRadius: "10px", fontSize: "0.84rem", marginBottom: "12px" }}>
                          {authError}
                        </div>
                      )}

                      <form onSubmit={handleAuthSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        {authTab === "signup" && (
                          <input
                            type="text"
                            required
                            placeholder="Your Full Name"
                            value={authName}
                            onChange={(e) => setAuthName(e.target.value)}
                            className="input"
                          />
                        )}
                        <input
                          type="email"
                          required
                          placeholder="Email Address"
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          className="input"
                        />
                        <input
                          type="password"
                          required
                          placeholder="Password"
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          className="input"
                        />

                        <button type="submit" disabled={authLoading} className="btn btn-primary" style={{ width: "100%", marginTop: "4px" }}>
                          {authLoading ? "Please wait..." : authTab === "signup" ? "Sign Up & Personalize →" : "Log In →"}
                        </button>
                      </form>

                      <div style={{ textAlign: "center", marginTop: "14px", paddingTop: "12px", borderTop: "1px solid #eee1e4" }}>
                        <p className="muted" style={{ fontSize: "0.8rem", marginBottom: "8px" }}>
                          Want to test without creating an account first?
                        </p>
                        <button type="button" onClick={() => enterDemoMode("career")} className="btn btn-outline" style={{ width: "100%" }}>
                          Enter Instant Guest Demo Workspace
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="pw-workspace-grid">
                    {/* SIDEBAR */}
                    <aside className="card" style={{ padding: "16px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ marginBottom: "12px" }}>
                          <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "#4b1d2c" }}>{user.name}</div>
                          <div style={{ fontSize: "0.76rem", color: "#78364b", fontWeight: 600 }}>
                            {stats.level} • {stats.xp} XP
                          </div>
                        </div>

                        {userNeeds && (
                          <div style={{ background: "#fdf4e7", border: "1px solid #d8a657", borderRadius: "12px", padding: "9px 10px", fontSize: "0.75rem", marginBottom: "12px", color: "#4b1d2c" }}>
                            <strong>Focus:</strong> {userNeeds.primaryGoal}
                            <div style={{ color: "#66585c", marginTop: "2px" }}>{userNeeds.currentStage}</div>
                          </div>
                        )}

                        <button type="button" onClick={() => startNewChat(category)} className="btn btn-primary" style={{ width: "100%", marginBottom: "12px" }}>
                          + New Counseling Chat
                        </button>

                        <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "#78364b", marginBottom: "8px" }}>
                          Recent Sessions
                        </div>

                        {history.length === 0 ? (
                          <p className="muted" style={{ fontSize: "0.78rem" }}>
                            Your saved conversations will appear here.
                          </p>
                        ) : (
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxHeight: "230px", overflowY: "auto" }}>
                            {history.map((sess) => (
                              <div
                                key={sess.id}
                                onClick={() => loadPastSession(sess)}
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  padding: "8px 10px",
                                  borderRadius: "10px",
                                  background: activeSessionId === sess.id ? "#f6eaed" : "#faf6f7",
                                  border: activeSessionId === sess.id ? "1px solid #78364b" : "1px solid transparent",
                                  cursor: "pointer",
                                  fontSize: "0.78rem",
                                }}
                              >
                                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "165px" }}>
                                  {sess.title || sess.category}
                                </span>
                                {!isDemoMode && (
                                  <button
                                    type="button"
                                    onClick={(e) => deleteSession(e, sess.id)}
                                    style={{ background: "none", border: "none", color: "#9c2b43", cursor: "pointer", fontWeight: 700 }}
                                  >
                                    ×
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <button type="button" onClick={logout} className="btn btn-outline" style={{ width: "100%", marginTop: "14px", fontSize: "0.78rem" }}>
                        Sign Out
                      </button>
                    </aside>

                    {/* MAIN CHAT & LIVE AVATAR PANEL */}
                    <div ref={workspaceCardRef} className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", height: "calc(100vh - 140px)", minHeight: "480px", maxHeight: "640px" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", paddingBottom: "12px", borderBottom: "1px solid #eee1e4", marginBottom: "12px" }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                          {CATEGORIES.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => setCategory(c.id)}
                              style={{
                                padding: "6px 12px",
                                borderRadius: "999px",
                                border: category === c.id ? "1.5px solid #4b1d2c" : "1px solid #dccad0",
                                background: category === c.id ? "#4b1d2c" : "#ffffff",
                                color: category === c.id ? "#f6dba7" : "#4b1d2c",
                                fontWeight: 700,
                                fontSize: "0.78rem",
                                cursor: "pointer",
                              }}
                            >
                              {c.badge}
                            </button>
                          ))}
                        </div>

                        <div style={{ display: "flex", gap: "6px" }}>
                          <button
                            type="button"
                            onClick={() => handleModeSwitch("text")}
                            style={{
                              padding: "6px 11px",
                              borderRadius: "10px",
                              border: "1px solid #78364b",
                              background: chatMode === "text" ? "#78364b" : "#fff",
                              color: chatMode === "text" ? "#fff" : "#78364b",
                              fontWeight: 600,
                              fontSize: "0.78rem",
                              cursor: "pointer",
                            }}
                          >
                            Text Chat
                          </button>
                          <button
                            type="button"
                            onClick={() => handleModeSwitch("avatar")}
                            style={{
                              padding: "6px 11px",
                              borderRadius: "10px",
                              border: "1px solid #78364b",
                              background: chatMode === "avatar" ? "#78364b" : "#fff",
                              color: chatMode === "avatar" ? "#fff" : "#78364b",
                              fontWeight: 600,
                              fontSize: "0.78rem",
                              cursor: "pointer",
                            }}
                          >
                            Live Voice Avatar
                          </button>
                        </div>
                      </div>

                      {chatMode === "avatar" && (
                        <div
                          style={{
                            background: "linear-gradient(145deg, #4b1d2c 0%, #2a0e18 100%)",
                            borderRadius: "16px",
                            padding: "14px",
                            marginBottom: "12px",
                            color: "#fff8f0",
                            textAlign: "center",
                            border: "1px solid #d8a657",
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "8px" }}>
                            <button
                              type="button"
                              onClick={() => handleGenderSwitch("female")}
                              style={{
                                padding: "4px 13px",
                                borderRadius: "999px",
                                border: "1px solid #f6dba7",
                                background: avatarGender === "female" ? "#f6dba7" : "transparent",
                                color: avatarGender === "female" ? "#2a0e18" : "#f6dba7",
                                fontWeight: 700,
                                fontSize: "0.76rem",
                                cursor: "pointer",
                              }}
                            >
                              Ava (Female Mentor)
                            </button>
                            <button
                              type="button"
                              onClick={() => handleGenderSwitch("male")}
                              style={{
                                padding: "4px 13px",
                                borderRadius: "999px",
                                border: "1px solid #f6dba7",
                                background: avatarGender === "male" ? "#f6dba7" : "transparent",
                                color: avatarGender === "male" ? "#2a0e18" : "#f6dba7",
                                fontWeight: 700,
                                fontSize: "0.76rem",
                                cursor: "pointer",
                              }}
                            >
                              Ethan (Male Mentor)
                            </button>
                          </div>

                          <LiveAvatarMentorVisual gender={avatarGender} isSpeaking={isSpeaking} isListening={isListening} isThinking={sending} />

                          <div style={{ fontSize: "0.82rem", color: "#f6dba7", marginBottom: "8px" }}>
                            {voiceStatus || `Ready to talk 1-on-1 with ${mentorName}`}
                          </div>

                          <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                            <button
                              type="button"
                              onClick={startVoiceInput}
                              style={{
                                background: isListening ? "#d94b64" : "#f6dba7",
                                color: isListening ? "#fff" : "#2a0e18",
                                border: "none",
                                borderRadius: "999px",
                                padding: "8px 16px",
                                fontWeight: 700,
                                fontSize: "0.82rem",
                                cursor: "pointer",
                              }}
                            >
                              {isListening ? "⏹ Stop Listening" : `🎙 Speak to ${mentorName}`}
                            </button>
                            {isSpeaking && (
                              <button
                                type="button"
                                onClick={stopSpeech}
                                style={{
                                  background: "rgba(255,255,255,0.14)",
                                  color: "#fff",
                                  border: "1px solid rgba(255,255,255,0.3)",
                                  borderRadius: "999px",
                                  padding: "8px 13px",
                                  fontSize: "0.8rem",
                                  cursor: "pointer",
                                }}
                              >
                                Mute Voice
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      <SmartScrollArea scrollRef={chatMessagesContainerRef} style={{ paddingRight: "6px" }}>
                        {messages.length === 0 ? (
                          <div style={{ padding: "20px 12px", textAlign: "center" }}>
                            <h4 style={{ margin: "0 0 6px", color: "#4b1d2c" }}>{activeCategory.title}</h4>
                            <p className="muted" style={{ fontSize: "0.86rem", marginBottom: "12px" }}>
                              Pick a starter prompt below or type your own question:
                            </p>
                            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px" }}>
                              {activeCategory.chips.map((chip) => (
                                <button
                                  key={chip}
                                  type="button"
                                  onClick={() => sendMessage(chip)}
                                  style={{
                                    background: "#f6eaed",
                                    border: "1px solid rgba(120, 54, 75, 0.25)",
                                    color: "#4b1d2c",
                                    borderRadius: "999px",
                                    padding: "7px 14px",
                                    fontSize: "0.8rem",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                  }}
                                >
                                  {chip}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            {messages.map((m, idx) => (
                              <div
                                key={idx}
                                style={{
                                  alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                                  maxWidth: "82%",
                                  padding: "11px 14px",
                                  borderRadius: "16px",
                                  background: m.role === "user" ? "#4b1d2c" : "#f8f1f3",
                                  color: m.role === "user" ? "#fff8f0" : "#2b2124",
                                  border: m.role === "user" ? "1px solid #d8a657" : "1px solid #eadbe0",
                                  fontSize: "0.88rem",
                                  lineHeight: 1.5,
                                }}
                              >
                                <FormattedMessage text={m.text} />
                              </div>
                            ))}
                            {sending && (
                              <div style={{ alignSelf: "flex-start", padding: "9px 13px", borderRadius: "14px", background: "#f8f1f3", color: "#78364b", fontSize: "0.84rem", fontWeight: 600 }}>
                                {mentorName} is thinking...
                              </div>
                            )}
                          </div>
                        )}
                      </SmartScrollArea>

                      {chatError && <div style={{ color: "#9c2b43", fontSize: "0.82rem", marginTop: "6px" }}>{chatError}</div>}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          sendMessage();
                        }}
                        style={{ display: "flex", gap: "8px", marginTop: "12px", paddingTop: "10px", borderTop: "1px solid #eee1e4" }}
                      >
                        <input
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          placeholder={`Ask ${mentorName} about ${activeCategory.badge.toLowerCase()}...`}
                          className="input"
                          style={{ flex: 1 }}
                        />
                        <button type="submit" disabled={sending || !input.trim()} className="btn btn-primary">
                          Send
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* PAGE 3: 11 INTERACTIVE TOOLS & APTITUDE TEST */}
          {activePage === "tools" && (
            <section className="section" style={{ padding: "26px 0" }}>
              <div className="container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
                <div className="section-head" style={{ marginBottom: "20px" }}>
                  <span className="eyebrow">Interactive Diagnostics &amp; Planners</span>
                  <h2 style={{ margin: "4px 0 0" }}>11 Specialized AI Tools &amp; Aptitude Assessment</h2>
                </div>

                {[
                  { heading: "Student & Career Tools", catId: "career", items: CAREER_TOOLS },
                  { heading: "Business & Startup Tools", catId: "business", items: BUSINESS_TOOLS },
                  { heading: "Self-Development & Mindset Tools", catId: "self_dev", items: SELF_DEV_TOOLS },
                ].map((group) => (
                  <div key={group.catId} style={{ marginBottom: "28px" }}>
                    <h3 style={{ marginBottom: "12px", color: "#4b1d2c", fontSize: "1.12rem" }}>{group.heading}</h3>
                    <div className="grid-3">
                      {group.items.map((tool) => (
                        <article key={tool.id} className="card pw-card-hover" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "18px" }}>
                          <div>
                            <span className="pill" style={{ marginBottom: "8px", display: "inline-block" }}>
                              {tool.badge}
                            </span>
                            <h4 style={{ margin: "0 0 6px" }}>{tool.title}</h4>
                            <p className="muted" style={{ fontSize: "0.84rem", marginBottom: "14px" }}>
                              {tool.subtitle}
                            </p>
                          </div>
                          <button type="button" onClick={() => jumpToTool(group.catId, tool)} className="btn btn-primary btn-sm" style={{ width: "100%" }}>
                            {tool.buttonText} →
                          </button>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PAGE 4: AVA & ETHAN LIVE AVATARS */}
          {activePage === "mentors" && (
            <section className="section" style={{ padding: "26px 0" }}>
              <div className="container" style={{ maxWidth: "1060px", margin: "0 auto", padding: "0 20px" }}>
                <div className="section-head" style={{ marginBottom: "20px" }}>
                  <span className="eyebrow">Voice &amp; Visual AI Mentors</span>
                  <h2 style={{ margin: "4px 0 0" }}>Meet Ava &amp; Ethan</h2>
                </div>

                <div className="grid-2">
                  {[
                    {
                      gender: "female",
                      name: "Ava",
                      role: "Academic, Career & Mindset Counselor",
                      desc: "Warm, structured guidance for stream selection after 10th/12th, exam stress resets, and weekly study accountability.",
                    },
                    {
                      gender: "male",
                      name: "Ethan",
                      role: "Startup Strategy & Technical Career Mentor",
                      desc: "Direct, analytical feedback on startup validation, pricing models, coding roadmaps, and interview readiness.",
                    },
                  ].map((m) => (
                    <article key={m.gender} className="card pw-card-hover" style={{ textAlign: "center", padding: "24px" }}>
                      <div style={{ width: "130px", height: "130px", margin: "0 auto 12px", borderRadius: "50%", background: "#3c1522", border: "3px solid #d8a657", overflow: "hidden" }}>
                        <AvatarCharacterSvg gender={m.gender} />
                      </div>
                      <h3 style={{ margin: "0 0 4px" }}>{m.name}</h3>
                      <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#78364b", marginBottom: "8px" }}>{m.role}</div>
                      <p className="muted" style={{ fontSize: "0.88rem", marginBottom: "16px" }}>
                        {m.desc}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          if (!user) enterDemoMode("career");
                          openChatWithCategory("career", "avatar", m.gender);
                        }}
                        className="btn btn-primary"
                      >
                        Start Live Voice Session with {m.name} 🎙
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* PAGE 5: FAQ & STORIES */}
          {activePage === "guide" && (
            <section className="section" style={{ padding: "26px 0" }}>
              <div className="container" style={{ maxWidth: "820px", margin: "0 auto", padding: "0 20px" }}>
                <div className="section-head" style={{ marginBottom: "18px" }}>
                  <span className="eyebrow">Community &amp; Answers</span>
                  <h2 style={{ margin: "4px 0 0" }}>Student &amp; Founder Stories + FAQs</h2>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "26px" }}>
                  <blockquote style={{ margin: 0, padding: "16px 20px", borderLeft: "4px solid #78364b", background: "#fcf8f6", borderRadius: "12px" }}>
                    <p style={{ margin: "0 0 6px", fontWeight: 600, fontSize: "0.92rem" }}>
                      "After Class 12, I was torn between pure coding and UI design. The Aptitude &amp; IQ Test plus Ava's 6-month roadmap gave me a clear weekly plan."
                    </p>
                    <footer className="muted" style={{ fontSize: "0.8rem" }}>— First-Year Engineering Student</footer>
                  </blockquote>

                  <blockquote style={{ margin: 0, padding: "16px 20px", borderLeft: "4px solid #d8a657", background: "#fcf8f6", borderRadius: "12px" }}>
                    <p style={{ margin: "0 0 6px", fontWeight: 600, fontSize: "0.92rem" }}>
                      "We used the Pricing &amp; Break-Even Planner and Idea Validator before launching our handmade jewelry brand—it saved us from underpricing our first batch."
                    </p>
                    <footer className="muted" style={{ fontSize: "0.8rem" }}>— Early-Stage D2C Founders</footer>
                  </blockquote>
                </div>

                <h3 style={{ marginBottom: "12px", fontSize: "1.15rem" }}>Frequently Asked Questions</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {[
                    {
                      q: "Can I try Pathwise without signing up?",
                      a: "Yes. Click 'Try Live Demo' anywhere in the header to test all 3 counseling tracks, live voice avatars, and the 11 interactive tools immediately.",
                    },
                    {
                      q: "How does the 3-question onboarding personalize my workspace?",
                      a: "It records your primary goal, academic or founder stage, and biggest roadblock locally so Ava and Ethan tailor every recommendation to your exact context.",
                    },
                    {
                      q: "Which browsers support Live Voice Avatar conversations?",
                      a: "Text-to-speech works across modern browsers, while live microphone speech-to-text works best in Google Chrome and Microsoft Edge.",
                    },
                  ].map((item) => (
                    <div key={item.q} style={{ padding: "14px 18px", borderRadius: "14px", border: "1px solid #e6d7db", background: "#ffffff" }}>
                      <div style={{ fontWeight: 700, color: "#4b1d2c", marginBottom: "4px", fontSize: "0.94rem" }}>{item.q}</div>
                      <div className="muted" style={{ fontSize: "0.86rem" }}>
                        {item.a}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>

        {/* FOOTER */}
        <footer className="footer">
          <div className="container footer-inner" style={{ maxWidth: "1200px", margin: "0 auto", padding: "14px 20px" }}>
            <span>© {new Date().getFullYear()} Pathwise AI — Student, Startup &amp; Growth Counseling</span>
            <span>Burgundy • Gold • Cream Edition</span>
          </div>
        </footer>

        {/* MODALS */}
        <OnboardingModal open={showOnboarding} onComplete={handleOnboardingComplete} onClose={() => setShowOnboarding(false)} />

        <ToolWorkspaceModal
          tool={activeTool}
          categoryId={activeToolCategoryRef.current}
          onClose={() => setActiveTool(null)}
          onAwardXp={awardXp}
          onRunAiPrompt={(catId, prompt) => {
            if (!user) enterDemoMode(catId);
            setActivePage("workspace");
            setTimeout(() => sendMessage(prompt, false, catId), 120);
          }}
        />

        <CommandPaletteModal
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onJumpCategory={(cat, mode, gender) => {
            if (!user) enterDemoMode(cat);
            else openChatWithCategory(cat, mode, gender || null);
          }}
          onJumpTool={jumpToTool}
          onEnterDemo={enterDemoMode}
          onToggleTheme={toggleTheme}
          theme={theme}
        />
      </div>
    </>
  );
}
