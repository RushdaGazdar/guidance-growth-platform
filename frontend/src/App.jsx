import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const API_URL = import.meta.env?.VITE_API_URL || "http://127.0.0.1:8000";

const go = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const getLevelFromXp = (xp) => {
  if (xp >= 600) return "Pathwise Master";
  if (xp >= 250) return "Growth Builder";
  if (xp >= 100) return "Focused Learner";
  return "Explorer";
};

/* ============================================================================
   SELF-CONTAINED THEME & FIT-TO-SCREEN STYLES (WORKS EVEN IF App.css IS MISSING)
   ============================================================================ */
const EMBEDDED_STYLES = `
  *, *::before, *::after {
    box-sizing: border-box;
  }
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    max-width: 100vw;
    overflow-x: hidden;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: #fbf6f2;
    color: #2b1d22;
    -webkit-font-smoothing: antialiased;
  }
  .pw-app-root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    width: 100%;
    overflow-x: hidden;
    background: linear-gradient(180deg, #fcf7f3 0%, #f7ede6 100%);
    color: #2b1d22;
  }
  .pw-app-root.pw-dark {
    background: linear-gradient(180deg, #170b10 0%, #221017 100%);
    color: #f6ede9;
  }
  .pw-container {
    width: 100%;
    max-width: 1220px;
    margin: 0 auto;
    padding: 0 20px;
  }
  .pw-main-fit {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
  }
  /* TOPBAR */
  .pw-topbar {
    position: sticky;
    top: 0;
    z-index: 120;
    width: 100%;
    background: rgba(252, 247, 243, 0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1.5px solid rgba(120, 54, 75, 0.16);
  }
  .pw-dark .pw-topbar {
    background: rgba(23, 11, 16, 0.92);
    border-bottom-color: rgba(216, 166, 87, 0.24);
  }
  .pw-nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    min-height: 64px;
  }
  .pw-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: #4b1d2c;
    font-weight: 800;
    font-size: 1.2rem;
    cursor: pointer;
    border: none;
    background: transparent;
    padding: 0;
  }
  .pw-dark .pw-brand {
    color: #f6dba7;
  }
  .pw-brand-mark {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: linear-gradient(135deg, #4b1d2c 0%, #78364b 100%);
    color: #f6dba7;
    border: 1.5px solid #d8a657;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 1rem;
  }
  .pw-nav-links {
    display: flex;
    align-items: center;
    gap: 18px;
  }
  @media (max-width: 860px) {
    .pw-nav-links {
      display: none;
    }
  }
  .pw-nav-link {
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    padding: 6px 2px;
    font-size: 0.9rem;
    font-weight: 600;
    color: #5c454d;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .pw-nav-link:hover, .pw-nav-link.active {
    color: #4b1d2c;
    border-bottom-color: #d8a657;
  }
  .pw-dark .pw-nav-link {
    color: #d2bec4;
  }
  .pw-dark .pw-nav-link:hover, .pw-dark .pw-nav-link.active {
    color: #f6dba7;
  }
  /* BUTTONS */
  .pw-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 10px 18px;
    border-radius: 12px;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.22s ease;
    border: 1.5px solid transparent;
    text-decoration: none;
  }
  .pw-btn-sm {
    padding: 7px 14px;
    font-size: 0.8rem;
    border-radius: 10px;
  }
  .pw-btn-primary {
    background: linear-gradient(135deg, #4b1d2c 0%, #78364b 100%);
    color: #fff8f0;
    border-color: #d8a657;
    box-shadow: 0 6px 18px rgba(75, 29, 44, 0.22);
  }
  .pw-btn-primary:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(75, 29, 44, 0.32);
    background: linear-gradient(135deg, #5d2437 0%, #8b3f57 100%);
  }
  .pw-btn-primary:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
  .pw-btn-outline {
    background: #ffffff;
    color: #4b1d2c;
    border-color: rgba(120, 54, 75, 0.32);
  }
  .pw-btn-outline:hover {
    background: #fdf4f6;
    border-color: #d8a657;
    transform: translateY(-1px);
  }
  .pw-dark .pw-btn-outline {
    background: #2b151e;
    color: #f6dba7;
    border-color: rgba(216, 166, 87, 0.35);
  }
  .pw-btn-gold {
    background: linear-gradient(135deg, #f6dba7 0%, #e5be73 100%);
    color: #2b0f19;
    border-color: #c89446;
  }
  .pw-btn-gold:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(216, 166, 87, 0.35);
  }
  /* CARDS, PILLS, INPUTS */
  .pw-card {
    background: #ffffff;
    border-radius: 20px;
    border: 1.5px solid rgba(120, 54, 75, 0.16);
    box-shadow: 0 10px 30px rgba(43, 14, 24, 0.06);
    padding: 20px;
    transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
  }
  .pw-card-lift:hover {
    transform: translateY(-4px);
    border-color: #d8a657;
    box-shadow: 0 18px 36px rgba(75, 29, 44, 0.14);
  }
  .pw-dark .pw-card {
    background: #24131a;
    border-color: rgba(216, 166, 87, 0.22);
    color: #f6ede9;
  }
  .pw-eyebrow {
    display: inline-block;
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #78364b;
    background: #f5e6ea;
    padding: 4px 11px;
    border-radius: 999px;
    border: 1px solid rgba(120, 54, 75, 0.2);
  }
  .pw-dark .pw-eyebrow {
    background: #361b26;
    color: #f6dba7;
    border-color: rgba(216, 166, 87, 0.3);
  }
  .pw-pill {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 999px;
    background: #f6eaed;
    color: #78364b;
  }
  .pw-dark .pw-pill {
    background: #381c27;
    color: #f6dba7;
  }
  .pw-input {
    width: 100%;
    padding: 11px 14px;
    border-radius: 12px;
    border: 1.5px solid rgba(120, 54, 75, 0.24);
    background: #fcf9fa;
    color: #2b1d22;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.2s ease;
  }
  .pw-input:focus {
    border-color: #78364b;
    background: #ffffff;
  }
  .pw-dark .pw-input {
    background: #1b0d13;
    color: #f6ede9;
    border-color: rgba(216, 166, 87, 0.28);
  }
  .pw-clean-scroll::-webkit-scrollbar {
    display: none;
  }
  .pw-clean-scroll {
    -ms-overflow-style: none;
    scrollbar-width: none;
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
        background: "rgba(38, 12, 22, 0.7)",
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
                className="pw-btn pw-btn-primary pw-btn-sm"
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
                className="pw-btn pw-btn-outline pw-btn-sm"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!currentStage}
                onClick={() => setStep(3)}
                className="pw-btn pw-btn-primary pw-btn-sm"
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
                className="pw-btn pw-btn-outline pw-btn-sm"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!biggestChallenge}
                onClick={handleFinish}
                className="pw-btn pw-btn-gold pw-btn-sm"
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
   3. CUSTOM SVG ICONS & AI MENTORS (AVA & ETHAN)
   ============================================================================ */
function PwIcon({ name, size = 18 }) {
  const s = { width: size, height: size, flexShrink: 0, display: "inline-block" };
  switch (name) {
    case "cap":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case "sparkles":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}>
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
    case "menu":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={s}>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case "sun":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    case "send":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    default:
      return <span style={{ fontSize: size }}>✦</span>;
  }
}

const AI_MENTORS = {
  ava: {
    id: "ava",
    name: "Ava",
    role: "Career & Academic Strategist",
    initials: "AV",
    accent: "#78364b",
    badge: "Warm & Structured",
    tagline: "Specializes in post-10th/12th streams, Aptitude & IQ diagnostics, and calm study roadmaps.",
  },
  ethan: {
    id: "ethan",
    name: "Ethan",
    role: "Startup & Execution Coach",
    initials: "ET",
    accent: "#9e6b21",
    badge: "Sharp & Practical",
    tagline: "Specializes in startup validation, pricing margins, customer traction, and decisive habits.",
  },
};

function MentorAvatar({ mentorId = "ava", size = 40, speaking = false }) {
  const m = AI_MENTORS[mentorId] || AI_MENTORS.ava;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background:
          mentorId === "ava"
            ? "linear-gradient(135deg, #4b1d2c 0%, #8b3f57 100%)"
            : "linear-gradient(135deg, #7c4d12 0%, #c89446 100%)",
        color: "#fff8f0",
        border: speaking ? "2.5px solid #d8a657" : "2px solid rgba(216, 166, 87, 0.65)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 800,
        fontSize: size * 0.36,
        boxShadow: speaking ? "0 0 0 4px rgba(216, 166, 87, 0.25)" : "0 4px 12px rgba(43, 14, 24, 0.16)",
        flexShrink: 0,
        transition: "all 0.25s ease",
      }}
    >
      {m.initials}
    </div>
  );
}

/* ============================================================================
   4. HEADER & SLIDE-OUT SIDEBAR DRAWER (WITH FAQS, STORIES & PROFILE)
   ============================================================================ */
function HeaderBar({
  activePage,
  onNavigate,
  onOpenDrawer,
  onOpenOnboarding,
  darkMode,
  onToggleDark,
  xp,
}) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "workspace", label: "AI Workspace" },
    { id: "tools", label: "11 Tools & IQ Test" },
    { id: "insights", label: "FAQs & Stories" },
  ];

  return (
    <header className="pw-topbar">
      <div className="pw-container pw-nav-inner">
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open menu"
            className="pw-btn pw-btn-outline pw-btn-sm"
            style={{ padding: "8px 10px" }}
          >
            <PwIcon name="menu" size={18} />
          </button>

          <button type="button" onClick={() => onNavigate("home")} className="pw-brand">
            <span className="pw-brand-mark">P</span>
            <span>Pathwise</span>
          </button>
        </div>

        <nav className="pw-nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`pw-nav-link ${activePage === item.id ? "active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span className="pw-pill" title="Your Growth XP">
            {xp} XP • {getLevelFromXp(xp)}
          </span>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Toggle theme"
            className="pw-btn pw-btn-outline pw-btn-sm"
            style={{ padding: "8px 10px" }}
          >
            <PwIcon name={darkMode ? "sun" : "moon"} size={16} />
          </button>

          <button
            type="button"
            onClick={onOpenOnboarding}
            className="pw-btn pw-btn-gold pw-btn-sm"
          >
            Personalize ✨
          </button>
        </div>
      </div>
    </header>
  );
}
  function SideDrawer({
  open,
  onClose,
  activePage,
  onNavigate,
  activeMentor,
  onSelectMentor,
  userNeeds,
  onOpenOnboarding,
  xp,
}) {
  if (!open) return null;

  const menuLinks = [
    { id: "home", label: "Home Overview", desc: "3-step guidance flow & pillars" },
    { id: "workspace", label: "AI Counseling Workspace", desc: "1-on-1 live chat with Ava & Ethan" },
    { id: "tools", label: "All 11 Tools & Aptitude IQ Test", desc: "Interactive quiz, roadmaps & calculators" },
    { id: "insights", label: "FAQs & Student Stories", desc: "Common questions & real user journeys" },
  ];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(32, 10, 18, 0.62)",
        backdropFilter: "blur(4px)",
        zIndex: 9999,
        display: "flex",
        justifyContent: "flex-start",
      }}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "320px",
          maxWidth: "86vw",
          height: "100%",
          background: "#fcf7f4",
          borderRight: "2px solid #d8a657",
          padding: "22px 20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflowY: "auto",
          color: "#2b1d22",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="pw-brand-mark">P</span>
              <div>
                <div style={{ fontWeight: 800, color: "#4b1d2c", fontSize: "1.05rem" }}>Pathwise</div>
                <div style={{ fontSize: "0.72rem", color: "#78364b", fontWeight: 600 }}>Navigation &amp; Mentors</div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                border: "1px solid rgba(120,54,75,0.25)",
                background: "#fff",
                color: "#4b1d2c",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>

          <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#78364b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "8px" }}>
            Pages
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "22px" }}>
            {menuLinks.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  style={{
                    textAlign: "left",
                    padding: "11px 13px",
                    borderRadius: "14px",
                    border: active ? "1.5px solid #d8a657" : "1px solid rgba(120,54,75,0.16)",
                    background: active ? "#f5e6ea" : "#ffffff",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#4b1d2c" }}>{item.label}</div>
                  <div style={{ fontSize: "0.75rem", color: "#6a585e", marginTop: "2px" }}>{item.desc}</div>
                </button>
              );
            })}
          </div>

          <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#78364b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "8px" }}>
            Switch AI Mentor
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
            {Object.values(AI_MENTORS).map((m) => {
              const selected = activeMentor === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onSelectMentor(m.id);
                    onNavigate("workspace");
                    onClose();
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: "14px",
                    border: selected ? "1.5px solid #d8a657" : "1px solid rgba(120,54,75,0.16)",
                    background: selected ? "#fdf5e6" : "#ffffff",
                    cursor: "pointer",
                  }}
                >
                  <MentorAvatar mentorId={m.id} size={36} speaking={selected} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "#4b1d2c" }}>{m.name}</div>
                    <div style={{ fontSize: "0.74rem", color: "#6a585e" }}>{m.role}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ padding: "14px", borderRadius: "16px", background: "#4b1d2c", color: "#fff8f0", border: "1px solid #d8a657" }}>
          <div style={{ fontSize: "0.74rem", color: "#f6dba7", fontWeight: 700 }}>
            {userNeeds?.primaryGoal ? `Focus: ${userNeeds.primaryGoal}` : "New User Profile"}
          </div>
          <div style={{ fontSize: "0.82rem", marginTop: "4px", opacity: 0.9 }}>
            Level: <strong>{getLevelFromXp(xp)}</strong> ({xp} XP)
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenOnboarding();
            }}
            className="pw-btn pw-btn-gold pw-btn-sm"
            style={{ width: "100%", marginTop: "10px" }}
          >
            Update My 3-Step Goals
          </button>
        </div>
      </aside>
    </div>
  );
}

/* ============================================================================
   5. HOME PAGE VIEW (CLEAN HERO + 3-STEP DIAGRAM + 3 CORE PILLARS)
   ============================================================================ */
function HomePage({
  onNavigate,
  onSelectCategory,
  onOpenOnboarding,
  userNeeds,
}) {
  return (
    <div className="pw-container" style={{ paddingTop: "28px", paddingBottom: "40px" }}>
      {/* HERO SECTION */}
      <section
        style={{
          textAlign: "center",
          maxWidth: "820px",
          margin: "0 auto 32px",
          padding: "28px 20px",
          borderRadius: "28px",
          background: "linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(246,232,223,0.92) 100%)",
          border: "1.5px solid rgba(216, 166, 87, 0.45)",
          boxShadow: "0 18px 42px rgba(75, 29, 44, 0.08)",
        }}
      >
        <span className="pw-eyebrow">AI Career, Startup &amp; Mindset Counseling</span>

        <h1
          style={{
            margin: "14px 0 12px",
            fontSize: "clamp(1.95rem, 4vw, 3.05rem)",
            lineHeight: 1.14,
            fontWeight: 900,
            color: "#4b1d2c",
            letterSpacing: "-0.02em",
          }}
        >
          Turn big decisions into a calm, step-by-step roadmap.
        </h1>

        <p
          style={{
            margin: "0 auto 22px",
            maxWidth: "660px",
            fontSize: "1rem",
            lineHeight: 1.55,
            color: "#574349",
          }}
        >
          1-on-1 guidance with AI mentors <strong>Ava &amp; Ethan</strong>, an interactive{" "}
          <strong>Aptitude &amp; IQ Assessment</strong>, and 11 structured planning tools for students and early-stage founders.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
          <button
            type="button"
            onClick={() => onNavigate("workspace")}
            className="pw-btn pw-btn-primary"
          >
            Open AI Workspace →
          </button>

          <button
            type="button"
            onClick={() => onNavigate("tools")}
            className="pw-btn pw-btn-outline"
          >
            Explore 11 Tools &amp; IQ Test
          </button>

          <button
            type="button"
            onClick={onOpenOnboarding}
            className="pw-btn pw-btn-gold"
          >
            {userNeeds?.primaryGoal ? "Edit My Path ✨" : "Personalize My Path ✨"}
          </button>
        </div>

        {userNeeds?.primaryGoal && (
          <div
            style={{
              marginTop: "16px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "#f5e6ea",
              color: "#4b1d2c",
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            <span>Personalized for:</span>
            <span>{userNeeds.primaryGoal}</span>
            {userNeeds.currentStage && <span>• {userNeeds.currentStage}</span>}
          </div>
        )}
      </section>

      {/* 3-STEP FLOW DIAGRAM STRIP */}
      <section
        style={{
          background: "linear-gradient(135deg, #3c1522 0%, #5e2437 100%)",
          color: "#fff8f0",
          borderRadius: "24px",
          padding: "24px 24px",
          marginBottom: "30px",
          border: "1.5px solid #d8a657",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "18px" }}>
          <div style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.08em", color: "#f6dba7", textTransform: "uppercase" }}>
            How Pathwise Works
          </div>
          <h2 style={{ margin: "4px 0 0", fontSize: "1.35rem", fontWeight: 800 }}>
            From Confusion to Action in 3 Steps
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "16px" }}>
          {[
            { num: "01", title: "Take 3-Step Onboarding or IQ Test", desc: "Pinpoint your stream, strengths, or business bottleneck in under 2 minutes." },
            { num: "02", title: "Consult Ava or Ethan 1-on-1", desc: "Get tailored advice from dedicated Career or Startup AI mentors." },
            { num: "03", title: "Execute with 11 Focused Tools", desc: "Turn advice into roadmaps, lean canvases, pricing math & habit schedules." },
          ].map((s) => (
            <div
              key={s.num}
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(246, 219, 167, 0.28)",
                borderRadius: "16px",
                padding: "16px",
              }}
            >
              <div style={{ fontSize: "0.8rem", fontWeight: 900, color: "#f6dba7", marginBottom: "4px" }}>
                STEP {s.num}
              </div>
              <div style={{ fontWeight: 800, fontSize: "1rem", marginBottom: "6px" }}>{s.title}</div>
              <div style={{ fontSize: "0.83rem", color: "#f0dfe4", lineHeight: 1.45 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>
      {/* 3 CORE PILLARS (CLICKABLE CARDS WITH HOVER ANIMATION) */}
      <section style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "16px" }}>
          <div>
            <span className="pw-eyebrow">Three Counseling Pillars</span>
            <h2 style={{ margin: "6px 0 0", fontSize: "1.45rem", color: "#4b1d2c" }}>
              Choose Your Focus Track
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("tools")}
            className="pw-btn pw-btn-outline pw-btn-sm"
          >
            View All 11 Tools →
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "18px" }}>
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                onNavigate("workspace");
              }}
              className="pw-card pw-card-lift"
              style={{ cursor: "pointer", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span className="pw-pill">{cat.badge}</span>
                  <span
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: "#f5e6ea",
                      color: "#4b1d2c",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <PwIcon name={cat.icon} size={18} />
                  </span>
                </div>

                <h3 style={{ margin: "0 0 8px", fontSize: "1.15rem", color: "#4b1d2c" }}>{cat.title}</h3>
                <p style={{ margin: "0 0 14px", fontSize: "0.86rem", color: "#5e4c51", lineHeight: 1.5 }}>
                  {cat.summary}
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", paddingTop: "10px", borderTop: "1px solid rgba(120,54,75,0.12)" }}>
                {cat.chips.map((chip) => (
                  <span
                    key={chip}
                    style={{
                      fontSize: "0.74rem",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: "#fcf6f2",
                      border: "1px solid rgba(120,54,75,0.2)",
                      color: "#4b1d2c",
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI MENTORS SPOTLIGHT */}
      <section>
        <div style={{ marginBottom: "14px" }}>
          <span className="pw-eyebrow">1-on-1 AI Counselors</span>
          <h2 style={{ margin: "6px 0 0", fontSize: "1.4rem", color: "#4b1d2c" }}>
            Meet Ava &amp; Ethan
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
          {Object.values(AI_MENTORS).map((m) => (
            <div key={m.id} className="pw-card pw-card-lift" style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <MentorAvatar mentorId={m.id} size={52} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                  <h3 style={{ margin: 0, fontSize: "1.12rem", color: "#4b1d2c" }}>{m.name}</h3>
                  <span className="pw-pill">{m.badge}</span>
                </div>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#9e6b21", marginTop: "2px" }}>
                  {m.role}
                </div>
                <p style={{ margin: "8px 0 12px", fontSize: "0.85rem", color: "#5c494e", lineHeight: 1.48 }}>
                  {m.tagline}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate("workspace", m.id)}
                  className="pw-btn pw-btn-primary pw-btn-sm"
                >
                  Start Session with {m.name} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   6. DEDICATED AI COUNSELING WORKSPACE PAGE (1-ON-1 CHAT WITH AVA & ETHAN)
   ============================================================================ */
function WorkspacePage({
  activeCategory,
  onSelectCategory,
  activeMentor,
  onSelectMentor,
  messages,
  onSendMessage,
  loading,
  userNeeds,
  onClearChat,
}) {
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const mentor = AI_MENTORS[activeMentor] || AI_MENTORS.ava;
  const currentCat = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSendMessage(input.trim());
    setInput("");
  };

  return (
    <div className="pw-container" style={{ paddingTop: "22px", paddingBottom: "32px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(250px, 310px) 1fr",
          gap: "20px",
          alignItems: "start",
        }}
        className="pw-workspace-grid"
      >
        {/* LEFT CONTROL PANEL */}
        <div className="pw-card" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div>
            <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#78364b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "8px" }}>
              1. Select AI Mentor
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {Object.values(AI_MENTORS).map((m) => {
                const selected = activeMentor === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectMentor(m.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "14px",
                      border: selected ? "2px solid #d8a657" : "1px solid rgba(120,54,75,0.18)",
                      background: selected ? "#fdf5e6" : "#ffffff",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <MentorAvatar mentorId={m.id} size={38} speaking={selected} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "#4b1d2c" }}>{m.name}</div>
                      <div style={{ fontSize: "0.74rem", color: "#68555b" }}>{m.role}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#78364b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "8px" }}>
              2. Counseling Track
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
              {CATEGORIES.map((c) => {
                const active = activeCategory === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCategory(c.id)}
                    style={{
                      textAlign: "left",
                      padding: "9px 12px",
                      borderRadius: "12px",
                      border: active ? "1.5px solid #78364b" : "1px solid rgba(120,54,75,0.15)",
                      background: active ? "#f5e6ea" : "#ffffff",
                      fontWeight: 700,
                      fontSize: "0.84rem",
                      color: "#4b1d2c",
                      cursor: "pointer",
                    }}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ paddingTop: "8px", borderTop: "1px solid rgba(120,54,75,0.14)" }}>
            <div style={{ fontSize: "0.75rem", color: "#68555b", marginBottom: "8px" }}>
              Quick Prompts for <strong>{mentor.name}</strong>:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {currentCat.chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => onSendMessage(`Help me with ${chip} (${currentCat.title}).`)}
                  className="pw-btn pw-btn-outline pw-btn-sm"
                  style={{ justifyContent: "flex-start", textAlign: "left" }}
                >
                  ✦ {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT LIVE CHAT STREAM */}
        <div
          className="pw-card"
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "540px",
            maxHeight: "76vh",
            padding: 0,
            overflow: "hidden",
          }}
        >
          {/* CHAT HEADER */}
          <div
            style={{
              padding: "14px 18px",
              borderBottom: "1px solid rgba(120,54,75,0.15)",
              background: "#fdf8f5",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "11px" }}>
              <MentorAvatar mentorId={mentor.id} size={40} speaking={loading} />
              <div>
                <div style={{ fontWeight: 800, color: "#4b1d2c", fontSize: "0.98rem" }}>
                  {mentor.name} • {mentor.role}
                </div>
                <div style={{ fontSize: "0.76rem", color: "#78364b" }}>
                  Track: {currentCat.title} {userNeeds?.primaryGoal ? `• Goal: ${userNeeds.primaryGoal}` : ""}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClearChat}
              className="pw-btn pw-btn-outline pw-btn-sm"
            >
              New Chat
            </button>
          </div>

          {/* MESSAGES LIST */}
          <div
            className="pw-clean-scroll"
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "18px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {messages.map((msg, i) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: isUser ? "flex-end" : "flex-start",
                    gap: "10px",
                    alignItems: "flex-start",
                  }}
                >
                  {!isUser && <MentorAvatar mentorId={msg.mentor || activeMentor} size={32} />}
                  <div
                    style={{
                      maxWidth: "80%",
                      padding: "12px 15px",
                      borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      background: isUser
                        ? "linear-gradient(135deg, #4b1d2c 0%, #78364b 100%)"
                        : "#f8eff1",
                      color: isUser ? "#fff8f0" : "#2b1d22",
                      border: isUser ? "1px solid #d8a657" : "1px solid rgba(120,54,75,0.16)",
                      fontSize: "0.9rem",
                      lineHeight: 1.55,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#78364b", fontSize: "0.85rem", fontWeight: 600 }}>
                <MentorAvatar mentorId={activeMentor} size={30} speaking />
                <span>{mentor.name} is structuring your roadmap...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* MESSAGE COMPOSER */}
          <form
            onSubmit={handleSubmit}
            style={{
              padding: "12px 16px",
              borderTop: "1px solid rgba(120,54,75,0.15)",
              background: "#fdf8f5",
              display: "flex",
              gap: "10px",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask ${mentor.name} about career streams, startup pricing, or study habits...`}
              className="pw-input"
              style={{ flex: 1 }}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="pw-btn pw-btn-primary"
            >
              <span>Send</span>
              <PwIcon name="send" size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   7. INTERACTIVE TOOL MODAL (HANDLES BOTH APTITUDE IQ TEST & FORM TOOLS)
   ============================================================================ */
function ToolRunnerModal({ tool, onClose, onRunPrompt, onEarnXp }) {
  const [formState, setFormState] = useState({});
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (tool) {
      const initial = {};
      (tool.fields || []).forEach((f) => {
        if (f.type === "select" && f.options?.length) {
          initial[f.key] = f.options[0];
        } else {
          initial[f.key] = "";
        }
      });
      setFormState(initial);
      setQuizIndex(0);
      setSelectedAnswers({});
      setQuizSubmitted(false);
    }
  }, [tool]);

  if (!tool) return null;

  /* --- APTITUDE & IQ TEST MODAL UI --- */
  if (tool.isQuiz) {
    const questions = tool.questions || [];
    const currentQ = questions[quizIndex];
    const score = questions.reduce(
      (acc, q, idx) => (selectedAnswers[idx] === q.answerIndex ? acc + 1 : acc),
      0
    );
    const iqEstimate = 98 + score * 7;

    const handleQuizComplete = () => {
      setQuizSubmitted(true);
      onEarnXp?.(40);
    };

    const handleSendResultToAva = () => {
      const breakdown = questions
        .map(
          (q, idx) =>
            `Q${idx + 1} (${q.skill}): ${
              selectedAnswers[idx] === q.answerIndex ? "Correct" : "Missed"
            }`
        )
        .join(", ");
      onRunPrompt(
        `I just completed the Pathwise Aptitude & IQ Assessment and scored ${score}/${questions.length} (Estimated Cognitive Index: ${iqEstimate}). Breakdown: ${breakdown}. Based on these strengths, recommend my best-fit academic/career domains and a 30-day skill plan.`,
        "career",
        "ava"
      );
      onClose();
    };
    return (
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(38, 12, 22, 0.72)",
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
            maxWidth: "560px",
            maxHeight: "90vh",
            overflowY: "auto",
            background: "#fcf8f6",
            borderRadius: "24px",
            border: "2px solid #d8a657",
            boxShadow: "0 28px 64px rgba(43, 14, 24, 0.42)",
            padding: "26px 28px",
            color: "#2b1d22",
            position: "relative",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              border: "1px solid rgba(120,54,75,0.25)",
              background: "#fff",
              color: "#78364b",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            ×
          </button>

          {!quizSubmitted ? (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontWeight: 800, color: "#78364b", textTransform: "uppercase", marginBottom: "6px" }}>
                <span>{currentQ.skill}</span>
                <span>Question {quizIndex + 1} of {questions.length}</span>
              </div>

              <div style={{ width: "100%", height: "7px", background: "#edd8de", borderRadius: "999px", overflow: "hidden", marginBottom: "18px" }}>
                <div
                  style={{
                    width: `${((quizIndex + 1) / questions.length) * 100}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #4b1d2c, #d8a657)",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>

              <h3 style={{ margin: "0 0 16px", fontSize: "1.12rem", lineHeight: 1.45, color: "#4b1d2c" }}>
                {currentQ.question}
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "9px", marginBottom: "20px" }}>
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedAnswers[quizIndex] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedAnswers((prev) => ({ ...prev, [quizIndex]: idx }))}
                      style={{
                        textAlign: "left",
                        padding: "12px 15px",
                        borderRadius: "14px",
                        border: chosen ? "2px solid #78364b" : "1px solid rgba(120,54,75,0.22)",
                        background: chosen ? "#f5e6ea" : "#ffffff",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        color: "#2b1d22",
                        cursor: "pointer",
                      }}
                    >
                      <strong style={{ color: "#78364b", marginRight: "8px" }}>
                        {String.fromCharCode(65 + idx)}.
                      </strong>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button
                  type="button"
                  disabled={quizIndex === 0}
                  onClick={() => setQuizIndex((i
                  /* ============================================================================
   8. ALL 11 TOOLS & APTITUDE IQ TEST PAGE
   ============================================================================ */
function ToolsDirectoryPage({ onOpenTool }) {
  const [filter, setFilter] = useState("all");

  const groups = [
    { id: "career", title: "Student & Career Counseling (5 Tools)", items: CAREER_TOOLS },
    { id: "business", title: "Business & Startup Counseling (3 Tools)", items: BUSINESS_TOOLS },
    { id: "self_dev", title: "Self-Development & Mindset (3 Tools)", items: SELF_DEV_TOOLS },
  ];

  const visibleGroups = filter === "all" ? groups : groups.filter((g) => g.id === filter);

  return (
    <div className="pw-container" style={{ paddingTop: "24px", paddingBottom: "40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "14px", marginBottom: "22px" }}>
        <div>
          <span className="pw-eyebrow">11 Interactive Counseling Tools</span>
          <h1 style={{ margin: "8px 0 4px", fontSize: "1.75rem", color: "#4b1d2c" }}>
            Assessments, Roadmaps &amp; Calculators
          </h1>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "#5e4c51" }}>
            Launch the <strong>Aptitude &amp; IQ Assessment</strong> or fill in any structured tool to generate an instant roadmap with Ava or Ethan.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {[
            { id: "all", label: "All 11 Tools" },
            { id: "career", label: "Career (5)" },
            { id: "business", label: "Business (3)" },
            { id: "self_dev", label: "Mindset (3)" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`pw-btn pw-btn-sm ${filter === tab.id ? "pw-btn-primary" : "pw-btn-outline"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
        {visibleGroups.map((group) => (
          <section key={group.id}>
            <h2 style={{ margin: "0 0 12px", fontSize: "1.18rem", color: "#4b1d2c" }}>{group.title}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              {group.items.map((tool) => (
                <div
                  key={tool.id}
                  onClick={() => onOpenTool(tool)}
                  className="pw-card pw-card-lift"
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderColor: tool.isQuiz ? "#d8a657" : undefined,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                      <span className="pw-pill">{tool.badge}</span>
                      {tool.isQuiz && (
                        <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#9e6b21" }}>
                          ★ Featured MCQ Test
                        </span>
                      )}
                    </div>
                    <h3 style={{ margin: "0 0 6px", fontSize: "1.08rem", color: "#4b1d2c" }}>{tool.title}</h3>
                    <p style={{ margin: "0 0 16px", fontSize: "0.84rem", color: "#5e4c51", lineHeight: 1.48 }}>
                      {tool.subtitle}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      className={`pw-btn pw-btn-sm ${tool.isQuiz ? "pw-btn-gold" : "pw-btn-primary"}`}
                      style={{ width: "100%" }}
                    >
                      {tool.buttonText} →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   9. DEDICATED FAQS & STUDENT STORIES PAGE (CLEANLY SEPARATED FROM HOME)
   ============================================================================ */
function InsightsPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "How is Pathwise different from generic AI chatbots?",
      a: "Pathwise combines two specialized AI mentors (Ava for Career & Mindset, Ethan for Startups & Execution), an interactive Aptitude & IQ Assessment, and 11 structured forms that convert your exact stage into step-by-step roadmaps.",
    },
    {
      q: "Who should take the Aptitude & IQ Assessment?",
      a: "Students in Classes 9–12 choosing streams, college undergraduates comparing career paths, or anyone wanting an objective benchmark of their numerical, logical, and analytical reasoning.",
    },
    {
      q: "Can early-stage founders use Pathwise for pricing and validation?",
      a: "Yes. Switch to Ethan or open the Business Counseling tools (Startup Idea Validator, 1-Page Lean Canvas, and Pricing & Break-Even Planner) to calculate margins and test customer demand.",
    },
    {
      q: "Does Pathwise save my onboarding preferences?",
      a: "Yes. Your 3-step onboarding profile is saved locally in your browser so Ava and Ethan tailor every session automatically.",
    },
  ];

  const stories = [
    {
      name: "Aarav M. • Class 12 Student",
      outcome: "Resolved Engineering vs Design Confusion",
      quote: "The Aptitude & IQ test showed high visual-logical strength, and Ava mapped a 6-month UI/UX + Frontend portfolio plan I actually stuck to.",
    },
    {
      name: "Sneha & Team • Student Founders",
      outcome: "Validated Pricing & First 60 Orders",
      quote: "Ethan's Pricing & Break-Even Planner helped us fix our packaging margins before launch instead of guessing prices.",
    },
    {
      name: "Rohan K. • Final Year B.Tech",
      outcome: "Turned Exam Stress into Daily 3-Hour Sprints",
      quote: "The 7-Day Focus Architect broke my placement prep into calm daily blocks without burnout.",
    },
  ];

  return (
    <div className="pw-container" style={{ paddingTop: "24px", paddingBottom: "40px" }}>
      <div style={{ marginBottom: "24px" }}>
        <span className="pw-eyebrow">Community &amp; Answers</span>
        <h1 style={{ margin: "8px 0 4px", fontSize: "1.75rem", color: "#4b1d2c" }}>
          User Stories &amp; Frequently Asked Questions
        </h1>
        <p style={{ margin: 0, fontSize: "0.9rem", color: "#5e4c51" }}>
          Real outcomes from students and young founders using Pathwise.
        </p>
      </div>

      {/* STORIES */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px", marginBottom: "30px" }}>
        {stories.map((st) => (
          <div key={st.name} className="pw-card pw-card-lift">
            <span className="pw-pill">{st.outcome}</span>
            <p style={{ margin: "12px 0", fontSize: "0.9rem", lineHeight: 1.55, color: "#3d2c31", fontStyle: "italic" }}>
              “{st.quote}”
            </p>
            <div style={{ fontWeight: 800, fontSize: "0.84rem", color: "#4b1d2c" }}>{st.name}</div>
          </div>
        ))}
      </div>

      {/* FAQS ACCORDION */}
      <div className="pw-card" style={{ maxWidth: "820px" }}>
        <h2 style={{ margin: "0 0 14px", fontSize: "1.3rem", color: "#4b1d2c" }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                style={{
                  borderRadius: "14px",
                  border: "1px solid rgba(120,54,75,0.18)",
                  background: isOpen ? "#fdf7f8" : "#ffffff",
                  overflow: "hidden",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "14px 16px",
                    background: "transparent",
                    border: "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontWeight: 700,
                    fontSize: "0.94rem",
                    color: "#4b1d2c",
                    cursor: "pointer",
                  }}
                >
                  <span>{item.q}</span>
                  <span style={{ fontSize: "1.1rem", color: "#9e6b21" }}>{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div style={{ padding: "0 16px 14px", fontSize: "0.87rem", color: "#574349", lineHeight: 1.55 }}>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: "18px", display: "flex", gap: "10px" }}>
          <button type="button" onClick={() => onNavigate("workspace")} className="pw-btn pw-btn-primary pw-btn-sm">
            Ask Ava or Ethan Directly →
          </button>
        </div>
      </div>
    </div>
  );
}
  /* ============================================================================
   10. MAIN ROOT APP COMPONENT (WITH SMART BACKEND + OFFLINE FALLBACK)
   ============================================================================ */
function buildSmartFallbackReply(text, mentorId, categoryId, userNeeds) {
  const mentor = AI_MENTORS[mentorId] || AI_MENTORS.ava;
  const goalNote = userNeeds?.primaryGoal
    ? ` (Tailored to your goal: ${userNeeds.primaryGoal})`
    : "";

  if (mentorId === "ethan" || categoryId === "business") {
    return `${mentor.name} here${goalNote}.\n\nHere is a crisp 3-step execution plan for "${text}":\n1. Validate Before Building: Talk to 10 target buyers in the next 48 hours and test willingness to pay before spending on inventory or code.\n2. Protect Unit Margins: Keep gross margin above 45–55% after packaging, delivery, and acquisition costs.\n3. First 30-Day Metric: Focus on repeatable organic orders or demos rather than broad ads.\n\nWant me to break down your exact pricing tiers or customer pitch next?`;
  }

  return `${mentor.name} here${goalNote}.\n\nLet's turn "${text}" into a calm, structured roadmap:\n1. Clarify Your Core Strength: Combine your Aptitude & IQ score with the subjects/tasks you naturally enjoy.\n2. 30-Day Action Sprint: Dedicate 60–90 focused minutes daily to building one real proof-of-work project or mock test routine.\n3. Weekly Checkpoint: Review progress every Sunday and adjust one bottleneck at a time.\n\nTell me your current class/year or target timeline, and I will map your exact weekly schedule.`;
}

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [activeCategory, setActiveCategory] = useState("career");
  const [activeMentor, setActiveMentor] = useState("ava");
  const [activeTool, setActiveTool] = useState(null);

  const [xp, setXp] = useState(() => {
    try {
      const saved = localStorage.getItem("pathwise_xp");
      return saved ? Number(saved) : 50;
    } catch {
      return 50;
    }
  });

  const [userNeeds, setUserNeeds] = useState(() => {
    try {
      const saved = localStorage.getItem("pathwise_user_needs");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [showOnboarding, setShowOnboarding] = useState(() => {
    try {
      return !localStorage.getItem("pathwise_user_needs");
    } catch {
      return false;
    }
  });

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      mentor: "ava",
      content:
        "Welcome to Pathwise! I'm Ava (Career & Mindset), and Ethan (Startup & Execution) is right beside me. Tell us what decision you're working through—or launch the Aptitude & IQ Test anytime.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("pathwise_xp", String(xp));
    } catch {}
  }, [xp]);

  const handleEarnXp = (points) => {
    setXp((prev) => prev + points);
  };

  const handleNavigate = (page, mentorOverride) => {
    if (mentorOverride) setActiveMentor(mentorOverride);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendMessage = async (text, categoryOverride, mentorOverride) => {
    const targetCategory = categoryOverride || activeCategory;
    const targetMentor = mentorOverride || activeMentor;

    setActiveCategory(targetCategory);
    setActiveMentor(targetMentor);
    setActivePage("workspace");

    const updatedHistory = [...messages, { role: "user", content: text }];
    setMessages(updatedHistory);
    setLoading(true);
    handleEarnXp(10);

    try {
      const res = await fetch(`${API_URL}/api/counsel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          category: targetCategory,
          mentor: targetMentor,
          user_needs: userNeeds,
          history: updatedHistory.slice(-8),
        }),
      });

      if (!res.ok) throw new Error("Backend unavailable");
      const data = await res.json();
      const replyText =
        data.reply || data.response || data.message || buildSmartFallbackReply(text, targetMentor, targetCategory, userNeeds);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", mentor: targetMentor, content: replyText },
      ]);
    } catch {
      const fallback = buildSmartFallbackReply(text, targetMentor, targetCategory, userNeeds);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", mentor: targetMentor, content: fallback },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    const m = AI_MENTORS[activeMentor] || AI_MENTORS.ava;
    setMessages([
      {
        role: "assistant",
        mentor: m.id,
        content: `Fresh session started with ${m.name}. What goal, exam, or startup decision should we structure first?`,
      },
    ]);
  };

  const handleOnboardingComplete = (needsData) => {
    setUserNeeds(needsData);
    setShowOnboarding(false);
    handleEarnXp(30);

    if (needsData.primaryGoal?.includes("Business")) {
      setActiveCategory("business");
      setActiveMentor("ethan");
    } else if (needsData.primaryGoal?.includes("Self-Development")) {
      setActiveCategory("self_dev");
      setActiveMentor("ava");
    } else {
      setActiveCategory("career");
      setActiveMentor("ava");
    }

    if (needsData.biggestChallenge?.includes("IQ")) {
      const iqTool = CAREER_TOOLS.find((t) => t.id === "aptitude_iq_test");
      if (iqTool) setActiveTool(iqTool);
    } else {
      setActivePage("workspace");
    }
  };

  return (
    <div className={`pw-app-root ${darkMode ? "pw-dark" : ""}`}>
      {/* Embedded CSS guarantees full styling even if external App.css fails to load */}
      <style>{EMBEDDED_STYLES}</style>
      <style>{`
        @media (max-width: 820px) {
          .pw-workspace-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <HeaderBar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenOnboarding={() => setShowOnboarding(true)}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        xp={xp}
      />

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activePage={activePage}
        onNavigate={handleNavigate}
        activeMentor={activeMentor}
        onSelectMentor={setActiveMentor}
        userNeeds={userNeeds}
        onOpenOnboarding={() => setShowOnboarding(true)}
        xp={xp}
      />

      <main className="pw-main-fit">
        {activePage === "home" && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectCategory={setActiveCategory}
            onOpenOnboarding={() => setShowOnboarding(true)}
            userNeeds={userNeeds}
          />
        )}

        {activePage === "workspace" && (
          <WorkspacePage
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            activeMentor={activeMentor}
            onSelectMentor={setActiveMentor}
            messages={messages}
            onSendMessage={handleSendMessage}
            loading={loading}
            userNeeds={userNeeds}
            onClearChat={handleClearChat}
          />
        )}

        {activePage === "tools" && (
          <ToolsDirectoryPage onOpenTool={(tool) => setActiveTool(tool)} />
        )}

        {activePage === "insights" && (
          <InsightsPage onNavigate={handleNavigate} />
        )}
      </main>

      <footer
        style={{
          borderTop: "1px solid rgba(120,54,75,0.16)",
          padding: "16px 20px",
          textAlign: "center",
          fontSize: "0.8rem",
          color: "#6e5a60",
        }}
      >
        Pathwise AI Guidance &amp; Growth Platform • Mentors: Ava &amp; Ethan • Built for Students &amp; Early Founders
      </footer>

      <OnboardingModal
        open={showOnboarding}
        onComplete={handleOnboardingComplete}
        onClose={() => setShowOnboarding(false)}
      />

      <ToolRunnerModal
        tool={activeTool}
        onClose={() => setActiveTool(null)}
        onRunPrompt={handleSendMessage}
        onEarnXp={handleEarnXp}
      />
    </div>
  );
}