import { useState, useEffect, useRef } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const getLevelFromXp = (xp) => {
  if (xp >= 500) return "Pathwise Master";
  if (xp >= 200) return "Growth Builder";
  return "Explorer";
};

function CommandPaletteModal({ open, onClose, onJumpCategory, onJumpTool, onEnterDemo, onToggleTheme, theme }) {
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
      className="pw-palette-overlay"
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

        <div className="pw-palette-list" style={{ maxHeight: "360px", overflowY: "auto", padding: "10px" }}>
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
    <div className="pw-smart-scroll" style={{ position: "relative", flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div
        ref={elRef}
        onScroll={handleScroll}
        className="pw-clean-scroll"
        style={{ flex: 1, overflowY: "auto", ...style }}
      >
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

/* One shared artwork source keeps both AI mentors consistent everywhere. */
const PW_MENTOR_ART = "data:image/webp;base64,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";

function MentorPortrait({ gender = "female", className = "" }) {
  const mentorName = gender === "male" ? "Ethan" : "Ava";
  return (
    <div
      className={`pw-mentor-portrait ${className}`.trim()}
      role="img"
      aria-label={`Illustration of ${mentorName}, an AI voice mentor`}
      style={{
        backgroundImage: `url(${PW_MENTOR_ART})`,
        backgroundPosition: gender === "male" ? "right center" : "left center",
      }}
    />
  );
}

/* Genuine voice state drives the presentation; the portrait itself is still. */
function LiveAvatarMentorVisual({ gender = "female", isSpeaking, isListening, isThinking }) {
  const state = isSpeaking ? "speaking" : isListening ? "listening" : isThinking ? "thinking" : "ready";
  return (
    <div className="pw-live-mentor-visual" data-voice-state={state}>
      <div className="pw-live-mentor-ring">
        <MentorPortrait gender={gender} className="pw-live-mentor-portrait" />
      </div>
      <div className="pw-live-mentor-wave" aria-hidden="true">
        {[8, 14, 22, 30, 18, 26, 14, 8, 12].map((height, index) => (
          <span
            key={index}
            style={{
              "--pw-wave-height": `${height}px`,
              "--pw-wave-delay": `${index * -75}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ALL 5 EXACT BUSINESS TOOLS IN BURGUNDY THEME */
const BUSINESS_TOOLS = [
  {
    id: "strategy_builder",
    label: "Business Strategy Builder",
    shortName: "Business Strategy Builder",
    subtitle: "Structured Business Model, Budget Allocation & Launch Plan",
  },
  {
    id: "market_analyzer",
    label: "Market & Competitor Analyzer",
    shortName: "Market & Competitor Analyzer",
    subtitle: "Target Audience, Market Demand & Competitor Gap Analysis",
  },
  {
    id: "inventory_manager",
    label: "Stock & Inventory Manager",
    shortName: "Stock & Inventory Manager",
    subtitle: "Add products, track live quantities, monitor low-stock alerts, and view your total inventory value.",
  },
  {
    id: "scenario_simulator",
    label: "Scenario Simulator (Live Roleplay)",
    shortName: "Scenario Simulator (Live Roleplay)",
    subtitle: "Practice handling tough customers, investors, or suppliers before facing them in real life.",
  },
  {
    id: "breakeven_calc",
    label: "Break-Even & Margin Calc",
    shortName: "Break-Even & Margin Calc",
    subtitle: "Check your profit per item and how many units you need to sell to cover monthly expenses.",
  },
];

/* 3 INTERACTIVE SELF-DEVELOPMENT TOOLS */
const SELF_DEV_TOOLS = [
  {
    id: "habit_builder",
    label: "1. Daily Habit & Routine Builder",
    shortName: "Daily Habit & Routine Builder",
    subtitle: "Time-Blocked Daily Schedule & Consistency Tracker",
  },
  {
    id: "mindset_reframer",
    label: "2. Mindset & Overthinking Reframer",
    shortName: "Mindset & Overthinking Reframer",
    subtitle: "CBT Thought Reframing, Stress Check & Grounding Plan",
  },
  {
    id: "confidence_planner",
    label: "3. Confidence & Goal Planner",
    shortName: "Confidence & Goal Milestone Planner",
    subtitle: "Step-by-Step Confidence Challenges & Weekly Milestones",
  },
];

/* 3 INTERACTIVE STUDENT COUNSELLING TOOLS */
const CAREER_TOOLS = [
  {
    id: "career_finder",
    label: "1. Stream & Career Finder",
    shortName: "Stream & Career Finder",
    subtitle: "Discover the best degree, stream & career path for your strengths",
  },
  {
    id: "aptitude_iq_test",
    label: "2. Step 2: Aptitude & IQ Test",
    shortName: "Aptitude & IQ Assessment",
    subtitle: "Answer 8 quick questions to measure your IQ & get personalized counseling",
  },
  {
    id: "study_planner",
    label: "3. Exam & Study Planner",
    shortName: "Exam & Study Planner",
    subtitle: "Build a daily study timetable & revision strategy for your target exam",
  },
];

const IQ_QUESTIONS = [
  {
    id: 1,
    skill: "Logical Reasoning",
    question: "If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are definitely Lazzies?",
    options: ["True", "False", "Cannot be determined", "Only sometimes"],
    answer: 0,
  },
  {
    id: 2,
    skill: "Numerical Aptitude",
    question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    answer: 2,
  },
  {
    id: 3,
    skill: "Pattern Recognition",
    question: "Which word does NOT belong with the others?",
    options: ["Triangle", "Circle", "Square", "Cube"],
    answer: 3,
  },
  {
    id: 4,
    skill: "Analytical Thinking",
    question: "A bat and a ball cost ₹110 in total. The bat costs ₹100 more than the ball. How much does the ball cost?",
    options: ["₹10", "₹5", "₹15", "₹1"],
    answer: 1,
  },
  {
    id: 5,
    skill: "Numerical Aptitude",
    question: "If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?",
    options: ["100 minutes", "20 minutes", "5 minutes", "1 minute"],
    answer: 2,
  },
  {
    id: 6,
    skill: "Logical Reasoning",
    question: "Look at this series: 53, 53, 40, 40, 27, 27, ... What number should come next?",
    options: ["12", "14", "27", "53"],
    answer: 1,
  },
  {
    id: 7,
    skill: "Pattern Recognition",
    question: "If 'MIND' is written as 'KGLB', how is 'WORK' written in that same code?",
    options: ["UMPI", "UNPJ", "VMPI", "Umpi"],
    answer: 0,
  },
  {
    id: 8,
    skill: "Analytical Thinking",
    question: "Riya is taller than Kabir, and Kabir is taller than Ananya. Who is the shortest?",
    options: ["Riya", "Kabir", "Ananya", "Cannot tell"],
    answer: 2,
  },
];

const HABIT_FOCUS_AREAS = [
  "Study Consistency",
  "Fitness & Energy",
  "Less Screen Time",
  "Daily Journaling",
  "Mindful Breaks",
];

/* INTERACTIVE STUDENT / CAREER TOOLS COMPONENT (ALL 3 TOOLS IN BURGUNDY THEME) */
function CareerInteractiveToolCard({ tool, sending, onGenerate, onSwitchBack }) {
  /* Tool 1: Stream & Career Finder States */
  const [educationStage, setEducationStage] = useState("Class 11–12");
  const [favSubject, setFavSubject] = useState("");
  const [interestArea, setInterestArea] = useState("Problem Solving & Tech");

  /* Tool 2 (Step 2): Aptitude & IQ Test States */
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [testSubmitted, setTestSubmitted] = useState(false);

  /* Tool 3: Exam & Study Planner States */
  const [targetExam, setTargetExam] = useState("");
  const [studyHours, setStudyHours] = useState("");
  const [weakSubject, setWeakSubject] = useState("");

  const labelStyle = {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 700,
    color: "#5e2c3c",
    marginBottom: "6px",
  };

  const inputBoxStyle = {
    width: "100%",
    padding: "11px 13px",
    borderRadius: "12px",
    border: "1px solid rgba(120, 54, 75, 0.25)",
    background: "#fcf9fa",
    fontSize: "0.9rem",
    color: "#2b2124",
    outline: "none",
    boxSizing: "border-box",
  };

  /* IQ Score Calculation */
  const totalQuestions = IQ_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const currentQ = IQ_QUESTIONS[qIndex];

  const correctCount = IQ_QUESTIONS.reduce(
    (acc, q, idx) => (answers[idx] === q.answer ? acc + 1 : acc),
    0
  );
  const accuracyPct = Math.round((correctCount / totalQuestions) * 100);
  const estimatedIq = 85 + correctCount * 6;

  const iqBand =
    estimatedIq >= 125
      ? "Superior Analytical & Logical Aptitude"
      : estimatedIq >= 110
      ? "High Average / Strong Problem-Solving IQ"
      : estimatedIq >= 95
      ? "Balanced Practical & Steady Learner"
      : "Foundational Learner (Needs Guided Step-by-Step Practice)";

  const skillBreakdown = ["Logical Reasoning", "Numerical Aptitude", "Pattern Recognition", "Analytical Thinking"].map(
    (skillName) => {
      const qs = IQ_QUESTIONS.map((q, idx) => ({ ...q, idx })).filter((q) => q.skill === skillName);
      const got = qs.filter((q) => answers[q.idx] === q.answer).length;
      return { skill: skillName, score: `${got}/${qs.length}`, pct: Math.round((got / qs.length) * 100) };
    }
  );

  const handleSelectOption = (optIdx) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: optIdx }));
  };

  const handleResetTest = () => {
    setAnswers({});
    setQIndex(0);
    setTestSubmitted(false);
  };

  const handleSendIqToCounselor = () => {
    const breakdownText = skillBreakdown.map((s) => `${s.skill}: ${s.score} (${s.pct}%)`).join(", ");
    onGenerate(
      `[Student Tool: Step 2 Aptitude & IQ Test Completed]\nEstimated IQ Score: ${estimatedIq} (${iqBand})\nOverall Accuracy: ${correctCount}/${totalQuestions} (${accuracyPct}%)\nSkill Breakdown: ${breakdownText}\n\nBased on my exact IQ score and cognitive strengths/weaknesses above, provide deeply personalized career guidance, best-fit subjects/streams, and a tailored study strategy for me!`
    );
  };

  return (
    <div
      style={{
        maxWidth: "880px",
        width: "100%",
        margin: "8px auto",
        background: "#ffffff",
        border: "1px solid rgba(120, 54, 75, 0.2)",
        borderRadius: "22px",
        padding: "28px 32px",
        textAlign: "left",
        boxShadow: "0 14px 34px rgba(120, 54, 75, 0.08)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "18px", flexWrap: "wrap" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1.4rem", color: "#78364b", fontWeight: 700 }}>{tool.shortName}</h3>
          <p style={{ margin: "3px 0 0", fontSize: "0.88rem", color: "#66585c" }}>{tool.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onSwitchBack}
          style={{
            background: "#fdf7f8",
            border: "1px solid rgba(120, 54, 75, 0.25)",
            color: "#78364b",
            borderRadius: "999px",
            padding: "7px 15px",
            fontSize: "0.8rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          ← Back to Chat
        </button>
      </div>

      {/* TOOL 1: STREAM & CAREER FINDER */}
      {tool.id === "career_finder" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Current Class / Stage</label>
              <select value={educationStage} onChange={(e) => setEducationStage(e.target.value)} style={inputBoxStyle}>
                <option>Class 9–10</option>
                <option>Class 11–12</option>
                <option>Undergraduate College</option>
                <option>Graduate / Job Seeker</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Top Interest Area</label>
              <select value={interestArea} onChange={(e) => setInterestArea(e.target.value)} style={inputBoxStyle}>
                <option>Problem Solving & Tech</option>
                <option>Business, Finance & Commerce</option>
                <option>Creative Design & Media</option>
                <option>Healthcare, Biology & Research</option>
                <option>Law, Civil Services & Humanities</option>
              </select>
            </div>
          </div>

          <div>
            <label style={labelStyle}>Favorite Subjects or Skills</label>
            <input
              type="text"
              placeholder="e.g., Mathematics, Economics, Coding, Public Speaking"
              value={favSubject}
              onChange={(e) => setFavSubject(e.target.value)}
              style={inputBoxStyle}
            />
          </div>

          <button
            type="button"
            disabled={sending || !favSubject.trim()}
            onClick={() =>
              onGenerate(
                `[Student Tool: Stream & Career Finder]\nEducation Stage: ${educationStage}\nInterest Area: ${interestArea}\nFavorite Subjects/Skills: ${favSubject}\nRecommend the top 3 career paths, degree/stream options, and immediate next steps.`
              )
            }
            style={{
              background: !favSubject.trim() ? "rgba(120, 54, 75, 0.45)" : "#78364b",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px 20px",
              fontSize: "0.92rem",
              fontWeight: 600,
              cursor: !favSubject.trim() ? "not-allowed" : "pointer",
            }}
          >
            {sending ? "Finding Best Careers..." : "Find My Best Career Path →"}
          </button>
        </div>
      )}

      {/* TOOL 2 (STEP 2): INTERACTIVE APTITUDE & IQ TEST */}
      {tool.id === "aptitude_iq_test" && !testSubmitted && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#78364b" }}>
                Question {qIndex + 1} of {totalQuestions} • {currentQ.skill}
              </span>
              <span style={{ fontSize: "0.76rem", color: "#66585c", fontWeight: 600 }}>
                {answeredCount}/{totalQuestions} Answered
              </span>
            </div>
            <div style={{ width: "100%", height: "7px", background: "#f4e6ea", borderRadius: "999px", overflow: "hidden" }}>
              <div
                style={{
                  width: `${((qIndex + 1) / totalQuestions) * 100}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #4b1d2c, #78364b)",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>

          <div
            style={{
              background: "#fcf7f8",
              border: "1px solid rgba(120, 54, 75, 0.16)",
              borderRadius: "16px",
              padding: "18px",
            }}
          >
            <p style={{ margin: "0 0 14px", fontSize: "1.02rem", fontWeight: 600, color: "#2b2124", lineHeight: 1.5 }}>
              Q{qIndex + 1}. {currentQ.question}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              {currentQ.options.map((opt, idx) => {
                const isSelected = answers[qIndex] === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    style={{
                      textAlign: "left",
                      padding: "11px 14px",
                      borderRadius: "12px",
                      border: isSelected ? "1.5px solid #78364b" : "1px solid rgba(120, 54, 75, 0.2)",
                      background: isSelected ? "#78364b" : "#ffffff",
                      color: isSelected ? "#ffffff" : "#2b2124",
                      fontSize: "0.9rem",
                      fontWeight: isSelected ? 600 : 500,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      transition: "all 0.18s ease",
                    }}
                  >
                    <span
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        background: isSelected ? "#f6dba7" : "#f4e6ea",
                        color: "#4b1d2c",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              disabled={qIndex === 0}
              onClick={() => setQIndex((prev) => Math.max(0, prev - 1))}
              style={{
                background: "#fdf7f8",
                border: "1px solid rgba(120, 54, 75, 0.25)",
                color: qIndex === 0 ? "#b8a6ab" : "#78364b",
                borderRadius: "12px",
                padding: "10px 18px",
                fontSize: "0.88rem",
                fontWeight: 600,
                cursor: qIndex === 0 ? "not-allowed" : "pointer",
              }}
            >
              ← Previous
            </button>

            {qIndex < totalQuestions - 1 ? (
              <button
                type="button"
                disabled={answers[qIndex] === undefined}
                onClick={() => setQIndex((prev) => prev + 1)}
                style={{
                  background: answers[qIndex] === undefined ? "rgba(120, 54, 75, 0.4)" : "#78364b",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "10px 22px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  cursor: answers[qIndex] === undefined ? "not-allowed" : "pointer",
                }}
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                disabled={answeredCount < totalQuestions}
                onClick={() => setTestSubmitted(true)}
                style={{
                  background: answeredCount < totalQuestions ? "rgba(120, 54, 75, 0.4)" : "#4b1d2c",
                  color: "#f8e3ba",
                  border: "1px solid #e5b869",
                  borderRadius: "12px",
                  padding: "11px 22px",
                  fontSize: "0.92rem",
                  fontWeight: 700,
                  cursor: answeredCount < totalQuestions ? "not-allowed" : "pointer",
                  boxShadow: "0 6px 16px rgba(75, 29, 44, 0.25)",
                }}
              >
                Submit IQ Test ✓
              </button>
            )}
          </div>
        </div>
      )}

      {/* TOOL 2 RESULT SCREEN AFTER SUBMIT */}
      {tool.id === "aptitude_iq_test" && testSubmitted && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              background: "linear-gradient(145deg, #4b1d2c 0%, #78364b 100%)",
              border: "1px solid #e5b869",
              borderRadius: "18px",
              padding: "18px 20px",
              color: "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div>
              <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", color: "#f6dba7", textTransform: "uppercase" }}>
                YOUR ESTIMATED IQ LEVEL
              </span>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", lineHeight: 1.15, marginTop: "2px" }}>
                IQ {estimatedIq} <span style={{ fontSize: "0.95rem", fontWeight: 600, color: "#f8e3ba" }}>({accuracyPct}% Score)</span>
              </div>
              <p style={{ margin: "4px 0 0", fontSize: "0.84rem", color: "#f8e3ba" }}>{iqBand}</p>
            </div>

            <button
              type="button"
              onClick={handleResetTest}
              style={{
                background: "rgba(255, 255, 255, 0.14)",
                border: "1px solid rgba(248, 227, 186, 0.4)",
                color: "#fff",
                borderRadius: "999px",
                padding: "7px 14px",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Retake Test
            </button>
          </div>

          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            {skillBreakdown.map((item) => (
              <div
                key={item.skill}
                style={{
                  background: "#fcf7f8",
                  border: "1px solid rgba(120, 54, 75, 0.16)",
                  borderRadius: "14px",
                  padding: "12px 14px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c" }}>
                  <span>{item.skill}</span>
                  <span>{item.score} ({item.pct}%)</span>
                </div>
                <div style={{ width: "100%", height: "6px", background: "#edd8de", borderRadius: "999px", marginTop: "7px", overflow: "hidden" }}>
                  <div style={{ width: `${item.pct}%`, height: "100%", background: "#78364b", borderRadius: "999px" }} />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={sending}
            onClick={handleSendIqToCounselor}
            style={{
              background: "#78364b",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px 20px",
              fontSize: "0.92rem",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)",
            }}
          >
            {sending ? "Generating Personalized Plan..." : "Get Personalized Career Counseling Based on My IQ →"}
          </button>
        </div>
      )}

      {/* TOOL 3: EXAM & STUDY PLANNER */}
      {tool.id === "study_planner" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Target Exam or Semester Goal</label>
              <input
                type="text"
                placeholder="e.g., Semester 3 Exams / JEE / CAT"
                value={targetExam}
                onChange={(e) => setTargetExam(e.target.value)}
                style={inputBoxStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Daily Study Hours Available</label>
              <input
                type="number"
                min="1"
                max="16"
                placeholder="e.g., 4"
                value={studyHours}
                onChange={(e) => setStudyHours(e.target.value)}
                style={inputBoxStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Weakest Subject / Topic to Improve</label>
            <input
              type="text"
              placeholder="e.g., Numerical Analysis & Industrial Statistics"
              value={weakSubject}
              onChange={(e) => setWeakSubject(e.target.value)}
              style={inputBoxStyle}
            />
          </div>

          <button
            type="button"
            disabled={sending || !targetExam.trim()}
            onClick={() =>
              onGenerate(
                `[Student Tool: Exam & Study Planner]\nTarget Exam: ${targetExam}\nDaily Study Hours: ${studyHours || 3} hrs/day\nWeakest Subject: ${weakSubject || "General revision"}\nCreate a realistic daily study routine, active recall schedule, and exam preparation roadmap.`
              )
            }
            style={{
              background: !targetExam.trim() ? "rgba(120, 54, 75, 0.45)" : "#78364b",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px 20px",
              fontSize: "0.92rem",
              fontWeight: 600,
              cursor: !targetExam.trim() ? "not-allowed" : "pointer",
            }}
          >
            {sending ? "Building Study Plan..." : "Generate My Study & Exam Roadmap →"}
          </button>
        </div>
      )}
    </div>
  );
}

/* INTERACTIVE BUSINESS TOOLS COMPONENT (ALL 5 TOOLS IN BURGUNDY THEME) */
function BusinessInteractiveToolCard({ tool, onGenerate, sending, onSwitchBack }) {
  /* 1. Business Strategy Builder States */
  const [bizNiche, setBizNiche] = useState("");
  const [bizBudget, setBizBudget] = useState("");
  const [bizObjective, setBizObjective] = useState("");

  /* 2. Market & Competitor Analyzer States */
  const [marketIdea, setMarketIdea] = useState("");
  const [marketRegion, setMarketRegion] = useState("");

  /* 3. Stock & Inventory Manager States */
  const [stockItems, setStockItems] = useState([]);
  const [prodName, setProdName] = useState("");
  const [prodCat, setProdCat] = useState("");
  const [prodQty, setProdQty] = useState(25);
  const [prodPrice, setProdPrice] = useState(100);
  const [prodLowAlert, setProdLowAlert] = useState(5);
  const [stockSearch, setStockSearch] = useState("");

  /* 4. Scenario Simulator States */
  const [roleplayPartner, setRoleplayPartner] = useState("Skeptical Customer");
  const [roleplayOffer, setRoleplayOffer] = useState("");

  /* 5. Break-Even & Margin Calc States */
  const [costPrice, setCostPrice] = useState(250);
  const [sellingPrice, setSellingPrice] = useState(600);
  const [fixedCosts, setFixedCosts] = useState(14000);

  const inputBoxStyle = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(120, 54, 75, 0.24)",
    background: "#fcf9fa",
    fontSize: "0.9rem",
    color: "#2b2124",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.8rem",
    fontWeight: 700,
    color: "#4b1d2c",
    marginBottom: "6px",
  };

  /* Handlers for all 5 tools */
  const handleRunStrategyBuilder = (e) => {
    e.preventDefault();
    const niche = bizNiche.trim() || "Local Flower Shop";
    const budget = bizBudget.trim() || "₹50,000";
    const obj = bizObjective.trim() || "Sell products in local market and scale steadily";
    onGenerate(
      `[Business Tool: Business Strategy Builder]\nBusiness Type / Niche: ${niche}\nAvailable Budget: ${budget}\nMain Objective: ${obj}\nPlease generate a complete, step-by-step business strategy, budget breakdown, pricing plan, and add actionable launch steps to my Start-to-End Action Plan roadmap.`
    );
  };

  const handleRunMarketAnalyzer = (e) => {
    e.preventDefault();
    const idea = marketIdea.trim() || "Local retail flower shop selling bouquets and event decor";
    const region = marketRegion.trim() || "Local neighborhood & event planners";
    onGenerate(
      `[Business Tool: Market & Competitor Analyzer]\nBusiness Idea or Existing Business: ${idea}\nTarget Market / Region: ${region}\nPlease perform a detailed market demand analysis, target customer profile, key competitor gaps, and differentiation tactics, and update my roadmap.`
    );
  };

  const handleAddStockItem = (e) => {
    e.preventDefault();
    if (!prodName.trim()) return;
    const newItem = {
      id: Date.now(),
      name: prodName.trim(),
      category: prodCat.trim() || "General",
      qty: Number(prodQty) || 0,
      price: Number(prodPrice) || 0,
      lowAlert: Number(prodLowAlert) || 5,
    };
    setStockItems((prev) => [newItem, ...prev]);
    setProdName("");
    setProdCat("");
    setProdQty(25);
    setProdPrice(100);
    setProdLowAlert(5);
  };

  const updateStockQty = (id, delta) => {
    setStockItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
    );
  };

  const removeStockItem = (id) => {
    setStockItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRunAiStockInsights = () => {
    const summary =
      stockItems.length === 0
        ? "No products added yet—give me a best-practice inventory & reorder setup template for a small retail business."
        : stockItems
            .map(
              (it) =>
                `${it.name} (${it.category}): ${it.qty} units @ ₹${it.price}/unit (Low alert at ${it.lowAlert})`
            )
            .join("; ");
    onGenerate(
      `[Business Tool: Stock & Inventory Manager — AI Stock Insights]\nCurrent Inventory: ${summary}\nAnalyze my stock levels, highlight any low-stock or overstock risks, suggest reorder quantities, and add inventory action steps to my roadmap.`
    );
  };

  const handleRunScenarioSimulator = (e) => {
    e.preventDefault();
    const offer =
      roleplayOffer.trim() ||
      "Main local market mein fresh rose bouquets ₹350 mein sell kar rahi hoon, aur customer discount maang raha hai.";
    onGenerate(
      `[Business Tool: Scenario Simulator (Live Roleplay)]\nRoleplay Partner: ${roleplayPartner}\nMy Business & Offer: ${offer}\nAct as a realistic "${roleplayPartner}" right now! Give me your tough objection/question first so I can practice responding, and also give 2 quick tips on how to handle it.`
    );
  };

  /* Live Break-Even Calculations */
  const cPrice = Number(costPrice) || 0;
  const sPrice = Number(sellingPrice) || 0;
  const fCosts = Number(fixedCosts) || 0;
  const profitPerUnit = sPrice - cPrice;
  const profitMarginPct = sPrice > 0 ? ((profitPerUnit / sPrice) * 100).toFixed(1) : "0.0";
  const breakEvenUnits = profitPerUnit > 0 ? Math.ceil(fCosts / profitPerUnit) : 0;
  const breakEvenSales = breakEvenUnits * sPrice;

  const handleImproveMarginAi = () => {
    onGenerate(
      `[Business Tool: Break-Even & Margin Calculator]\nCost Price per Unit: ₹${cPrice}\nSelling Price per Unit: ₹${sPrice}\nMonthly Fixed Costs: ₹${fCosts}\nCalculated Profit/Unit: ₹${profitPerUnit} (${profitMarginPct}% margin), Break-Even: ${breakEvenUnits} units/month (₹${breakEvenSales.toLocaleString("en-IN")} sales).\nSuggest practical ways to improve my profit margin, reduce fixed costs, and hit break-even faster!`
    );
  };

  const totalProducts = stockItems.length;
  const totalUnits = stockItems.reduce((sum, it) => sum + it.qty, 0);
  const totalStockValue = stockItems.reduce((sum, it) => sum + it.qty * it.price, 0);
  const lowStockCount = stockItems.filter((it) => it.qty <= it.lowAlert).length;
  const filteredStock = stockItems.filter(
    (it) =>
      it.name.toLowerCase().includes(stockSearch.toLowerCase()) ||
      it.category.toLowerCase().includes(stockSearch.toLowerCase())
  );

  return (
    <div
      style={{
        maxWidth: "920px",
        width: "100%",
        margin: "8px auto",
        background: "#ffffff",
        border: "1.5px solid rgba(120, 54, 75, 0.2)",
        borderRadius: "22px",
        padding: "28px 32px",
        textAlign: "left",
        boxShadow: "0 16px 38px rgba(120, 54, 75, 0.1)",
      }}
    >
      {/* COMMON HEADER FOR ALL 5 TOOLS */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "18px", flexWrap: "wrap" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1.42rem", color: "#4b1d2c", fontWeight: 700 }}>
            {tool.shortName}
          </h3>
          <p style={{ margin: "4px 0 0", fontSize: "0.88rem", color: "#66585c" }}>
            {tool.subtitle}
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {tool.id === "inventory_manager" && (
            <button
              type="button"
              onClick={handleRunAiStockInsights}
              disabled={sending}
              style={{
                background: "#f6eaed",
                border: "1px solid rgba(120, 54, 75, 0.28)",
                color: "#78364b",
                borderRadius: "999px",
                padding: "7px 14px",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              ✦ AI Stock Insights
            </button>
          )}
          <button
            type="button"
            onClick={onSwitchBack}
            style={{
              background: "#fdf7f8",
              border: "1px solid rgba(120, 54, 75, 0.22)",
              color: "#78364b",
              borderRadius: "999px",
              padding: "7px 15px",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            ← Back to Chat
          </button>
        </div>
      </div>

      {/* 1. BUSINESS STRATEGY BUILDER */}
      {tool.id === "strategy_builder" && (
        <form onSubmit={handleRunStrategyBuilder} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={labelStyle}>Business Type / Niche</label>
              <input
                type="text"
                required
                value={bizNiche}
                onChange={(e) => setBizNiche(e.target.value)}
                placeholder="e.g., Local Flower Shop"
                style={inputBoxStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Available Budget</label>
              <input
                type="text"
                required
                value={bizBudget}
                onChange={(e) => setBizBudget(e.target.value)}
                placeholder="e.g., ₹50,000"
                style={inputBoxStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Main Objective</label>
            <input
              type="text"
              required
              value={bizObjective}
              onChange={(e) => setBizObjective(e.target.value)}
              placeholder="e.g., Sell flowers in local market and set up retail shop"
              style={inputBoxStyle}
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            style={{
              background: "#78364b",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px 20px",
              fontSize: "0.92rem",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)",
            }}
          >
            {sending ? "Generating Strategy..." : "Generate Complete Business Strategy"}
          </button>
        </form>
      )}

      {/* 2. MARKET & COMPETITOR ANALYZER */}
      {tool.id === "market_analyzer" && (
        <form onSubmit={handleRunMarketAnalyzer} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div>
            <label style={labelStyle}>Business Idea or Existing Business</label>
            <input
              type="text"
              required
              value={marketIdea}
              onChange={(e) => setMarketIdea(e.target.value)}
              placeholder="e.g., Local retail flower shop selling bouquets and event decor"
              style={inputBoxStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Target Market / Region (Optional)</label>
            <input
              type="text"
              value={marketRegion}
              onChange={(e) => setMarketRegion(e.target.value)}
              placeholder="e.g., Local neighborhood & wedding planners"
              style={inputBoxStyle}
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            style={{
              background: "#78364b",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px 20px",
              fontSize: "0.92rem",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)",
            }}
          >
            {sending ? "Analyzing Market..." : "Analyze Market & Competitors"}
          </button>
        </form>
      )}

      {/* 3. STOCK & INVENTORY MANAGER */}
      {tool.id === "inventory_manager" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
            {[
              { label: "TOTAL PRODUCTS", val: totalProducts },
              { label: "TOTAL UNITS", val: totalUnits },
              { label: "STOCK VALUE", val: `₹${totalStockValue.toLocaleString("en-IN")}` },
              { label: "LOW STOCK", val: lowStockCount, alert: lowStockCount > 0 },
            ].map((st) => (
              <div
                key={st.label}
                style={{
                  background: st.alert ? "#fdf2f4" : "#fcf7f8",
                  border: st.alert ? "1.5px solid #b91c1c" : "1px solid rgba(120, 54, 75, 0.16)",
                  borderRadius: "14px",
                  padding: "12px 14px",
                }}
              >
                <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.05em", color: "#66585c" }}>
                  {st.label}
                </span>
                <strong style={{ display: "block", fontSize: "1.28rem", color: st.alert ? "#b91c1c" : "#4b1d2c", marginTop: "3px" }}>
                  {st.val}
                </strong>
              </div>
            ))}
          </div>

          <form
            className="pw-stock-form"
            onSubmit={handleAddStockItem}
            style={{
              background: "#fcf8f9",
              border: "1px solid rgba(120, 54, 75, 0.14)",
              borderRadius: "16px",
              padding: "14px",
              display: "grid",
              gridTemplateColumns: "1.6fr 1.2fr 0.75fr 0.95fr 0.75fr auto",
              gap: "8px",
              alignItems: "end",
            }}
          >
            <div>
              <label style={{ ...labelStyle, fontSize: "0.73rem" }}>Product Name *</label>
              <input
                type="text"
                required
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="e.g., Red Roses Bunch"
                style={{ ...inputBoxStyle, padding: "9px 10px", fontSize: "0.83rem", background: "#fff" }}
              />
            </div>
            <div>
              <label style={{ ...labelStyle, fontSize: "0.73rem" }}>Category</label>
              <input
                type="text"
                value={prodCat}
                onChange={(e) => setProdCat(e.target.value)}
                placeholder="e.g., Fresh Flowers"
                style={{ ...inputBoxStyle, padding: "9px 10px", fontSize: "0.83rem", background: "#fff" }}
              />
            </div>
            <div>
              <label style={{ ...labelStyle, fontSize: "0.73rem" }}>Quantity *</label>
              <input
                type="number"
                min="0"
                required
                value={prodQty}
                onChange={(e) => setProdQty(e.target.value)}
                style={{ ...inputBoxStyle, padding: "9px 8px", fontSize: "0.83rem", background: "#fff" }}
              />
            </div>
            <div>
              <label style={{ ...labelStyle, fontSize: "0.73rem" }}>Unit Price (₹) *</label>
              <input
                type="number"
                min="0"
                required
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
                style={{ ...inputBoxStyle, padding: "9px 8px", fontSize: "0.83rem", background: "#fff" }}
              />
            </div>
            <div>
              <label style={{ ...labelStyle, fontSize: "0.73rem" }}>Low Alert</label>
              <input
                type="number"
                min="0"
                value={prodLowAlert}
                onChange={(e) => setProdLowAlert(e.target.value)}
                style={{ ...inputBoxStyle, padding: "9px 8px", fontSize: "0.83rem", background: "#fff" }}
              />
            </div>
            <button
              type="submit"
              style={{
                background: "#78364b",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "9px 14px",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
                height: "36px",
              }}
            >
              + Add Stock
            </button>
          </form>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", gap: "10px" }}>
              <strong style={{ fontSize: "0.95rem", color: "#4b1d2c" }}>
                All Available Stock ({filteredStock.length})
              </strong>
              <input
                type="text"
                value={stockSearch}
                onChange={(e) => setStockSearch(e.target.value)}
                placeholder="Search product..."
                style={{ ...inputBoxStyle, width: "210px", padding: "7px 12px", fontSize: "0.82rem" }}
              />
            </div>

            {filteredStock.length === 0 ? (
              <div
                style={{
                  border: "1px dashed rgba(120, 54, 75, 0.25)",
                  borderRadius: "14px",
                  padding: "18px",
                  textAlign: "center",
                  fontSize: "0.85rem",
                  color: "#66585c",
                }}
              >
                No products added yet. Add your first item above to track live stock value & alerts!
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "240px", overflowY: "auto" }}>
                {filteredStock.map((it) => {
                  const isLow = it.qty <= it.lowAlert;
                  return (
                    <div
                      key={it.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "9px 14px",
                        borderRadius: "12px",
                        background: isLow ? "#fdf2f4" : "#fcf9fa",
                        border: isLow ? "1px solid rgba(185, 28, 28, 0.35)" : "1px solid rgba(120, 54, 75, 0.14)",
                        fontSize: "0.85rem",
                      }}
                    >
                      <div>
                        <strong style={{ color: "#2b2124" }}>{it.name}</strong>{" "}
                        <span style={{ fontSize: "0.75rem", color: "#78364b", background: "#f6eaed", padding: "2px 8px", borderRadius: "999px" }}>
                          {it.category}
                        </span>
                        {isLow && (
                          <span style={{ marginLeft: "6px", fontSize: "0.72rem", color: "#b91c1c", fontWeight: 700 }}>
                            • Low Stock!
                          </span>
                        )}
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ color: "#66585c", fontSize: "0.8rem" }}>₹{it.price}/unit</span>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#fff", border: "1px solid #e3d3d7", borderRadius: "8px", padding: "2px 6px" }}>
                          <button type="button" onClick={() => updateStockQty(it.id, -1)} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 700, color: "#78364b" }}>−</button>
                          <strong style={{ minWidth: "22px", textAlign: "center" }}>{it.qty}</strong>
                          <button type="button" onClick={() => updateStockQty(it.id, 1)} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 700, color: "#78364b" }}>+</button>
                        </div>
                        <button type="button" onClick={() => removeStockItem(it.id)} style={{ border: "none", background: "none", color: "#87767b", cursor: "pointer", fontSize: "1rem" }}>×</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. SCENARIO SIMULATOR (LIVE ROLEPLAY) */}
      {tool.id === "scenario_simulator" && (
        <form onSubmit={handleRunScenarioSimulator} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div>
            <label style={labelStyle}>Choose Roleplay Partner:</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {["Skeptical Customer", "Angel Investor Pitch", "Wholesale Supplier"].map((partner) => {
                const active = roleplayPartner === partner;
                return (
                  <button
                    type="button"
                    key={partner}
                    onClick={() => setRoleplayPartner(partner)}
                    style={{
                      padding: "9px 16px",
                      borderRadius: "999px",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      background: active ? "#78364b" : "#fdf7f8",
                      color: active ? "#fff" : "#4b1d2c",
                      border: active ? "1px solid #78364b" : "1px solid rgba(120, 54, 75, 0.22)",
                      boxShadow: active ? "0 4px 12px rgba(120, 54, 75, 0.22)" : "none",
                    }}
                  >
                    {partner}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label style={labelStyle}>Describe Your Business & Offer *</label>
            <textarea
              rows={3}
              required
              value={roleplayOffer}
              onChange={(e) => setRoleplayOffer(e.target.value)}
              placeholder="e.g., Main local market mein fresh rose bouquets ₹350 mein sell kar rahi hoon, aur customer discount maang raha hai."
              style={{ ...inputBoxStyle, fontFamily: "inherit", resize: "vertical" }}
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            style={{
              background: "#78364b",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px 20px",
              fontSize: "0.92rem",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)",
            }}
          >
            {sending ? "Starting Roleplay..." : "Start Live Roleplay"}
          </button>
        </form>
      )}

      {/* 5. BREAK-EVEN & MARGIN CALC */}
      {tool.id === "breakeven_calc" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Cost Price per Unit (₹)</label>
              <input
                type="number"
                min="0"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                style={inputBoxStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Selling Price per Unit (₹)</label>
              <input
                type="number"
                min="0"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                style={inputBoxStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Monthly Fixed Costs (₹)</label>
              <input
                type="number"
                min="0"
                value={fixedCosts}
                onChange={(e) => setFixedCosts(e.target.value)}
                style={inputBoxStyle}
              />
            </div>
          </div>

          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
            <div style={{ background: "#fcf7f8", border: "1px solid rgba(120, 54, 75, 0.16)", borderRadius: "14px", padding: "13px" }}>
              <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "#66585c" }}>PROFIT / UNIT</span>
              <strong style={{ display: "block", fontSize: "1.22rem", color: profitPerUnit >= 0 ? "#4b1d2c" : "#b91c1c", marginTop: "4px" }}>
                ₹{profitPerUnit.toLocaleString("en-IN")}
              </strong>
            </div>

            <div style={{ background: "#fcf7f8", border: "1px solid rgba(120, 54, 75, 0.16)", borderRadius: "14px", padding: "13px" }}>
              <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "#66585c" }}>PROFIT MARGIN</span>
              <strong style={{ display: "block", fontSize: "1.22rem", color: "#4b1d2c", marginTop: "4px" }}>
                {profitMarginPct}%
              </strong>
            </div>

            <div
              style={{
                background: "linear-gradient(145deg, #4b1d2c 0%, #78364b 100%)",
                border: "1px solid #e5b869",
                borderRadius: "14px",
                padding: "13px",
                color: "#fff",
              }}
            >
              <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "#f6dba7" }}>BREAK-EVEN UNITS</span>
              <strong style={{ display: "block", fontSize: "1.22rem", color: "#ffffff", marginTop: "4px" }}>
                {breakEvenUnits} units/mo
              </strong>
            </div>

            <div style={{ background: "#fcf7f8", border: "1px solid rgba(120, 54, 75, 0.16)", borderRadius: "14px", padding: "13px" }}>
              <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "#66585c" }}>BREAK-EVEN SALES</span>
              <strong style={{ display: "block", fontSize: "1.22rem", color: "#4b1d2c", marginTop: "4px" }}>
                ₹{breakEvenSales.toLocaleString("en-IN")}
              </strong>
            </div>
          </div>

          {/* Live Costs vs Revenue Visual Chart */}
          <div
            style={{
              background: "#fcf7f8",
              border: "1px solid rgba(120, 54, 75, 0.16)",
              borderRadius: "16px",
              padding: "14px 16px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#78364b", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Costs vs Revenue Projection
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "0.75rem", fontWeight: 600, color: "#57484c" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <span style={{ width: "9px", height: "9px", borderRadius: "2px", background: "#d9536f" }} /> Total Cost
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <span style={{ width: "9px", height: "9px", borderRadius: "2px", background: "#16a34a" }} /> Revenue
                </span>
              </div>
            </div>
            {(() => {
              const baseUnits = Math.max(10, breakEvenUnits || 20);
              const steps = [0.25, 0.5, 0.75, 1, 1.35, 1.75].map((mult) => {
                const u = Math.max(1, Math.round(baseUnits * mult));
                return {
                  units: u,
                  cost: fCosts + u * cPrice,
                  rev: u * sPrice,
                  isBE: mult === 1,
                };
              });
              const maxVal = Math.max(1, ...steps.map((st) => Math.max(st.cost, st.rev)));
              return (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "10px", alignItems: "end", height: "128px", paddingTop: "14px" }}>
                  {steps.map((st) => {
                    const cH = Math.max(8, Math.round((st.cost / maxVal) * 86));
                    const rH = Math.max(8, Math.round((st.rev / maxVal) * 86));
                    return (
                      <div key={st.units} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
                        <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", height: "90px" }}>
                          <div
                            title={`Cost: ₹${st.cost.toLocaleString("en-IN")}`}
                            style={{ width: "13px", height: `${cH}px`, background: "#d9536f", borderRadius: "4px 4px 0 0", transition: "height 0.25s ease" }}
                          />
                          <div
                            title={`Revenue: ₹${st.rev.toLocaleString("en-IN")}`}
                            style={{ width: "13px", height: `${rH}px`, background: "#16a34a", borderRadius: "4px 4px 0 0", transition: "height 0.25s ease" }}
                          />
                        </div>
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: st.isBE ? 700 : 600,
                            color: st.isBE ? "#78364b" : "#66585c",
                            background: st.isBE ? "#f6dba7" : "transparent",
                            padding: st.isBE ? "1px 6px" : "0",
                            borderRadius: "999px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {st.units}u{st.isBE ? " ★" : ""}
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>

          <button
            type="button"
            disabled={sending}
            onClick={handleImproveMarginAi}
            style={{
              background: "#78364b",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px 20px",
              fontSize: "0.92rem",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)",
            }}
          >
            {sending ? "Asking Pathwise AI..." : "Ask Pathwise AI How to Improve This Margin →"}
          </button>
        </div>
      )}
    </div>
  );
}

/* INTERACTIVE SELF-DEVELOPMENT TOOL WIDGETS */
function SelfDevInteractiveToolCard({ tool, onGenerate, sending, onSwitchBack }) {
  const [wakeTime, setWakeTime] = useState("07:00 AM");
  const [sleepTime, setSleepTime] = useState("11:00 PM");
  const [focusAreas, setFocusAreas] = useState(["Study Consistency", "Mindful Breaks"]);
  const [dailyHours, setDailyHours] = useState(3);
  const [habitNote, setHabitNote] = useState("");

  const [stressLevel, setStressLevel] = useState(7);
  const [worriedThought, setWorriedThought] = useState("");
  const [thoughtType, setThoughtType] = useState("Assumption / What-if worry");

  const [confidenceGoal, setConfidenceGoal] = useState("");
  const [timeline, setTimeline] = useState("14 Days");
  const [confidenceScore, setConfidenceScore] = useState(2);

  const toggleFocus = (area) => {
    setFocusAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  };

  const handleRunHabitTool = (e) => {
    e.preventDefault();
    const areas = focusAreas.length > 0 ? focusAreas.join(", ") : "General Daily Discipline";
    const extra = habitNote.trim() ? ` Specific challenge: ${habitNote.trim()}.` : "";
    onGenerate(
      `[Interactive Tool: Daily Habit & Routine Builder]\nWake-up Time: ${wakeTime} | Sleep Time: ${sleepTime}\nFocus Habits: ${areas}\nDedicated Daily Focus Hours: ${dailyHours} hrs/day.${extra}\nPlease generate a realistic morning-to-night time-blocked daily routine and add actionable daily habits to my Start-to-End Action Plan roadmap.`
    );
  };

  const handleRunMindsetTool = (e) => {
    e.preventDefault();
    const thought = worriedThought.trim() || "Feeling overwhelmed and overthinking about upcoming responsibilities.";
    onGenerate(
      `[Interactive Tool: Mindset & Overthinking Reframer]\nCurrent Stress / Overthinking Level: ${stressLevel}/10\nThought Classification: ${thoughtType}\nWhat's on my mind: "${thought}"\nPlease help me reframe this thought calmly using CBT principles, give an immediate 5-minute grounding exercise, and add calming action steps to my roadmap.`
    );
  };

  const handleRunConfidenceTool = (e) => {
    e.preventDefault();
    const goal = confidenceGoal.trim() || "Speaking confidently and overcoming self-doubt";
    onGenerate(
      `[Interactive Tool: Confidence & Goal Milestone Planner]\nTarget Goal: ${goal}\nTarget Timeline: ${timeline}\nCurrent Confidence Level: ${confidenceScore}/5\nPlease break this down into small, achievable milestones for ${timeline} with practical confidence exercises and add them to my Start-to-End Action Plan.`
    );
  };

  return (
    <div
      style={{
        maxWidth: "880px",
        width: "100%",
        margin: "8px auto",
        background: "#ffffff",
        border: "1.5px solid rgba(120, 54, 75, 0.2)",
        borderRadius: "22px",
        padding: "28px 32px",
        textAlign: "left",
        boxShadow: "0 16px 38px rgba(120, 54, 75, 0.1)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "18px" }}>
        <div>
          <span
            style={{
              display: "inline-block",
              background: "#f6eaed",
              color: "#78364b",
              border: "1px solid rgba(120, 54, 75, 0.22)",
              borderRadius: "999px",
              padding: "3px 11px",
              fontSize: "0.72rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "6px",
            }}
          >
            Interactive Self-Development Tool
          </span>
          <h3 style={{ margin: 0, fontSize: "1.4rem", color: "#4b1d2c", fontWeight: 700 }}>
            {tool.shortName}
          </h3>
          <p style={{ margin: "3px 0 0", fontSize: "0.88rem", color: "#66585c" }}>
            {tool.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchBack}
          style={{
            background: "#fdf7f8",
            border: "1px solid rgba(120, 54, 75, 0.22)",
            color: "#78364b",
            borderRadius: "999px",
            padding: "7px 15px",
            fontSize: "0.8rem",
            fontWeight: 600,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          ← Back to Chat
        </button>
      </div>

      {tool.id === "habit_builder" && (
        <form onSubmit={handleRunHabitTool} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "5px" }}>
                Wake-Up Time
              </label>
              <select
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                style={{ width: "100%", padding: "10px 12px", borderRadius: "12px", border: "1px solid rgba(120, 54, 75, 0.25)", background: "#fcf9fa", fontSize: "0.88rem", color: "#2b2124" }}
              >
                <option>05:30 AM</option>
                <option>06:30 AM</option>
                <option>07:00 AM</option>
                <option>08:00 AM</option>
                <option>09:00 AM</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "5px" }}>
                Target Sleep Time
              </label>
              <select
                value={sleepTime}
                onChange={(e) => setSleepTime(e.target.value)}
                style={{ width: "100%", padding: "10px 12px", borderRadius: "12px", border: "1px solid rgba(120, 54, 75, 0.25)", background: "#fcf9fa", fontSize: "0.88rem", color: "#2b2124" }}
              >
                <option>10:00 PM</option>
                <option>11:00 PM</option>
                <option>11:30 PM</option>
                <option>12:00 AM</option>
                <option>01:00 AM</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "7px" }}>
              Select Focus Habits (Pick 1 or more)
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {HABIT_FOCUS_AREAS.map((area) => {
                const active = focusAreas.includes(area);
                return (
                  <button
                    type="button"
                    key={area}
                    onClick={() => toggleFocus(area)}
                    style={{
                      padding: "7px 13px",
                      borderRadius: "999px",
                      fontSize: "0.81rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      background: active ? "#78364b" : "#fdf7f8",
                      color: active ? "#fff" : "#4b1d2c",
                      border: active ? "1px solid #78364b" : "1px solid rgba(120, 54, 75, 0.22)",
                    }}
                  >
                    {active ? `✓ ${area}` : area}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "4px" }}>
              <span>Dedicated Focus Hours / Day</span>
              <span style={{ color: "#78364b" }}>{dailyHours} Hours</span>
            </div>
            <input type="range" min="1" max="8" value={dailyHours} onChange={(e) => setDailyHours(Number(e.target.value))} style={{ width: "100%", accentColor: "#78364b", cursor: "pointer" }} />
          </div>

          <input
            type="text"
            value={habitNote}
            onChange={(e) => setHabitNote(e.target.value)}
            placeholder="Optional: e.g., Subah uthne mein alas aata hai ya phone distraction zyada hai..."
            style={{ width: "100%", padding: "11px 14px", borderRadius: "12px", border: "1px solid rgba(120, 54, 75, 0.24)", background: "#fcf9fa", fontSize: "0.88rem", boxSizing: "border-box" }}
          />

          <button type="submit" disabled={sending} style={{ background: "#78364b", color: "#fff", border: "none", borderRadius: "12px", padding: "12px 20px", fontSize: "0.92rem", fontWeight: 600, cursor: "pointer", boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)" }}>
            {sending ? "Building Routine..." : "Generate My Routine & Add to Roadmap →"}
          </button>
        </form>
      )}

      {tool.id === "mindset_reframer" && (
        <form onSubmit={handleRunMindsetTool} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "4px" }}>
              <span>Current Stress / Overthinking Level</span>
              <span style={{ color: "#78364b" }}>{stressLevel} / 10</span>
            </div>
            <input type="range" min="1" max="10" value={stressLevel} onChange={(e) => setStressLevel(Number(e.target.value))} style={{ width: "100%", accentColor: "#78364b", cursor: "pointer" }} />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "6px" }}>
              What thought is bothering you right now?
            </label>
            <textarea
              rows={3}
              required
              value={worriedThought}
              onChange={(e) => setWorriedThought(e.target.value)}
              placeholder="e.g., Mujhe lag raha hai ki main exams ya future goals mein peeche reh jaungi..."
              style={{ width: "100%", padding: "11px 14px", borderRadius: "12px", border: "1px solid rgba(120, 54, 75, 0.24)", background: "#fcf9fa", fontSize: "0.88rem", fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "6px" }}>
              Is this thought a proven fact or a fear/assumption?
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {["Assumption / What-if worry", "Past regret / Emotional hurt", "Confirmed fact I need to solve"].map((opt) => {
                const active = thoughtType === opt;
                return (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setThoughtType(opt)}
                    style={{
                      padding: "7px 13px",
                      borderRadius: "999px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      background: active ? "#78364b" : "#fdf7f8",
                      color: active ? "#fff" : "#4b1d2c",
                      border: active ? "1px solid #78364b" : "1px solid rgba(120, 54, 75, 0.22)",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <button type="submit" disabled={sending} style={{ background: "#78364b", color: "#fff", border: "none", borderRadius: "12px", padding: "12px 20px", fontSize: "0.92rem", fontWeight: 600, cursor: "pointer", boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)" }}>
            {sending ? "Reframing..." : "Reframe Thought & Calm My Mind →"}
          </button>
        </form>
      )}

      {tool.id === "confidence_planner" && (
        <form onSubmit={handleRunConfidenceTool} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "6px" }}>
              What skill or confidence goal do you want to master?
            </label>
            <input
              type="text"
              required
              value={confidenceGoal}
              onChange={(e) => setConfidenceGoal(e.target.value)}
              placeholder="e.g., Stage/presentation confidence, interview speaking, or overcoming self-doubt..."
              style={{ width: "100%", padding: "11px 14px", borderRadius: "12px", border: "1px solid rgba(120, 54, 75, 0.24)", background: "#fcf9fa", fontSize: "0.88rem", boxSizing: "border-box" }}
            />
          </div>

          <div className="pw-tool-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", alignItems: "center" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "6px" }}>
                Target Timeline
              </label>
              <div style={{ display: "flex", gap: "6px" }}>
                {["7 Days", "14 Days", "30 Days"].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTimeline(t)}
                    style={{
                      flex: 1,
                      padding: "8px 6px",
                      borderRadius: "10px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      background: timeline === t ? "#78364b" : "#fdf7f8",
                      color: timeline === t ? "#fff" : "#4b1d2c",
                      border: timeline === t ? "1px solid #78364b" : "1px solid rgba(120, 54, 75, 0.22)",
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#4b1d2c", marginBottom: "6px" }}>
                Current Confidence (1–5)
              </label>
              <div style={{ display: "flex", gap: "6px" }}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    type="button"
                    key={num}
                    onClick={() => setConfidenceScore(num)}
                    style={{
                      flex: 1,
                      padding: "8px 0",
                      borderRadius: "10px",
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      background: confidenceScore === num ? "#78364b" : "#fdf7f8",
                      color: confidenceScore === num ? "#fff" : "#4b1d2c",
                      border: confidenceScore === num ? "1px solid #78364b" : "1px solid rgba(120, 54, 75, 0.22)",
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button type="submit" disabled={sending} style={{ background: "#78364b", color: "#fff", border: "none", borderRadius: "12px", padding: "12px 20px", fontSize: "0.92rem", fontWeight: 600, cursor: "pointer", boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)" }}>
            {sending ? "Building Milestones..." : "Build My Confidence Action Plan →"}
          </button>
        </form>
      )}
    </div>
  );
}

const SERVICES = [
  {
    id: "career",
    icon: "cap",
    title: "Student Counselling & Academic Support",
    text: "Clear direction for school and college students—with Stream & Career Finder, Aptitude & IQ Test, and Exam & Study Planner.",
    points: [
      "1-on-1 Live AI Avatar & voice counselling",
      "Stream & Career Finder + Aptitude & IQ Test",
      "Exam & Study Planner that fits your week",
    ],
  },
  {
    id: "business",
    icon: "chart",
    title: "Business Counselling & Growth Guidance",
    text: "Practical advice for founders—with Strategy Builder, Market Analyzer, Stock Manager, Roleplay Simulator & Break-Even Calc.",
    points: [
      "Business Strategy Builder & Market Analyzer",
      "Stock Manager, Scenario Roleplay & Break-Even Calc",
      "1-on-1 Live AI Avatar strategy sessions",
    ],
  },
  {
    id: "self_dev",
    icon: "leaf",
    title: "Self-Development & Life Guidance",
    text: "Build habits, confidence and calm focus with interactive Habit Builder, Mindset Reframer & Confidence Planner tools.",
    points: [
      "Daily Habit & Routine Builder tool",
      "Mindset & Overthinking CBT Reframer",
      "Confidence & Goal Milestone Planner",
    ],
  },
];

const COUNSELOR_META = {
  career: {
    name: "Student Counselling",
    subtitle: "1-on-1 Interactive Counselling • Powered by Pathwise AI",
    placeholder: "e.g., Mujhe B.Sc. IT ke baad sahi career path aur study plan banana hai...",
    welcome: "Hi! I am your Pathwise Career Counselor. Pick any of the 3 Student Tools on the left—or tell me which class/degree you are pursuing!",
    starters: [
      "I just passed 12th, what should I take?",
      "Suggest online courses to improve coding skills",
      "Help me find a career matching my strengths",
    ],
  },
  business: {
    name: "Business Counselling",
    subtitle: "1-on-1 Interactive Counselling • Powered by Pathwise AI",
    placeholder: "e.g., Mujhe local market mein apna shop ya online business setup karna hai...",
    welcome: "Welcome! I am your Pathwise Business Mentor. Pick any of the 5 Business Tools on the left—or tell me what kind of business you want to start or grow!",
    starters: [
      "Build a complete business strategy for my idea",
      "Analyze competitors and market demand in my niche",
      "Practice handling a tough customer discount objection",
    ],
  },
  self_dev: {
    name: "Self-Development Counselling",
    subtitle: "1-on-1 Habits, Confidence & Personal Growth Roadmap",
    placeholder: "e.g., Mujhe daily study consistency aur exam stress control karne ka plan chahiye...",
    welcome: "Hello! I am your Pathwise Self-Development Coach. Pick one of the 3 interactive Self-Development Tools on the left—or tell me what you want to improve today!",
    starters: [
      "I want better daily study habits",
      "I overthink before exams, help me",
      "How can I build more confidence?",
    ],
  },
};

const CHECKIN_MOODS = [
  { id: "calm", emoji: "😊", label: "Calm & Focused" },
  { id: "confused", emoji: "🤔", label: "Confused / Need Clarity" },
  { id: "stressed", emoji: "😟", label: "Stressed / Overwhelmed" },
  { id: "motivated", emoji: "🚀", label: "Motivated & Ready" },
];

const STEPS = [
  { title: "Create your account", text: "Sign up in a minute. Your profile stays private and only you decide what to share." },
  { title: "Tell us your goals", text: "Answer a few simple questions about where you are and where you want to be." },
  { title: "Talk 1-on-1 with Ava or Ethan", text: "Speak face-to-face with our Live AI Avatar Mentors or use specialized Student, Business & Self-Development tools." },
  { title: "Grow and track", text: "Set small goals, tick them off in your live roadmap, and watch your progress build." },
];

const WHY = [
  { icon: "spark", title: "1-on-1 Live AI Avatar Mentors", text: "Choose between Ava or Ethan for natural, face-to-face voice conversations whenever you need clarity." },
  { icon: "shield", title: "Private by design", text: "Your notes, uploads and counseling sessions are protected and visible only to you." },
  { icon: "heart", title: "Warm and judgement-free", text: "A calm, empathetic space to ask anything, whatever stage of life you are at." },
  { icon: "users", title: "Made for real life", text: "One welcoming space for academics, business tools and personal growth." },
];

const GOALS = ["Update my study plan", "Talk 1-on-1 with Live AI Avatar", "Take a 10-minute mindful break"];

const HERO_STAGES = [
  {
    title: "Where you are now",
    desc: "Share your goals, worries and strengths in a short, private intake.",
  },
  {
    title: "1-on-1 Live AI Avatar",
    desc: "Talk face-to-face with Ava or Ethan or chat at your own pace.",
  },
  {
    title: "Steady, visible growth",
    desc: "Track small milestones one day at a time with calm, ongoing support.",
  },
];

/* PLACEHOLDER DATA FOR 4 TEAM MEMBERS ON ABOUT US PAGE */
const TEAM_MEMBERS = [
  {
    id: 1,
    initials: "TM",
    name: "Team Member 1 (Lead)",
    role: "Co-Founder & Product Lead",
    email: "member1@pathwise.example",
    bio: "Leading product vision, AI counseling workflows, and user experience so every learner and founder gets clear, structured guidance.",
  },
  {
    id: 2,
    initials: "TM",
    name: "Team Member 2",
    role: "AI & Backend Architect",
    email: "member2@pathwise.example",
    bio: "Building intelligent counseling models, session memory, and business planning tools that turn complex questions into actionable roadmaps.",
  },
  {
    id: 3,
    initials: "TM",
    name: "Team Member 3",
    role: "Frontend & UI/UX Designer",
    email: "member3@pathwise.example",
    bio: "Designing warm, accessible interfaces and interactive progress trackers that keep personal growth calm and motivating.",
  },
  {
    id: 4,
    initials: "TM",
    name: "Team Member 4",
    role: "Research & Content Strategist",
    email: "member4@pathwise.example",
    bio: "Crafting academic frameworks, business strategy templates, and self-development exercises tailored for real-world milestones.",
  },
];

function Navbar({
  onAuth,
  user,
  onLogout,
  view,
  setView,
  onOpenChat,
  onEnterDemo,
  onOpenPalette,
  onOpenPage,
  xp,
  streak,
  theme,
  onToggleTheme,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 20);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  const navHomeSection = (id) => {
    setDrawerOpen(false);
    if (view !== "home") {
      setView("home");
      setTimeout(() => go(id), 100);
    } else {
      go(id);
    }
  };

  const navigatePage = (pageName) => {
    setDrawerOpen(false);
    onOpenPage(pageName);
  };

  const handleAiGuideClick = () => {
    setDrawerOpen(false);
    if (user) {
      onOpenChat("career");
    } else {
      onEnterDemo("career");
    }
  };

  const firstName = (user?.full_name || user?.email || "Guest").trim().split(/\s+/)[0];
  const userInitial = firstName.charAt(0).toUpperCase();
  const levelName = getLevelFromXp(xp);
  const xpProgress = Math.min(100, Math.round(((xp % 200) / 200) * 100));

  const navBtnStyle = (isActive) => ({
    display: "inline-flex",
    alignItems: "center",
    height: "36px",
    padding: "0 10px",
    borderRadius: "999px",
    fontWeight: isActive ? 700 : 500,
    fontSize: "0.9rem",
    color: isActive ? "#78364b" : undefined,
    background: isActive ? "rgba(120, 54, 75, 0.09)" : "transparent",
    whiteSpace: "nowrap",
    border: "none",
    cursor: "pointer",
  });

  return (
    <>
      <header className={`nav pw-main-nav ${solid || view !== "home" ? "solid" : ""}`}>
        <div
          className="wrap nav-in pw-nav-layout"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            minHeight: "66px",
          }}
        >
          {/* Left: Brand Logo */}
          <button
            className="logo"
            onClick={() => navHomeSection("home")}
            style={{ whiteSpace: "nowrap", flexShrink: 0, marginRight: "8px" }}
          >
            <span className="logo-mark"><Icon name="spark" /></span>
            Pathwise
          </button>

          {/* Center: Clean 5-Link Single-Line Navigation */}
          <nav
            className="pw-hide-mobile"
            aria-label="Main"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              flexWrap: "nowrap",
            }}
          >
            <button onClick={() => navHomeSection("home")} style={navBtnStyle(view === "home")}>
              Home
            </button>
            <button onClick={() => navigatePage("about")} style={navBtnStyle(view === "about")}>
              About
            </button>
            <button onClick={() => navHomeSection("services")} style={navBtnStyle(view === "service-detail")}>
              Services
            </button>
            <button onClick={() => navigatePage("mentors")} style={navBtnStyle(view === "mentors")}>
              Mentors
            </button>
            <button onClick={() => navigatePage("resources")} style={navBtnStyle(view === "resources")}>
              Resources
            </button>
          </nav>

          {/* Right: Compact Search + Profile Pill / Auth + Slide-Out Drawer Trigger */}
          <div className="pw-nav-actions" style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
            <button
              type="button"
              className="pw-nav-search"
              onClick={onOpenPalette}
              aria-label="Search Pathwise"
              title="Quick Command Search (Ctrl+K)"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                height: "36px",
                padding: "0 12px",
                borderRadius: "999px",
                border: "1px solid rgba(120, 54, 75, 0.22)",
                background: "#fdf7f8",
                color: "#78364b",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <span className="pw-nav-search-shortcut">⌘K</span>
              <span className="pw-nav-search-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg></span>
              <span className="pw-hide-mobile">Search</span>
            </button>

            {user ? (
              <button
                type="button"
                className="pw-nav-profile"
                onClick={() => setDrawerOpen(true)}
                title="Open Dashboard Drawer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(120, 54, 75, 0.1)",
                  border: "1px solid rgba(120, 54, 75, 0.24)",
                  borderRadius: "999px",
                  padding: "4px 12px 4px 4px",
                  fontWeight: 600,
                  fontSize: "0.86rem",
                  color: "#78364b",
                  height: "36px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "#78364b",
                    color: "#fff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {userInitial}
                </span>
                <span>{firstName}</span>
                <span style={{ fontSize: "0.7rem", opacity: 0.75 }}>▾</span>
              </button>
            ) : (
              <div className="pw-hide-mobile" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => onEnterDemo("career")}
                  style={{
                    background: "#f6dba7",
                    color: "#4b1d2c",
                    border: "1px solid #e2be84",
                    borderRadius: "999px",
                    padding: "7px 13px",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    height: "36px",
                  }}
                >
                  Try Demo ✨
                </button>
                <button
                  className="btn ghost"
                  style={{ height: "36px", padding: "0 14px", whiteSpace: "nowrap" }}
                  onClick={() => onAuth("login")}
                >
                  Login
                </button>
              </div>
            )}

            <button
              type="button"
              className="pw-nav-menu"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-label="Open menu drawer"
              title="Menu & Settings"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                border: "1px solid rgba(120, 54, 75, 0.22)",
                background: "#fff",
                color: "#78364b",
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <span style={{ width: "16px", height: "2px", background: "#78364b", borderRadius: "2px" }} />
              <span style={{ width: "16px", height: "2px", background: "#78364b", borderRadius: "2px" }} />
              <span style={{ width: "16px", height: "2px", background: "#78364b", borderRadius: "2px" }} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Glassmorphic Right Drawer */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(38, 12, 22, 0.45)",
            backdropFilter: "blur(4px)",
            zIndex: 9998,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <aside
            className="pw-nav-drawer"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "320px",
              maxWidth: "88vw",
              height: "100%",
              background: theme === "dark" ? "#2e111b" : "#fcf8f6",
              color: theme === "dark" ? "#f8ecef" : "#2b2124",
              borderLeft: "1px solid rgba(120, 54, 75, 0.22)",
              boxShadow: "-16px 0 42px rgba(43, 14, 24, 0.24)",
              padding: "22px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflowY: "auto",
            }}
          >
            <div>
              {/* Drawer Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: "#78364b",
                      color: "#fff",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                    }}
                  >
                    {userInitial}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.96rem" }}>
                      {user ? `${firstName}'s Dashboard` : "Welcome to Pathwise"}
                    </div>
                    <div style={{ fontSize: "0.74rem", opacity: 0.78 }}>{levelName}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "8px",
                    border: "1px solid rgba(120, 54, 75, 0.2)",
                    background: "transparent",
                    color: "inherit",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Streak & XP Progress Card */}
              <div
                style={{
                  background: theme === "dark" ? "#3b1723" : "#fff",
                  border: "1px solid rgba(120, 54, 75, 0.16)",
                  borderRadius: "16px",
                  padding: "14px",
                  marginBottom: "18px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <span
                    style={{
                      background: "#f6dba7",
                      color: "#4b1d2c",
                      padding: "3px 10px",
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    🔥 {streak}-Day Streak
                  </span>
                  <span style={{ fontWeight: 700, fontSize: "0.86rem", color: theme === "dark" ? "#f6dba7" : "#78364b" }}>
                    ⚡ {xp} XP
                  </span>
                </div>
                <div style={{ height: "7px", borderRadius: "999px", background: "rgba(120, 54, 75, 0.14)", overflow: "hidden", marginBottom: "6px" }}>
                  <div style={{ width: `${xpProgress}%`, height: "100%", background: "linear-gradient(90deg, #78364b, #d8a657)", borderRadius: "999px" }} />
                </div>
                <div style={{ fontSize: "0.72rem", opacity: 0.75 }}>{xp % 200} / 200 XP to next milestone</div>
              </div>

              {/* Quick Navigation Links */}
              <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.65, marginBottom: "8px" }}>
                Explore Pages
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "18px" }}>
                {[
                  { label: "🏠 Home", active: view === "home", action: () => navHomeSection("home") },
                  { label: "🧭 About & Mission", active: view === "about", action: () => navigatePage("about") },
                  { label: "🛠️ Services & Tools", active: view === "service-detail", action: () => navigatePage("service-detail") },
                  { label: "🎙️ Live Mentors (Ava & Ethan)", active: view === "mentors", action: () => navigatePage("mentors") },
                  { label: "📚 Resources & Playbooks", active: view === "resources", action: () => navigatePage("resources") },
                  { label: "⭐ User Reviews", active: view === "reviews", action: () => navigatePage("reviews") },
                  { label: "❓ FAQs", active: view === "faqs", action: () => navigatePage("faqs") },
                  { label: "💎 Plans & Pricing", active: view === "plans", action: () => navigatePage("plans") },
                  { label: "✨ Open AI Counselor", active: false, action: handleAiGuideClick },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: "11px",
                      border: "none",
                      background: item.active ? "rgba(120, 54, 75, 0.14)" : "transparent",
                      color: "inherit",
                      fontWeight: item.active ? 700 : 500,
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                  </button>
                ))}
                {user && (
                  <button
                    type="button"
                    onClick={() => navigatePage("profile")}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: "11px",
                      border: "none",
                      background: view === "profile" ? "rgba(120, 54, 75, 0.14)" : "transparent",
                      color: "inherit",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  >
                    ⚙️ Profile & Settings
                  </button>
                )}
              </div>

              {/* Preferences */}
              <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.65, marginBottom: "8px" }}>
                Preferences
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    borderRadius: "11px",
                    border: "1px solid rgba(120, 54, 75, 0.18)",
                    background: "transparent",
                    color: "inherit",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <span>{theme === "dark" ? "☀️ Warm Cream Mode" : "🌙 Midnight Burgundy"}</span>
                  <span style={{ fontSize: "0.75rem", opacity: 0.75 }}>Switch</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setDrawerOpen(false); onOpenPalette(); }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    borderRadius: "11px",
                    border: "1px solid rgba(120, 54, 75, 0.18)",
                    background: "transparent",
                    color: "inherit",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <span>⌘K Command Search</span>
                  <span style={{ fontSize: "0.75rem", opacity: 0.75 }}>Open</span>
                </button>
              </div>
            </div>

            {/* Footer Actions */}
            <div style={{ paddingTop: "16px", borderTop: "1px solid rgba(120, 54, 75, 0.15)", display: "flex", flexDirection: "column", gap: "8px" }}>
              {user ? (
                <button
                  type="button"
                  onClick={() => { setDrawerOpen(false); onLogout(); }}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    border: "1px solid rgba(120, 54, 75, 0.25)",
                    background: "#78364b",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: "0.88rem",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              ) : (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => { setDrawerOpen(false); onAuth("login"); }}
                    style={{
                      flex: 1,
                      padding: "10px",
                      borderRadius: "12px",
                      border: "1px solid rgba(120, 54, 75, 0.25)",
                      background: "transparent",
                      color: "inherit",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => { setDrawerOpen(false); onAuth("signup"); }}
                    style={{
                      flex: 1,
                      padding: "10px",
                      borderRadius: "12px",
                      border: "none",
                      background: "#78364b",
                      color: "#fff",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

/* DEDICATED ABOUT US PAGE WITH 4 TEAM MEMBER CARDS */
function AboutUsPage({ onBackHome, onOpenChat, onAuth, user }) {
  return (
    <main style={{ paddingTop: "92px", background: "#fbf5f6", minHeight: "100vh" }}>
      <section
        style={{
          background: "linear-gradient(145deg, #4b1d2c 0%, #682a3e 55%, #843d54 100%)",
          color: "#fff8f9",
          padding: "56px 0 64px",
          borderBottom: "1px solid rgba(248, 227, 186, 0.25)",
        }}
      >
        <div className="wrap" style={{ textAlign: "left" }}>
          <button
            type="button"
            onClick={onBackHome}
            style={{
              background: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(248, 227, 186, 0.35)",
              color: "#f8e3ba",
              borderRadius: "999px",
              padding: "6px 15px",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer",
              marginBottom: "18px",
            }}
          >
            ← Back to Home
          </button>

          <span
            style={{
              display: "block",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#f6dba7",
              marginBottom: "8px",
            }}
          >
            About Pathwise
          </span>

          <h1
            style={{
              margin: "0 0 16px",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.15,
              color: "#ffffff",
              maxWidth: "780px",
            }}
          >
            Empowering students, founders, and everyday learners to find clarity.
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: "1.05rem",
              lineHeight: 1.65,
              color: "rgba(255, 242, 245, 0.88)",
              maxWidth: "720px",
            }}
          >
            Pathwise combines 1-on-1 Live AI Avatar mentoring, specialized student, business & self-development tools, and interactive progress roadmaps into one warm, judgement-free platform built for real-world decisions.
          </p>
        </div>
      </section>

      <section style={{ padding: "48px 0 24px" }}>
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "22px",
            textAlign: "left",
          }}
        >
          <div
            style={{
              background: "#ffffff",
              border: "1px solid rgba(120, 54, 75, 0.15)",
              borderRadius: "20px",
              padding: "24px 26px",
              boxShadow: "0 12px 28px rgba(120, 54, 75, 0.07)",
            }}
          >
            <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#78364b" }}>
              Our Mission
            </span>
            <h3 style={{ margin: "6px 0 10px", fontSize: "1.25rem", color: "#4b1d2c" }}>
              Accessible, Personalized Mentorship
            </h3>
            <p style={{ margin: 0, fontSize: "0.94rem", color: "#57484c", lineHeight: 1.6 }}>
              Whether you are choosing a college degree, launching a small business, or building daily study discipline, we believe structured guidance should always be within reach.
            </p>
          </div>

          <div
            style={{
              background: "#ffffff",
              border: "1px solid rgba(120, 54, 75, 0.15)",
              borderRadius: "20px",
              padding: "24px 26px",
              boxShadow: "0 12px 28px rgba(120, 54, 75, 0.07)",
            }}
          >
            <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#78364b" }}>
              How We Build
            </span>
            <h3 style={{ margin: "6px 0 10px", fontSize: "1.25rem", color: "#4b1d2c" }}>
              Actionable Tools Over Generic Advice
            </h3>
            <p style={{ margin: 0, fontSize: "0.94rem", color: "#57484c", lineHeight: 1.6 }}>
              Every conversation generates live action steps, business strategy plans, and trackable milestones so you leave every session knowing your exact next move.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "36px 0 68px" }}>
        <div className="wrap">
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
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 245px), 1fr))",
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
    return () => { ignore = true; };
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
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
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

        {/* 7-Day Mood & Productivity Analytics Chart */}
        <div style={{ background: "#fcf7f8", border: "1px solid rgba(120, 54, 75, 0.14)", borderRadius: "16px", padding: "18px 20px", marginBottom: "20px", textAlign: "left" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
            <div>
              <h3 style={{ margin: 0, fontSize: "1.02rem", color: "#78364b" }}>7-Day Mood & Productivity Trend</h3>
              <span style={{ fontSize: "0.78rem", color: "#66585c" }}>Tracks your check-ins, focus sessions & completed milestones</span>
            </div>
            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "4px 10px", borderRadius: "999px" }}>
              Active Streak: {streak} Days
            </span>
          </div>
          <div className="pw-profile-week-chart" style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "10px", alignItems: "end", height: "110px", paddingTop: "8px" }}>
            {[
              { day: "Mon", val: 45 },
              { day: "Tue", val: 62 },
              { day: "Wed", val: 58 },
              { day: "Thu", val: 75 },
              { day: "Fri", val: 82 },
              { day: "Sat", val: 70 },
              { day: "Today", val: Math.min(100, Math.max(40, completionPct || 86)) },
            ].map((d, idx) => (
              <div key={d.day} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                <div
                  title={`${d.day}: ${d.val}% focus`}
                  style={{
                    width: "100%",
                    maxWidth: "34px",
                    height: `${Math.round((d.val / 100) * 76)}px`,
                    borderRadius: "8px 8px 4px 4px",
                    background: idx === 6 ? "linear-gradient(180deg, #e5b869, #78364b)" : "linear-gradient(180deg, #9b5167, #78364b)",
                  }}
                />
                <span style={{ fontSize: "0.73rem", fontWeight: idx === 6 ? 700 : 600, color: idx === 6 ? "#78364b" : "#66585c" }}>{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pw-profile-two-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "18px", textAlign: "left" }}>
          <div style={{ background: "#faf4f4", border: "1px solid rgba(120, 54, 75, 0.1)", borderRadius: "16px", padding: "18px" }}>
            <h3 style={{ margin: "0 0 12px", fontSize: "1.05rem", color: "#78364b" }}>Sessions by Counselor</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Student & Career Guidance</span>
                <strong>{stats.byCategory.career}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Business Guidance</span>
                <strong>{stats.byCategory.business}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Self-Development</span>
                <strong>{stats.byCategory.self_dev}</strong>
              </div>
            </div>
          </div>

          <div style={{ background: "#faf4f4", border: "1px solid rgba(120, 54, 75, 0.1)", borderRadius: "16px", padding: "18px" }}>
            <h3 style={{ margin: "0 0 12px", fontSize: "1.05rem", color: "#78364b" }}>Recent Activity</h3>
            {stats.recentSessions.length === 0 ? (
              <p style={{ margin: 0, fontSize: "0.86rem", color: "#66585c" }}>
                No sessions yet. Start chatting with a counselor to build your history!
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {stats.recentSessions.map((s) => (
                  <div
                    key={s.session_id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: "#fff",
                      border: "1px solid rgba(120, 54, 75, 0.1)",
                      borderRadius: "10px",
                      padding: "8px 12px",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span style={{ fontWeight: 500, color: "#2b2124", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "200px" }}>
                      {s.title}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "#66585c" }}>{s.catLabel}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Mobile-only persistent workspace navigation; desktop controls stay unchanged. */
function MobileWorkspaceHeader({
  toolActive, title, mobileTab, onTab, roadmapCount, counsellingMode, onMode,
  drawerOpen, onDrawer, onBack, theme, onToggleTheme, mentorLang, onLanguage,
  onOpenPalette, onSummary, pomoMin, pomoSec, pomoRunning, onTimerToggle, onTimerReset,
}) {
  const optionsRef = useRef(null);
  const closeOptions = () => { if (optionsRef.current) optionsRef.current.open = false; };
  const selectTab = (tab) => { closeOptions(); onTab(tab); };
  return (
    <header className="pw-workspace-mobile-header">
      <div className="pw-workspace-mobile-top">
        <button type="button" className="pw-mobile-icon-button" onClick={onBack} aria-label={toolActive ? "Back to chat" : "Back to Pathwise"}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <div className="pw-workspace-mobile-brand">
          <span><span className="logo-mark"><Icon name="spark" /></span>Pathwise</span>
          <small title={title}>{title}</small>
        </div>
        <button type="button" className="pw-mobile-icon-button" aria-label={drawerOpen ? "Close chat history and tools" : "Open chat history and tools"} aria-expanded={drawerOpen} onClick={onDrawer}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>
      {!toolActive && (
        <div className="pw-workspace-mobile-tabs" role="group" aria-label="Workspace view">
          <button type="button" aria-pressed={mobileTab === "chat"} onClick={() => selectTab("chat")}>Chat</button>
          <button type="button" aria-pressed={mobileTab === "roadmap"} onClick={() => selectTab("roadmap")}>Roadmap{roadmapCount > 0 ? ` (${roadmapCount})` : ""}</button>
        </div>
      )}
      <div className="pw-workspace-mobile-controls">
        {!toolActive && mobileTab === "chat" && (
          <div className="pw-mobile-mode-switch" role="group" aria-label="Counselling mode">
            <button type="button" aria-pressed={counsellingMode === "text"} onClick={() => onMode("text")}>Text</button>
            <button type="button" aria-pressed={counsellingMode === "avatar"} onClick={() => onMode("avatar")}>Voice mentor</button>
          </div>
        )}
        <details className="pw-workspace-mobile-options" ref={optionsRef}>
          <summary aria-label="Session settings">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>
            <span>Options</span>
          </summary>
          <div className="pw-workspace-mobile-option-panel">
            {!toolActive && (
              <>
                <span className="pw-mobile-option-label">Mentor language</span>
                <div className="pw-mobile-mode-switch" role="group" aria-label="Mentor language">
                  {["English", "Hinglish"].map((lang) => (
                    <button key={lang} type="button" aria-pressed={mentorLang === lang} onClick={() => onLanguage(lang)}>{lang}</button>
                  ))}
                </div>
                <button type="button" onClick={() => { closeOptions(); onSummary(); }}>Session summary</button>
              </>
            )}
            <div className="pw-mobile-timer">
              <span>Focus timer · {pomoMin}:{pomoSec}</span>
              <button type="button" onClick={onTimerToggle} aria-label={pomoRunning ? "Pause timer" : "Start timer"}>{pomoRunning ? "Pause" : "Start"}</button>
              <button type="button" onClick={onTimerReset}>Reset</button>
            </div>
            <button type="button" onClick={() => { closeOptions(); onOpenPalette(); }}>Search tools</button>
            <button type="button" onClick={() => { closeOptions(); onToggleTheme(); }}>{theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}</button>
          </div>
        </details>
      </div>
    </header>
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
  xp = 120,
  streak = 1,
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
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoMode, setPomoMode] = useState("focus");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [customStepText, setCustomStepText] = useState("");
  const [customStepPriority, setCustomStepPriority] = useState("High");
  const [tourStep, setTourStep] = useState(() => {
    try {
      return localStorage.getItem("pathwise_tour_done") ? 0 : 1;
    } catch {
      return 0;
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(() => typeof window === "undefined" || !window.matchMedia("(max-width: 960px)").matches);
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
  const [crossMemorySummary, setCrossMemorySummary] = useState("");
  const [mentorLang, setMentorLang] = useState("English");
  const [toastMsg, setToastMsg] = useState("");
  const [slowWakeHint, setSlowWakeHint] = useState(false);
  const [mobileTab, setMobileTab] = useState("chat");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3800);
  };

  const workspaceRef = useRef(null);
  const chatScrollBoxRef = useRef(null);

  const closeMobileDrawer = () => {
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 960px)").matches) setDrawerOpen(false);
  };

  useEffect(() => {
    const query = window.matchMedia("(max-width: 960px)");
    const syncDrawer = () => setDrawerOpen(!query.matches);
    const updateViewport = () => {
      const viewport = window.visualViewport;
      const element = workspaceRef.current;
      if (!element) return;
      if (query.matches && viewport && Math.abs(viewport.scale - 1) < 0.01) {
        element.style.setProperty("--pw-mobile-viewport-height", `${Math.round(viewport.height)}px`);
      } else {
        element.style.removeProperty("--pw-mobile-viewport-height");
      }
    };
    const onBreakpoint = () => { syncDrawer(); updateViewport(); };
    query.addEventListener("change", onBreakpoint);
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.addEventListener("resize", updateViewport);
    updateViewport();
    return () => {
      query.removeEventListener("change", onBreakpoint);
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && window.matchMedia("(max-width: 960px)").matches) setDrawerOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [drawerOpen]);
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

  const stopAvatarSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsAvatarSpeaking(false);
  };

  const speakAvatarReply = (rawText, targetGender = avatarGender) => {
    if (!voiceEnabled || !("speechSynthesis" in window) || !rawText) return;
    window.speechSynthesis.cancel();

    const cleanSpeech = rawText
      .replace(/\*\*/g, "")
      .replace(/[#*_`>-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    const voices = window.speechSynthesis.getVoices();

    const preferredVoice =
      mentorLang === "Hinglish"
        ? voices.find((v) => /hi-IN|en-IN/i.test(v.lang)) || voices[0]
        : targetGender === "male"
        ? voices.find((v) => /male|ravi|prabhat|david|mark|alex|daniel/i.test(v.name)) ||
          voices.find((v) => /en-IN|hi-IN/i.test(v.lang)) ||
          voices[0]
        : voices.find((v) => /female|heera|swara|samantha|zira|google uk english female/i.test(v.name)) ||
          voices.find((v) => /en-IN|hi-IN/i.test(v.lang)) ||
          voices[0];

    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.rate = voiceSpeed;
    utterance.pitch = targetGender === "male" ? 0.9 : 1.07;

    utterance.onstart = () => setIsAvatarSpeaking(true);
    utterance.onend = () => setIsAvatarSpeaking(false);
    utterance.onerror = () => setIsAvatarSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (counsellingMode === "avatar" && voiceEnabled) {
      const latestReply = [...messages].reverse().find((m) => m.role === "assistant")?.message || meta.welcome;
      speakAvatarReply(latestReply, avatarGender);
    } else {
      stopAvatarSpeech();
    }
    return () => stopAvatarSpeech();
  }, [counsellingMode]);

  const handleSwitchAvatar = (nextGender) => {
    setAvatarGender(nextGender);
    if (voiceEnabled && counsellingMode === "avatar") {
      const latestReply = [...messages].reverse().find((m) => m.role === "assistant")?.message || meta.welcome;
      speakAvatarReply(latestReply, nextGender);
    }
  };

  const loadSessionsList = async (startFresh = false) => {
    try {
      const res = await fetch(
        `${API_URL}/api/chat/sessions?user_email=${encodeURIComponent(user.email)}&category=${category}`
      );
      const data = await res.json();
      if (res.ok) {
        const list = data.sessions || [];
        setSessions(list);
        if (startFresh) {
          setActiveSessionId(makeSessionId());
        } else if (list.length > 0) {
          setActiveSessionId(list[0].session_id);
        }
      }
    } catch (err) {
      console.error("Failed to fetch sessions:", err);
    }
  };

  useEffect(() => {
    if (initialTool) { setActiveTool(initialTool); setMobileTab("chat"); closeMobileDrawer(); }
  }, [initialTool]);

  useEffect(() => {
    if (!pomoRunning) return;
    const id = setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          const nextMode = pomoMode === "focus" ? "break" : "focus";
          setPomoMode(nextMode);
          if (onAwardXp) onAwardXp(25);
          showToast(nextMode === "break" ? "Focus complete! +25 XP — Take a 5 min break!" : "Break over! Ready for next focus block.");
          return nextMode === "break" ? 5 * 60 : 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [pomoRunning, pomoMode]);

  useEffect(() => {
    const freshId = makeSessionId();
    setMobileTab("chat");
    setActiveSessionId(freshId);
    setActiveTool(initialTool || null);
    setMessages([]);
    setQuickOptions([]);
    setRoadmap([]);
    setSelectedFile(null);
    setCheckinGoal("");
    setSelectedMood("Confused / Need Clarity");
    loadSessionsList(true);
  }, [category, user.email]);

  useEffect(() => {
    let ignore = false;
    const fetchThread = async () => {
      setLoading(true);
      setQuickOptions([]);
      try {
        const res = await fetch(
          `${API_URL}/api/chat/history?user_email=${encodeURIComponent(user.email)}&category=${category}&session_id=${encodeURIComponent(activeSessionId)}`
        );
        const data = await res.json();
        if (!ignore && res.ok) {
          setMessages(data.messages || []);
          setRoadmap(data.roadmap || []);
        }
      } catch (err) {
        console.error("Failed to load thread:", err);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    fetchThread();
    return () => { ignore = true; };
  }, [activeSessionId, category, user.email]);

  useEffect(() => {
    let ignore = false;
    const loadCrossSessionMemory = async () => {
      const previousSessions = sessions.filter((s) => s.session_id !== activeSessionId).slice(0, 3);
      if (previousSessions.length === 0) {
        setCrossMemorySummary("");
        return;
      }
      try {
        const snippets = await Promise.all(
          previousSessions.map(async (s) => {
            const res = await fetch(
              `${API_URL}/api/chat/history?user_email=${encodeURIComponent(user.email)}&category=${category}&session_id=${encodeURIComponent(s.session_id)}`
            );
            const data = await res.json();
            const recentMsgs = (data.messages || [])
              .slice(-4)
              .map((m) => `${m.role === "user" ? "User" : "Counselor"}: ${m.message.slice(0, 180)}`)
              .join(" | ");
            return recentMsgs ? `Topic "${s.title}": ${recentMsgs}` : `Topic "${s.title}"`;
          })
        );
        if (!ignore) {
          setCrossMemorySummary(snippets.join("\n"));
        }
      } catch {
        if (!ignore) setCrossMemorySummary("");
      }
    };
    loadCrossSessionMemory();
    return () => { ignore = true; };
  }, [sessions, activeSessionId, category, user.email]);

  useEffect(() => {
    if (chatScrollBoxRef.current) {
      chatScrollBoxRef.current.scrollTop = chatScrollBoxRef.current.scrollHeight;
    }
  }, [messages, sending, quickOptions, counsellingMode]);

  useEffect(() => {
    if (!sending) {
      setSlowWakeHint(false);
      return;
    }
    const timer = setTimeout(() => setSlowWakeHint(true), 4500);
    return () => clearTimeout(timer);
  }, [sending]);

  useEffect(() => {
    return () => {
      stopAvatarSpeech();
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
      if (recognitionRef.current && recognitionRef.current.state !== "inactive") {
        recognitionRef.current.stop();
      }
    };
  }, []);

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
        const bars = Array.from({ length: 28 }, (_, i) => {
          const val = dataArray[i % dataArray.length] || 0;
          return Math.max(4, Math.min(26, Math.round((val / 255) * 28)));
        });
        setAudioBars(bars);
        animIdRef.current = requestAnimationFrame(updateWaveform);
      };
      updateWaveform();

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        if (animIdRef.current) {
          cancelAnimationFrame(animIdRef.current);
          animIdRef.current = null;
        }
        if (audioCtxRef.current) {
          audioCtxRef.current.close().catch(() => {});
          audioCtxRef.current = null;
        }
        setAudioBars(Array(28).fill(4));
        stream.getTracks().forEach((t) => t.stop());

        const blob = new Blob(chunks, { type: "audio/webm" });
        const formData = new FormData();
        formData.append("file", blob, "voice.webm");

        setSending(true);
        try {
          const res = await fetch(`${API_URL}/api/transcribe`, {
            method: "POST",
            body: formData,
          });
          const data = await res.json();
          if (res.ok && data.text) {
            if (counsellingMode === "avatar") {
              sendMessage(data.text);
            } else {
              setInput((prev) => (prev ? prev.trim() + " " + data.text : data.text));
            }
          } else {
            showToast("Could not transcribe audio. Please try again.");
          }
        } catch {
          showToast("Backend unreachable for voice transcription.");
        } finally {
          setSending(false);
        }
      };

      recognitionRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsListening(true);
    } catch {
      showToast("Microphone access denied! Please click Allow when asked.");
    }
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast("Please upload a file smaller than 10 MB.");
      return;
    }
    setSelectedFile(file);
    e.target.value = "";
  };

  const handleNewChat = () => {
    closeMobileDrawer();
    setMobileTab("chat");
    stopAvatarSpeech();
    const newId = makeSessionId();
    setActiveSessionId(newId);
    setActiveTool(null);
    setMessages([]);
    setQuickOptions([]);
    setRoadmap([]);
    setSelectedFile(null);
    setCheckinGoal("");
    setSelectedMood("Confused / Need Clarity");
  };

  const handleSelectTool = (tool) => {
    closeMobileDrawer();
    setMobileTab("chat");
    stopAvatarSpeech();
    const newId = makeSessionId();
    setActiveSessionId(newId);
    setActiveTool(tool);
    setCounsellingMode("text");
    setMessages([]);
    setQuickOptions([]);
    setRoadmap([]);
    setSelectedFile(null);
    setCheckinGoal("");
    setSelectedMood("Motivated & Ready");
  };

  const handleDeleteSession = async (e, sid) => {
    e.stopPropagation();
    if (!window.confirm("Delete this conversation and its roadmap?")) return;
    try {
      await fetch(
        `${API_URL}/api/chat/session?user_email=${encodeURIComponent(user.email)}&category=${category}&session_id=${encodeURIComponent(sid)}`,
        { method: "DELETE" }
      );
      const updated = sessions.filter((s) => s.session_id !== sid);
      setSessions(updated);
      if (sid === activeSessionId) {
        if (updated.length > 0) {
          setActiveSessionId(updated[0].session_id);
        } else {
          handleNewChat();
        }
      }
    } catch (err) {
      console.error("Failed to delete session:", err);
    }
  };

  const toggleRoadmapCheck = async (item) => {
    const nextState = !item.is_done;
    if (nextState && onAwardXp) onAwardXp(15);
    setRoadmap((prev) =>
      prev.map((r) => (r.id === item.id ? { ...r, is_done: nextState } : r))
    );
    try {
      await fetch(`${API_URL}/api/roadmap/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_done: nextState }),
      });
    } catch (err) {
      console.error("Failed to update checkbox:", err);
    }
  };

  const sendMessage = async (textToSend, sourceToolId = null) => {
    stopAvatarSpeech();
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const trimmed = (textToSend ?? input).trim();
    const fileToUpload = textToSend ? null : selectedFile;

    if ((!trimmed && !fileToUpload) || sending) return;

    const displayMsg = fileToUpload
      ? `📎 ${fileToUpload.name}${trimmed ? `\n${trimmed}` : ""}`
      : trimmed;

    const isFirstTurnInSession = messages.length === 0;
    const langInstruction =
      mentorLang === "Hinglish"
        ? "\n\n[Please reply in friendly, encouraging Hinglish written in Roman English.]"
        : "";
    const payloadText =
      (isFirstTurnInSession && crossMemorySummary
        ? `${trimmed}\n\n[Previous Conversation History Context for continuity:\n${crossMemorySummary}]`
        : trimmed) + langInstruction;

    const optimisticMsg = { id: Date.now(), role: "user", message: displayMsg };
    setMessages((prev) => [...prev, optimisticMsg]);
    setQuickOptions([]);
    setInput("");
    setSelectedFile(null);
    setSending(true);

    try {
      let res;
      if (fileToUpload) {
        const formData = new FormData();
        formData.append("user_email", user.email);
        formData.append("user_name", user.full_name || "");
        formData.append("category", category);
        formData.append("session_id", activeSessionId);
        formData.append("message", payloadText);
        formData.append("file", fileToUpload);

        res = await fetch(`${API_URL}/api/chat-with-file`, {
          method: "POST",
          body: formData,
        });
      } else {
        res = await fetch(`${API_URL}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_email: user.email,
            user_name: user.full_name,
            category,
            session_id: activeSessionId,
            message: payloadText,
          }),
        });
      }

      const data = await res.json();
      if (res.ok) {
        if (onAwardXp) onAwardXp(10);
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, role: "assistant", message: data.reply },
        ]);
        setQuickOptions(data.options || []);
        if (data.roadmap) {
          setRoadmap(data.roadmap);
        }
        if (counsellingMode === "avatar") {
          speakAvatarReply(data.reply, avatarGender);
        }
        setSessions((prev) => {
          const exists = prev.some((s) => s.session_id === activeSessionId);
          if (exists) {
            return prev.map((s) =>
              s.session_id === activeSessionId && data.session_title
                ? { ...s, title: data.session_title }
                : s
            );
          }
          const prefixMap = {
            career_finder: "Career: ",
            aptitude_iq_test: "IQ Test: ",
            study_planner: "Study Plan: ",
            strategy_builder: "Strategy: ",
            market_analyzer: "Market: ",
            inventory_manager: "Stock: ",
            scenario_simulator: "Roleplay: ",
            breakeven_calc: "Break-Even: ",
            habit_builder: "Routine: ",
            mindset_reframer: "Reframe: ",
            confidence_planner: "Confidence: ",
          };
          const resolvedToolId = sourceToolId || activeTool?.id;
          const prefix = resolvedToolId ? prefixMap[resolvedToolId] || "" : "";
          const fallbackTitle = `${prefix}${fileToUpload ? fileToUpload.name.slice(0, 22) : trimmed.slice(0, 24)}`;
          return [{ session_id: activeSessionId, title: data.session_title || fallbackTitle }, ...prev];
        });
      } else {
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, role: "assistant", message: `⚠️ Error: ${data.detail || "Could not get AI reply."}` },
        ]);
      }
    } catch {
      if (user?.isDemo) {
        const demoReply =
          mentorLang === "Hinglish"
            ? `Bilkul! Maine aapki details note kar li hain. **${meta.name}** ke liye maine aapka step-by-step action plan right side mein ready kar diya hai — aap ise **Download PDF** bhi kar sakti hain!`
            : `Got it! Based on what you shared, I've created a structured **${meta.name}** action plan in your right-hand Roadmap panel. You can check off each milestone or click **Download PDF** to save it!`;
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", message: demoReply }]);
        if (roadmap.length === 0) {
          setRoadmap([
            { id: Date.now() + 10, step_text: "Clarify your top 1–2 priorities for the next 30 days", is_done: true },
            { id: Date.now() + 11, step_text: "Complete 1 focused interactive tool assessment", is_done: false },
            { id: Date.now() + 12, step_text: "Block 45 minutes daily for consistent execution", is_done: false },
            { id: Date.now() + 13, step_text: "Review weekly milestones & refine strategy with Pathwise AI", is_done: false },
          ]);
        }
        setQuickOptions(["Give me a 7-day schedule", "What should I focus on first?", "How do I track progress?"]);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, role: "assistant", message: "⚠️ AI server wake-up ho raha hai ya reachable nahi hai. 20–30 seconds baad dobara Send dabao." },
        ]);
      }
    } finally {
      setSending(false);
    }
  };

  /* TOOL COMPLETE HANDLER:
     1) Tool area close karke wapas Chat + Roadmap view kholta hai
     2) Tool se collect hui info ko seedha Chat mein prompt bhejta hai */
  const handleToolGeneratePrompt = (generatedPrompt) => {
    const completedToolId = activeTool?.id || null;
    setActiveTool(null);
    sendMessage(generatedPrompt, completedToolId);
  };

  const handleCheckinSubmit = (e) => {
    e.preventDefault();
    const goalPart = checkinGoal.trim()
      ? `My main goal today is: ${checkinGoal.trim()}`
      : `I would like guidance based on how I'm feeling right now.`;
    sendMessage(`Feeling: ${selectedMood}. ${goalPart}`);
  };

  const exportRoadmapPdf = () => {
    if (roadmap.length === 0) {
      showToast("Pehle check-in ya tool submit karke roadmap banao!");
      return;
    }
    const win = window.open("", "_blank", "width=820,height=900");
    if (!win) {
      showToast("Popup blocked! Please allow popups to download PDF.");
      return;
    }
    const doneTotal = roadmap.filter((r) => r.is_done).length;
    const pctDone = Math.round((doneTotal / roadmap.length) * 100);
    const rowsHtml = roadmap
      .map(
        (item, idx) => `
        <div style="display:flex;align-items:flex-start;gap:12px;padding:12px 14px;margin-bottom:10px;border-radius:10px;border:1px solid #ead8dd;background:${item.is_done ? "#f8f1f3" : "#ffffff"};">
          <span style="font-weight:700;color:#78364b;min-width:24px;">${item.is_done ? "☑" : "☐"}</span>
          <div>
            <div style="font-size:12px;color:#78364b;font-weight:700;">STEP ${idx + 1}</div>
            <div style="font-size:15px;color:#2b2124;${item.is_done ? "text-decoration:line-through;opacity:0.7;" : ""}">${String(item.step_text || "").replace(/</g, "&lt;")}</div>
          </div>
        </div>`
      )
      .join("");
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>Pathwise Action Plan - ${meta.name}</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; margin: 36px; color: #2b2124; background: #fff; }
            .header { background: linear-gradient(135deg, #4b1d2c, #78364b); color: #fff; padding: 24px 28px; border-radius: 16px; margin-bottom: 24px; }
            .badge { display: inline-block; background: #f6dba7; color: #4b1d2c; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; margin-bottom: 8px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="badge">PATHWISE AI • ACTION PLAN</div>
            <h1 style="margin:0 0 6px;font-size:24px;">${meta.name}</h1>
            <p style="margin:0;opacity:0.9;font-size:14px;">Prepared for: ${user.full_name || "Pathwise Member"} • Progress: ${doneTotal}/${roadmap.length} (${pctDone}%)</p>
          </div>
          ${rowsHtml}
          <p style="margin-top:24px;font-size:12px;color:#66585c;text-align:center;">Generated by Pathwise Counseling Platform</p>
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 300);
  };

  const copyPlanToClipboard = async () => {
    if (roadmap.length === 0) {
      showToast("Pehle check-in ya tool submit karke roadmap banao!");
      return;
    }
    const lines = roadmap.map((item, idx) => `${item.is_done ? "✅" : "⬜"} Step ${idx + 1}: ${item.step_text}`);
    const text = `*Pathwise Action Plan (${meta.name})*\n\n${lines.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Action Plan copied for WhatsApp / Notes!");
    } catch {
      showToast("Could not copy automatically. Use Download PDF.");
    }
  };

  const handleAddCustomStep = (e) => {
    e.preventDefault();
    const txt = customStepText.trim();
    if (!txt) return;
    const badgePrefix = customStepPriority === "High" ? "[High Priority] " : customStepPriority === "Quick Win" ? "[Quick Win] " : "";
    setRoadmap((prev) => [...prev, { id: `custom_${Date.now()}`, step_text: `${badgePrefix}${txt}`, is_done: false, priority: customStepPriority }]);
    setCustomStepText("");
    if (onAwardXp) onAwardXp(10);
    showToast("Custom step added! +10 XP");
  };

  const pomoMin = String(Math.floor(pomoSeconds / 60)).padStart(2, "0");
  const pomoSec = String(pomoSeconds % 60).padStart(2, "0");

  const completedCount = roadmap.filter((r) => r.is_done).length;
  const roadmapPct = roadmap.length > 0 ? Math.round((completedCount / roadmap.length) * 100) : 0;
  const activeOptions = messages.length === 0 ? meta.starters : quickOptions;
  const userInitial = (user.full_name || user.email || "U").trim().charAt(0).toUpperCase();
  const previousChats = sessions.filter((s) => s.session_id !== activeSessionId);
  const lastSession = previousChats[0] || null;
  const latestAssistantMsg = [...messages].reverse().find((m) => m.role === "assistant")?.message || meta.welcome;
  const mentorName = avatarGender === "male" ? "Ethan" : "Ava";

  /* Jab koi tool active ho toh Dedicated Full-Width Tool Area dikhega (No Chat, No Roadmap) */
  const isToolView = Boolean(activeTool);

  const drawerToolsList =
    category === "career"
      ? CAREER_TOOLS
      : category === "business"
      ? BUSINESS_TOOLS
      : category === "self_dev"
      ? SELF_DEV_TOOLS
      : [];

  const handleWorkspaceBack = () => {
    if (isToolView) {
      setActiveTool(null);
      setMobileTab("chat");
    } else {
      stopAvatarSpeech();
      onBackHome();
    }
  };

  const drawerToolsHeading =
    category === "career"
      ? "Student Tools"
      : category === "business"
      ? "Business Tools"
      : "Self-Development Tools";

  return (
    <section
      ref={workspaceRef}
      className="pw-workspace"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "#fbf5f6",
        padding: "14px",
        display: "flex",
        gap: drawerOpen ? "14px" : "0px",
        transition: "gap 0.42s cubic-bezier(0.16, 1, 0.3, 1)",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      {tourStep > 0 && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(38, 12, 22, 0.52)", backdropFilter: "blur(4px)", zIndex: 9998, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
          <div style={{ maxWidth: "430px", width: "100%", background: "#fff", borderRadius: "22px", border: "1.5px solid #e5b869", padding: "24px", boxShadow: "0 22px 50px rgba(43, 14, 24, 0.35)", textAlign: "left" }}>
            <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "3px 10px", borderRadius: "999px" }}>
              QUICK TOUR • STEP {tourStep} OF 3
            </span>
            <h3 style={{ margin: "10px 0 6px", fontSize: "1.22rem", color: "#4b1d2c" }}>
              {tourStep === 1 ? "1. Pick an Interactive AI Tool" : tourStep === 2 ? "2. Chat or Talk with Live Avatars" : "3. Track & Export Your Roadmap"}
            </h3>
            <p style={{ margin: "0 0 18px", fontSize: "0.9rem", color: "#57484c", lineHeight: 1.55 }}>
              {tourStep === 1
                ? "Left burgundy drawer mein 11 specialized Student, Business aur Self-Development tools hain. Ya Ctrl+K daba kar turant search karo!"
                : tourStep === 2
                ? "Text Counselling ya Live Avatar Mentor (Ava / Ethan) switch karo, aur English / Hinglish toggle use karo."
                : "Right panel mein aapka Action Plan live banta hai—custom steps add karo, WhatsApp ke liye copy karo, ya PDF download karo!"}
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                type="button"
                onClick={() => { setTourStep(0); localStorage.setItem("pathwise_tour_done", "1"); }}
                style={{ border: "none", background: "none", color: "#66585c", fontSize: "0.84rem", fontWeight: 600, cursor: "pointer" }}
              >
                Skip Tour
              </button>
              <button
                type="button"
                onClick={() => {
                  if (tourStep < 3) setTourStep(tourStep + 1);
                  else { setTourStep(0); localStorage.setItem("pathwise_tour_done", "1"); }
                }}
                style={{ background: "#78364b", color: "#fff", border: "none", borderRadius: "999px", padding: "8px 18px", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer" }}
              >
                {tourStep < 3 ? "Next →" : "Let's Go! ✨"}
              </button>
            </div>
          </div>
        </div>
      )}

      {summaryOpen && (
        <div onClick={() => setSummaryOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(38, 12, 22, 0.52)", backdropFilter: "blur(4px)", zIndex: 9997, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px", width: "100%", background: "#fff", borderRadius: "22px", border: "1.5px solid rgba(120, 54, 75, 0.25)", padding: "24px", boxShadow: "0 22px 50px rgba(43, 14, 24, 0.3)", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#78364b", background: "#f6eaed", padding: "3px 10px", borderRadius: "999px" }}>
                SESSION INSIGHTS ✨
              </span>
              <button type="button" onClick={() => setSummaryOpen(false)} style={{ border: "none", background: "none", fontSize: "1.2rem", cursor: "pointer", color: "#78364b" }}>×</button>
            </div>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.2rem", color: "#4b1d2c" }}>{meta.name} Summary</h3>
            <p style={{ margin: "0 0 12px", fontSize: "0.86rem", color: "#57484c", lineHeight: 1.55 }}>
              <strong>Messages Exchanged:</strong> {messages.length} • <strong>Mood:</strong> {selectedMood} • <strong>Roadmap Progress:</strong> {completedCount}/{roadmap.length} ({roadmapPct}%)
            </p>
            <div style={{ background: "#fcf7f8", border: "1px solid rgba(120, 54, 75, 0.14)", borderRadius: "14px", padding: "12px 14px", marginBottom: "14px" }}>
              <strong style={{ fontSize: "0.82rem", color: "#78364b", display: "block", marginBottom: "6px" }}>Latest Guidance Highlight:</strong>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#2b2124", lineHeight: 1.5 }}>
                {latestAssistantMsg.slice(0, 260)}{latestAssistantMsg.length > 260 ? "..." : ""}
              </p>
            </div>
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button type="button" onClick={copyPlanToClipboard} style={{ background: "#f6dba7", color: "#4b1d2c", border: "none", borderRadius: "10px", padding: "8px 14px", fontSize: "0.83rem", fontWeight: 700, cursor: "pointer" }}>
                Copy Plan
              </button>
              <button type="button" onClick={exportRoadmapPdf} style={{ background: "#78364b", color: "#fff", border: "none", borderRadius: "10px", padding: "8px 14px", fontSize: "0.83rem", fontWeight: 600, cursor: "pointer" }}>
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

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
            padding: "10px 18px",
            borderRadius: "999px",
            fontSize: "0.85rem",
            fontWeight: 600,
            boxShadow: "0 10px 26px rgba(75, 29, 44, 0.35)",
            zIndex: 9999,
          }}
        >
          {toastMsg}
        </div>
      )}

      <MobileWorkspaceHeader
        toolActive={isToolView}
        title={isToolView ? activeTool.shortName : meta.name}
        mobileTab={mobileTab}
        onTab={setMobileTab}
        roadmapCount={roadmap.length}
        counsellingMode={counsellingMode}
        onMode={setCounsellingMode}
        drawerOpen={drawerOpen}
        onDrawer={() => setDrawerOpen((previous) => !previous)}
        onBack={handleWorkspaceBack}
        theme={theme}
        onToggleTheme={onToggleTheme}
        mentorLang={mentorLang}
        onLanguage={setMentorLang}
        onOpenPalette={onOpenPalette}
        onSummary={() => setSummaryOpen(true)}
        pomoMin={pomoMin}
        pomoSec={pomoSec}
        pomoRunning={pomoRunning}
        onTimerToggle={() => setPomoRunning((previous) => !previous)}
        onTimerReset={() => { setPomoRunning(false); setPomoMode("focus"); setPomoSeconds(25 * 60); }}
      />

      {drawerOpen && <button type="button" className="pw-mobile-drawer-backdrop" aria-label="Close chat history and tools" onClick={() => setDrawerOpen(false)} />}

      {/* LEFT COLLAPSIBLE DRAWER — FULL BURGUNDY THEME WITH ALL TOOLS */}
      <aside
        className={`pw-drawer ${drawerOpen ? "is-open" : ""}`}
        style={{
          width: drawerOpen ? "272px" : "0px",
          minWidth: drawerOpen ? "272px" : "0px",
          opacity: drawerOpen ? 1 : 0,
          transform: drawerOpen ? "translateX(0) scale(1)" : "translateX(-26px) scale(0.98)",
          transition:
            "width 0.42s cubic-bezier(0.16, 1, 0.3, 1), min-width 0.42s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.38s ease, transform 0.42s cubic-bezier(0.16, 1, 0.3, 1), padding 0.42s cubic-bezier(0.16, 1, 0.3, 1)",
          background: "linear-gradient(175deg, #4b1d2c 0%, #63283c 55%, #78364b 100%)",
          borderRadius: "20px",
          border: drawerOpen ? "1px solid rgba(248, 227, 186, 0.22)" : "none",
          boxShadow: drawerOpen ? "0 14px 34px rgba(75, 29, 44, 0.28)" : "none",
          padding: drawerOpen ? "18px 16px" : "0px",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflow: "hidden",
          pointerEvents: drawerOpen ? "auto" : "none",
          color: "#fff8f9",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            marginBottom: "14px",
            paddingLeft: "4px",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontSize: "1.28rem", fontWeight: 700, color: "#f6dba7", letterSpacing: "0.01em" }}>
            Pathwise AI
          </span>
          <button type="button" className="pw-mobile-drawer-close" onClick={() => setDrawerOpen(false)} aria-label="Close chat history and tools">×</button>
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
            justifyContent: "flex-start",
            gap: "8px",
            fontWeight: 600,
            fontSize: "0.9rem",
            marginBottom: "14px",
            whiteSpace: "nowrap",
            background: "rgba(255, 255, 255, 0.14)",
            border: "1px solid rgba(248, 227, 186, 0.32)",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: "1.15rem", lineHeight: 1, color: "#f6dba7" }}>+</span> New Chat
        </button>

        {/* INTERACTIVE TOOLS SECTION (3 STUDENT TOOLS, 5 BUSINESS TOOLS, OR 3 SELF-DEV TOOLS) */}
        {drawerToolsList.length > 0 && (
          <div style={{ marginBottom: "14px", paddingBottom: "12px", borderBottom: "1px solid rgba(248, 227, 186, 0.18)" }}>
            <p
              style={{
                fontSize: "0.68rem",
                textTransform: "uppercase",
                letterSpacing: "0.09em",
                color: "rgba(248, 227, 186, 0.72)",
                fontWeight: 700,
                marginBottom: "7px",
                paddingLeft: "4px",
                textAlign: "left",
                whiteSpace: "nowrap",
              }}
            >
              {drawerToolsHeading}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {drawerToolsList.map((tool) => {
                const isSelectedTool = activeTool?.id === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleSelectTool(tool)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "7px 10px",
                      borderRadius: "10px",
                      border: isSelectedTool ? "1px solid rgba(246, 219, 167, 0.55)" : "1px solid transparent",
                      background: isSelectedTool ? "rgba(246, 219, 167, 0.22)" : "rgba(255, 255, 255, 0.05)",
                      color: isSelectedTool ? "#f8e3ba" : "#ffffff",
                      fontSize: "0.81rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {tool.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <p
          style={{
            fontSize: "0.7rem",
            textTransform: "uppercase",
            letterSpacing: "0.09em",
            color: "rgba(248, 227, 186, 0.72)",
            fontWeight: 700,
            marginBottom: "4px",
            paddingLeft: "4px",
            textAlign: "left",
            whiteSpace: "nowrap",
          }}
        >
          Your Space
        </p>
        <p
          style={{
            fontSize: "0.92rem",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "10px",
            paddingLeft: "4px",
            textAlign: "left",
            whiteSpace: "nowrap",
          }}
        >
          {meta.name}
        </p>

        <SmartScrollArea
          pillColor="rgba(248, 227, 186, 0.45)"
          style={{ display: "flex", flexDirection: "column", gap: "6px" }}
        >
          {sessions.length === 0 ? (
            <p style={{ fontSize: "0.83rem", color: "rgba(255, 240, 243, 0.72)", padding: "6px 4px", textAlign: "left", lineHeight: 1.45 }}>
              No previous chats yet. Pick a tool or complete your check-in to start!
            </p>
          ) : (
            sessions.map((s) => {
              const isCurrent = s.session_id === activeSessionId && !isToolView;
              return (
                <div
                  key={s.session_id}
                  onClick={() => {
                    closeMobileDrawer();
                    setMobileTab("chat");
                    setActiveTool(null);
                    setActiveSessionId(s.session_id);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "9px 11px",
                    borderRadius: "10px",
                    background: isCurrent ? "rgba(246, 219, 167, 0.2)" : "rgba(255, 255, 255, 0.06)",
                    border: isCurrent ? "1px solid rgba(246, 219, 167, 0.48)" : "1px solid transparent",
                    cursor: "pointer",
                    fontSize: "0.84rem",
                    color: isCurrent ? "#f8e3ba" : "rgba(255, 245, 247, 0.88)",
                    fontWeight: isCurrent ? 600 : 400,
                  }}
                >
                  <span
                    title={s.title}
                    style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "185px" }}
                  >
                    {s.title}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => handleDeleteSession(e, s.session_id)}
                    title="Delete chat"
                    style={{
                      background: "none",
                      border: "none",
                      color: "rgba(255, 235, 238, 0.65)",
                      cursor: "pointer",
                      fontSize: "1rem",
                      padding: "0 4px",
                    }}
                  >
                    ×
                  </button>
                </div>
              );
            })
          )}
        </SmartScrollArea>

        <div style={{ paddingTop: "12px", borderTop: "1px solid rgba(248, 227, 186, 0.18)", display: "flex", flexDirection: "column", gap: "8px" }}>
          <button
            type="button"
            onClick={() => {
              stopAvatarSpeech();
              onBackHome();
            }}
            style={{
              width: "100%",
              justifyContent: "center",
              padding: "9px 12px",
              fontSize: "0.86rem",
              fontWeight: 600,
              whiteSpace: "nowrap",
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
            title="View your profile & activity"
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
            }}
          >
            <span
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background: "#f6dba7",
                color: "#4b1d2c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "0.95rem",
                flexShrink: 0,
              }}
            >
              {userInitial}
            </span>
            <div style={{ overflow: "hidden", flex: 1 }}>
              <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user.full_name || "My Profile"}
              </div>
              <div style={{ fontSize: "0.73rem", color: "rgba(248, 227, 186, 0.8)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                View Profile & Progress
              </div>
            </div>
          </button>
        </div>
      </aside>

      {/* CENTER PANEL (Expands to full width when isToolView is true) */}
      <div
        className={`pw-panel-pop pw-panel-delay-1 pw-center ${!isToolView && mobileTab === "roadmap" ? "pw-hide-mobile" : ""}`}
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
          transition: "margin-right 0.3s ease",
        }}
      >
        <div
          className="pw-desktop-workspace-header"
          style={{
            padding: "12px 18px",
            borderBottom: "1px solid #f0e4e7",
            background: "#fcf8f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              title={drawerOpen ? "Hide chat history drawer" : "Open chat history & profile"}
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                border: "1px solid #e3d3d7",
                background: "#fff",
                color: "#78364b",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
            </button>

            <div style={{ textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <h2 style={{ fontSize: "1.18rem", margin: 0, color: "#78364b" }}>
                  {isToolView ? activeTool.shortName : meta.name}
                </h2>
                {isToolView && (
                  <span
                    style={{
                      fontSize: "0.7rem",
                      background: "#f6eaed",
                      color: "#78364b",
                      border: "1px solid rgba(120, 54, 75, 0.25)",
                      borderRadius: "999px",
                      padding: "2px 9px",
                      fontWeight: 700,
                    }}
                  >
                    Tool Workspace
                  </span>
                )}
              </div>
              <span style={{ fontSize: "0.78rem", color: "#66585c" }}>
                {isToolView ? activeTool.subtitle : meta.subtitle}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <div
              title="Pomodoro Deep Focus Timer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: pomoRunning ? "#4b1d2c" : "#f4e6ea",
                color: pomoRunning ? "#f6dba7" : "#4b1d2c",
                border: "1px solid rgba(120, 54, 75, 0.24)",
                borderRadius: "999px",
                padding: "4px 10px",
                fontSize: "0.76rem",
                fontWeight: 700,
              }}
            >
              <span>⏱ {pomoMin}:{pomoSec}</span>
              <button
                type="button"
                onClick={() => setPomoRunning((r) => !r)}
                style={{ border: "none", background: "none", color: "inherit", cursor: "pointer", fontWeight: 700, padding: "0 2px" }}
              >
                {pomoRunning ? "⏸" : "▶"}
              </button>
              <button
                type="button"
                onClick={() => { setPomoRunning(false); setPomoMode("focus"); setPomoSeconds(25 * 60); }}
                title="Reset Timer"
                style={{ border: "none", background: "none", color: "inherit", cursor: "pointer", fontWeight: 700, padding: "0 2px" }}
              >
                ↺
              </button>
            </div>

            {!isToolView && (
              <button
                type="button"
                onClick={() => setSummaryOpen(true)}
                title="Summarize Session & Key Insights"
                style={{
                  background: "#f6dba7",
                  color: "#4b1d2c",
                  border: "1px solid #e2be84",
                  borderRadius: "999px",
                  padding: "5px 11px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Summarize ✨
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPalette}
              title="Command Palette (Ctrl+K)"
              style={{
                background: "#fff",
                color: "#78364b",
                border: "1px solid rgba(120, 54, 75, 0.24)",
                borderRadius: "999px",
                padding: "5px 10px",
                fontSize: "0.74rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              title="Toggle Theme"
              style={{
                background: theme === "dark" ? "#4b1d2c" : "#fff",
                color: theme === "dark" ? "#f6dba7" : "#78364b",
                border: "1px solid rgba(120, 54, 75, 0.24)",
                borderRadius: "50%",
                width: "29px",
                height: "29px",
                fontSize: "0.8rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            {!isToolView && (
              <div
                title="Mentor Language"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "#f4e6ea",
                  border: "1px solid rgba(120, 54, 75, 0.2)",
                  borderRadius: "999px",
                  padding: "2px",
                }}
              >
                {["English", "Hinglish"].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setMentorLang(lang)}
                    style={{
                      border: "none",
                      borderRadius: "999px",
                      padding: "5px 10px",
                      fontSize: "0.74rem",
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
              <div
                role="tablist"
                aria-label="Counselling mode"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "#f4e6ea",
                  border: "1px solid rgba(120, 54, 75, 0.2)",
                  borderRadius: "999px",
                  padding: "3px",
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={counsellingMode === "text"}
                  onClick={() => setCounsellingMode("text")}
                  style={{
                    border: "none",
                    borderRadius: "999px",
                    padding: "7px 14px",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.22s ease",
                    background: counsellingMode === "text" ? "#78364b" : "transparent",
                    color: counsellingMode === "text" ? "#ffffff" : "#5e2c3c",
                    boxShadow: counsellingMode === "text" ? "0 3px 10px rgba(120, 54, 75, 0.25)" : "none",
                  }}
                >
                  Text Counselling
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={counsellingMode === "avatar"}
                  onClick={() => setCounsellingMode("avatar")}
                  style={{
                    border: "none",
                    borderRadius: "999px",
                    padding: "7px 14px",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.22s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: counsellingMode === "avatar" ? "#78364b" : "transparent",
                    color: counsellingMode === "avatar" ? "#ffffff" : "#5e2c3c",
                    boxShadow: counsellingMode === "avatar" ? "0 3px 10px rgba(120, 54, 75, 0.25)" : "none",
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: counsellingMode === "avatar" ? "#f6dba7" : "#78364b",
                    }}
                  />
                  Live Avatar Mentor
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleWorkspaceBack}
              style={{
                background: "#fdf7f8",
                border: "1px solid rgba(120, 54, 75, 0.25)",
                color: "#78364b",
                borderRadius: "999px",
                padding: "7px 14px",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {isToolView ? "← Back to Chat" : "Back"}
            </button>
          </div>
        </div>

        {/* ============================================================
            MODE 1: DEDICATED FULL-WIDTH TOOL WORKSPACE (NO CHAT, NO ROADMAP)
            ============================================================ */}
        {isToolView ? (
          <SmartScrollArea
            style={{
              padding: "28px 36px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              background: "radial-gradient(circle at 50% 0%, #fdf8f9 0%, #f8eef1 100%)",
            }}
          >
            {category === "career" && (
              <CareerInteractiveToolCard
                tool={activeTool}
                sending={sending}
                onGenerate={handleToolGeneratePrompt}
                onSwitchBack={() => setActiveTool(null)}
              />
            )}
            {category === "business" && (
              <BusinessInteractiveToolCard
                tool={activeTool}
                sending={sending}
                onGenerate={handleToolGeneratePrompt}
                onSwitchBack={() => setActiveTool(null)}
              />
            )}
            {category === "self_dev" && (
              <SelfDevInteractiveToolCard
                tool={activeTool}
                sending={sending}
                onGenerate={handleToolGeneratePrompt}
                onSwitchBack={() => setActiveTool(null)}
              />
            )}
          </SmartScrollArea>
        ) : (
          /* ============================================================
             MODE 2: COUNSELLING CHAT + AVATAR + BOTTOM INPUT
             ============================================================ */
          <>
            {counsellingMode === "avatar" ? (
              <div
                className="pw-voice-session"
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "16px 24px",
                  background: "radial-gradient(circle at 50% 35%, #fdf5f7 0%, #f7e9ed 100%)",
                  overflowY: "auto",
                  gap: "12px",
                }}
              >
                <div
                  className="pw-voice-card"
                  style={{
                    width: "100%",
                    maxWidth: "565px",
                    background: "linear-gradient(155deg, #4b1d2c 0%, #6b2d41 55%, #843d54 100%)",
                    borderRadius: "26px",
                    border: "1px solid rgba(248, 227, 186, 0.32)",
                    boxShadow: "0 20px 46px rgba(75, 29, 44, 0.28)",
                    padding: "20px 24px",
                    color: "#fff8f9",
                    textAlign: "center",
                    position: "relative",
                  }}
                >
                  <div className="pw-voice-controls" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px", gap: "8px", flexWrap: "wrap" }}>
                    <span
                      className="pw-voice-status"
                      role="status"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "rgba(246, 219, 167, 0.16)",
                        border: "1px solid rgba(246, 219, 167, 0.35)",
                        color: "#f8e3ba",
                        borderRadius: "999px",
                        padding: "4px 11px",
                        fontSize: "0.71rem",
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                      }}
                    >
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          background: isAvatarSpeaking ? "#86efac" : isListening ? "#fda4af" : "#f6dba7",
                        }}
                      />
                      {isAvatarSpeaking ? "Speaking Live" : isListening ? "Listening..." : sending ? "Thinking..." : "Live Ready"}
                    </span>

                    <div
                      className="pw-voice-mentor-switch"
                      role="group"
                      aria-label="Select voice mentor"
                      style={{
                        display: "inline-flex",
                        background: "rgba(255, 255, 255, 0.12)",
                        border: "1px solid rgba(248, 227, 186, 0.3)",
                        borderRadius: "999px",
                        padding: "2px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleSwitchAvatar("female")}
                        aria-pressed={avatarGender === "female"}
                        style={{
                          border: "none",
                          borderRadius: "999px",
                          padding: "3px 10px",
                          fontSize: "0.73rem",
                          fontWeight: 600,
                          cursor: "pointer",
                          background: avatarGender === "female" ? "#f6dba7" : "transparent",
                          color: avatarGender === "female" ? "#4b1d2c" : "#f8e3ba",
                        }}
                      >
                        Ava (She)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchAvatar("male")}
                        aria-pressed={avatarGender === "male"}
                        style={{
                          border: "none",
                          borderRadius: "999px",
                          padding: "3px 10px",
                          fontSize: "0.73rem",
                          fontWeight: 600,
                          cursor: "pointer",
                          background: avatarGender === "male" ? "#f6dba7" : "transparent",
                          color: avatarGender === "male" ? "#4b1d2c" : "#f8e3ba",
                        }}
                      >
                        Ethan (He)
                      </button>
                    </div>

                    <div className="pw-voice-settings" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <div style={{ display: "inline-flex", background: "rgba(255, 255, 255, 0.12)", borderRadius: "999px", padding: "2px" }}>
                        {[0.9, 1, 1.15].map((spd) => (
                          <button
                            key={spd}
                            type="button"
                            onClick={() => setVoiceSpeed(spd)}
                            aria-pressed={voiceSpeed === spd}
                            style={{
                              border: "none",
                              borderRadius: "999px",
                              padding: "2px 7px",
                              fontSize: "0.69rem",
                              fontWeight: 700,
                              cursor: "pointer",
                              background: voiceSpeed === spd ? "#f6dba7" : "transparent",
                              color: voiceSpeed === spd ? "#4b1d2c" : "#f8e3ba",
                            }}
                          >
                            {spd}x
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakAvatarReply(latestAssistantMsg, avatarGender)}
                        title="Replay avatar voice"
                        aria-label="Replay avatar voice"
                        style={{
                          background: "rgba(255, 255, 255, 0.12)",
                          border: "1px solid rgba(248, 227, 186, 0.3)",
                          color: "#f8e3ba",
                          borderRadius: "999px",
                          padding: "4px 9px",
                          fontSize: "0.73rem",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        ↻
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (voiceEnabled) stopAvatarSpeech();
                          setVoiceEnabled((v) => !v);
                        }}
                        aria-pressed={voiceEnabled}
                        aria-label={voiceEnabled ? "Mute voice" : "Unmute voice"}
                        style={{
                          background: voiceEnabled ? "rgba(246, 219, 167, 0.24)" : "rgba(255, 255, 255, 0.08)",
                          border: "1px solid rgba(248, 227, 186, 0.35)",
                          color: "#fff",
                          borderRadius: "999px",
                          padding: "4px 10px",
                          fontSize: "0.73rem",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {voiceEnabled ? "🔊 On" : "🔇 Muted"}
                      </button>
                    </div>
                  </div>

                  <LiveAvatarMentorVisual
                    gender={avatarGender}
                    isSpeaking={isAvatarSpeaking}
                    isListening={isListening}
                    isThinking={sending}
                  />

                  <h3 className="pw-voice-mentor-name" style={{ margin: "0 0 4px", fontSize: "1.15rem", color: "#fff" }}>
                    {mentorName} • Your Pathwise Mentor
                  </h3>
                  <p className="pw-voice-helper" style={{ margin: "0 0 12px", fontSize: "0.81rem", color: "rgba(255, 240, 243, 0.78)" }}>
                    {isAvatarSpeaking
                      ? `Listen to ${mentorName}'s guidance below...`
                      : isListening
                      ? "Speak naturally—tap the stop button when done"
                      : "Tap the mic below to speak directly or type your question"}
                  </p>

                  <div
                    className="pw-voice-caption"
                    style={{
                      background: "rgba(255, 255, 255, 0.1)",
                      border: "1px solid rgba(248, 227, 186, 0.24)",
                      borderRadius: "14px",
                      padding: "11px 15px",
                      fontSize: "0.87rem",
                      lineHeight: 1.55,
                      color: "#fff8f9",
                      maxHeight: "112px",
                      overflowY: "auto",
                      textAlign: "left",
                    }}
                  >
                    <strong style={{ color: "#f6dba7", fontSize: "0.73rem", display: "block", marginBottom: "4px", letterSpacing: "0.04em" }}>
                      LIVE CAPTIONS
                    </strong>
                    <FormattedMessage text={latestAssistantMsg} />
                  </div>

                  {!sending && activeOptions.length > 0 && (
                    <div className="pw-voice-quick-replies" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "7px", marginTop: "12px" }}>
                      {activeOptions.slice(0, 3).map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => sendMessage(opt)}
                          style={{
                            background: "rgba(255, 255, 255, 0.12)",
                            border: "1px solid rgba(248, 227, 186, 0.34)",
                            borderRadius: "999px",
                            padding: "6px 12px",
                            fontSize: "0.77rem",
                            color: "#f8e3ba",
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <SmartScrollArea
                scrollRef={chatScrollBoxRef}
                style={{ padding: "22px 28px", display: "flex", flexDirection: "column", gap: "16px" }}
              >
                {loading ? (
                  <p style={{ color: "#66585c", fontSize: "0.9rem" }}>Loading conversation...</p>
                ) : messages.length === 0 ? (
                  <div style={{ maxWidth: "660px", width: "100%", margin: "4px auto", display: "flex", flexDirection: "column", gap: "16px" }}>
                    {lastSession && (
                      <div
                        style={{
                          background: "linear-gradient(135deg, #fdf5f7 0%, #f7e6eb 100%)",
                          border: "1px solid rgba(120, 54, 75, 0.22)",
                          borderRadius: "18px",
                          padding: "16px 20px",
                          textAlign: "left",
                          boxShadow: "0 6px 18px rgba(120, 54, 75, 0.06)",
                        }}
                      >
                        <p style={{ margin: "0 0 12px", fontSize: "0.9rem", color: "#3d262e", lineHeight: 1.5 }}>
                          <strong style={{ color: "#78364b" }}>Welcome back!</strong> Pichhli baar aapne{" "}
                          <em style={{ color: "#78364b", fontWeight: 600 }}>"{lastSession.title}"</em> par baat ki thi. Kya aap us par update dena chahengi?
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveSessionId(lastSession.session_id)}
                          style={{
                            background: "#78364b",
                            color: "#fff",
                            border: "none",
                            borderRadius: "999px",
                            padding: "8px 18px",
                            fontSize: "0.85rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            boxShadow: "0 4px 12px rgba(120, 54, 75, 0.22)",
                          }}
                        >
                          Continue Last Topic
                        </button>
                      </div>
                    )}

                    <form
                      onSubmit={handleCheckinSubmit}
                      style={{
                        background: "#ffffff",
                        border: "1px solid rgba(120, 54, 75, 0.18)",
                        borderRadius: "22px",
                        padding: "24px 26px",
                        textAlign: "left",
                        boxShadow: "0 14px 34px rgba(120, 54, 75, 0.08)",
                      }}
                    >
                      <h3 style={{ margin: "0 0 6px", fontSize: "1.42rem", color: "#78364b", fontWeight: 700 }}>
                        Quick Check-in Before We Begin
                      </h3>
                      <p style={{ margin: "0 0 16px", fontSize: "0.92rem", color: "#66585c" }}>
                        Aap aaj kaisa mehsoos kar rahi hain, aur aapka main goal kya hai?
                      </p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "18px" }}>
                        {CHECKIN_MOODS.map((m) => {
                          const active = selectedMood === m.label;
                          return (
                            <button
                              type="button"
                              key={m.id}
                              onClick={() => setSelectedMood(m.label)}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "7px",
                                padding: "9px 15px",
                                borderRadius: "999px",
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                                background: active ? "#78364b" : "#fdf7f8",
                                color: active ? "#fff" : "#4a2c35",
                                border: active ? "1px solid #78364b" : "1px solid rgba(120, 54, 75, 0.2)",
                                boxShadow: active ? "0 4px 12px rgba(120, 54, 75, 0.24)" : "none",
                              }}
                            >
                              <span>{m.emoji}</span>
                              <span>{m.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <input
                        type="text"
                        value={checkinGoal}
                        onChange={(e) => setCheckinGoal(e.target.value)}
                        placeholder={meta.placeholder}
                        style={{
                          width: "100%",
                          padding: "13px 16px",
                          borderRadius: "14px",
                          border: "1px solid rgba(120, 54, 75, 0.24)",
                          background: "#fcf9fa",
                          fontSize: "0.92rem",
                          color: "#2b2124",
                          outline: "none",
                          marginBottom: "16px",
                          boxSizing: "border-box",
                        }}
                      />

                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
                        <span style={{ fontSize: "0.78rem", color: "#78364b", fontWeight: 500 }}>
                          {previousChats.length > 0
                            ? "✓ Linked with your previous chat memory"
                            : "Your personalized roadmap will build automatically"}
                        </span>
                        <button
                          type="submit"
                          disabled={sending}
                          style={{
                            background: "#78364b",
                            color: "#fff",
                            border: "none",
                            borderRadius: "12px",
                            padding: "11px 22px",
                            fontSize: "0.9rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            boxShadow: "0 6px 16px rgba(120, 54, 75, 0.24)",
                          }}
                        >
                          {sending ? "Starting..." : "Start Counselling →"}
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <>
                    <div style={{ background: "#faf3f4", padding: "14px 18px", borderRadius: "16px", maxWidth: "78%", color: "#2b2124", lineHeight: 1.5, textAlign: "left" }}>
                      <strong style={{ display: "block", marginBottom: "3px", color: "#78364b", fontSize: "0.88rem" }}>
                        {meta.name}
                      </strong>
                      {meta.welcome}
                    </div>

                    {messages.map((m) => {
                      const isUser = m.role === "user";
                      return (
                        <div
                          key={m.id}
                          className="pw-chat-message"
                          style={{
                            alignSelf: isUser ? "flex-end" : "flex-start",
                            background: isUser ? "#78364b" : "#faf3f4",
                            color: isUser ? "#fff" : "#2b2124",
                            padding: "12px 17px",
                            borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                            maxWidth: "75%",
                            lineHeight: 1.5,
                            fontSize: "0.95rem",
                            textAlign: "left",
                            whiteSpace: "pre-wrap",
                            boxShadow: isUser ? "0 4px 14px rgba(120, 54, 75, 0.22)" : "0 2px 6px rgba(0,0,0,0.03)",
                          }}
                        >
                          {isUser ? m.message : <FormattedMessage text={m.message} />}
                        </div>
                      );
                    })}
                  </>
                )}

                {sending && (
                  <div style={{ alignSelf: "flex-start", background: "#faf3f4", color: "#66585c", padding: "10px 16px", borderRadius: "18px", fontSize: "0.86rem" }}>
                    {slowWakeHint ? "Connecting to Pathwise AI server (first load may take ~30s)..." : "Analyzing & building your plan..."}
                  </div>
                )}

                {!loading && !sending && messages.length > 0 && activeOptions.length > 0 && (
                  <div style={{ marginTop: "auto", paddingTop: "10px" }}>
                    <p style={{ fontSize: "0.78rem", color: "#66585c", marginBottom: "7px", textAlign: "left" }}>
                      Quick replies:
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {activeOptions.map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => sendMessage(opt)}
                          style={{
                            background: "#fdf7f8",
                            border: "1px solid rgba(120, 54, 75, 0.35)",
                            borderRadius: "999px",
                            padding: "7px 14px",
                            fontSize: "0.84rem",
                            color: "#78364b",
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </SmartScrollArea>
            )}

            {selectedFile && (
              <div
                style={{
                  padding: "8px 20px",
                  background: "#fdf7f8",
                  borderTop: "1px solid #f0e4e7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.84rem", color: "#78364b", fontWeight: 600, overflow: "hidden" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                  </svg>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {selectedFile.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  title="Remove file"
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#78364b",
                    fontSize: "1.1rem",
                    cursor: "pointer",
                    padding: "0 4px",
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </div>
            )}

            <form
              className="pw-chat-composer"
              onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
              style={{ padding: "12px 20px", borderTop: "1px solid #f0e4e7", display: "flex", gap: "10px", alignItems: "center", background: "#fff" }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt"
                onChange={handleFilePick}
                style={{ display: "none" }}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload marksheet, resume, PDF or image"
                aria-label="Attach a file"
                disabled={sending || isListening}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  border: selectedFile ? "1.5px solid #78364b" : "1px solid #e3d3d7",
                  background: selectedFile ? "#f6eaed" : "#fbf7f8",
                  color: "#78364b",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>

              {isListening ? (
                <div
                  className="pw-composer-listening"
                  style={{
                    flex: 1,
                    height: "46px",
                    padding: "0 16px",
                    borderRadius: "12px",
                    border: "1px solid rgba(120, 54, 75, 0.45)",
                    background: "#fdf7f8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <div className="pw-composer-listening-wave" style={{ display: "flex", alignItems: "center", gap: "3px", height: "28px", flex: 1, justifyContent: "center" }}>
                    {audioBars.map((height, idx) => (
                      <span
                        key={idx}
                        style={{
                          width: "3px",
                          height: `${height}px`,
                          background: "#78364b",
                          borderRadius: "999px",
                          transition: "height 0.08s ease",
                        }}
                      />
                    ))}
                  </div>
                  <span className="pw-composer-listening-label" style={{ fontSize: "0.78rem", color: "#78364b", fontWeight: 600, whiteSpace: "nowrap" }}>
                    Tap stop to finish
                  </span>
                </div>
              ) : (
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    counsellingMode === "avatar"
                      ? `Ask ${mentorName} or tap mic to speak...`
                      : selectedFile
                      ? "Add a note about your file (optional)..."
                      : "Share your thought or answer the follow-up..."
                  }
                  disabled={sending}
                  style={{
                    flex: 1,
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: "1px solid #e3d3d7",
                    fontSize: "0.95rem",
                    outline: "none",
                    background: "#fff",
                  }}
                />
              )}

              <button
                type="button"
                onClick={toggleVoiceMic}
                title={isListening ? "Stop recording" : "Speak to type"}
                aria-label={isListening ? "Stop recording" : "Speak to type"}
                disabled={sending}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  border: isListening ? "1.5px solid #78364b" : "1px solid #e3d3d7",
                  background: isListening ? "#78364b" : "#fbf7f8",
                  color: isListening ? "#fff" : "#78364b",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {isListening ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="5" y="5" width="14" height="14" rx="2" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="22" />
                  </svg>
                )}
              </button>

              <button
                type="submit"
                className="btn solid pw-composer-send"
                aria-label={sending ? "Sending message" : "Send message"}
                data-sending={String(sending)}
                disabled={sending || isListening || (!input.trim() && !selectedFile)}
                style={{ borderRadius: "12px", padding: "0 22px", height: "44px" }}
              >
                <span className="pw-send-text">{sending ? "..." : "Send"}</span>
                <span className="pw-mobile-send-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg></span>
              </button>
            </form>
          </>
        )}
      </div>

      {/* RIGHT PANEL — BURGUNDY THEME ROADMAP (Hidden automatically when a Tool is active) */}
      {!isToolView && (
        <aside
          className={`pw-panel-pop pw-panel-delay-2 pw-roadmap ${mobileTab === "chat" ? "pw-hide-mobile" : ""}`}
          style={{
            width: "305px",
            minWidth: "305px",
            background: "linear-gradient(170deg, #62273b 0%, #78364b 55%, #8c445b 100%)",
            borderRadius: "20px",
            border: "1px solid rgba(248, 227, 186, 0.25)",
            boxShadow: "0 14px 34px rgba(120, 54, 75, 0.24)",
            padding: "20px 18px",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflow: "hidden",
            color: "#fff8f9",
          }}
        >
          <div
            style={{
              marginBottom: "14px",
              paddingBottom: "12px",
              borderBottom: "1px solid rgba(248, 227, 186, 0.2)",
              textAlign: "left",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "0.68rem",
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: "#f6dba7",
                fontWeight: 700,
                marginBottom: "3px",
              }}
            >
              Live Session Notes & Roadmap
            </span>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
              <h3 style={{ margin: 0, fontSize: "1.1rem", color: "#ffffff" }}>Start-to-End Action Plan</h3>
              {roadmap.length > 0 && (
                <span
                  style={{
                    fontSize: "0.73rem",
                    background: "rgba(246, 219, 167, 0.22)",
                    color: "#f8e3ba",
                    border: "1px solid rgba(246, 219, 167, 0.4)",
                    padding: "3px 9px",
                    borderRadius: "999px",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {completedCount}/{roadmap.length} ({roadmapPct}%)
                </span>
              )}
            </div>
            {roadmap.length > 0 && (
              <div style={{ marginTop: "10px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ width: "100%", height: "6px", background: "rgba(255,255,255,0.16)", borderRadius: "999px", overflow: "hidden" }}>
                  <div style={{ width: `${roadmapPct}%`, height: "100%", background: "#f6dba7", borderRadius: "999px", transition: "width 0.3s ease" }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px" }}>
                  <button
                    type="button"
                    onClick={copyPlanToClipboard}
                    style={{
                      background: "rgba(255, 255, 255, 0.15)",
                      color: "#f8e3ba",
                      border: "1px solid rgba(248, 227, 186, 0.35)",
                      borderRadius: "10px",
                      padding: "7px 8px",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    📋 Copy Plan
                  </button>
                  <button
                    type="button"
                    onClick={exportRoadmapPdf}
                    style={{
                      background: "#f6dba7",
                      color: "#4b1d2c",
                      border: "none",
                      borderRadius: "10px",
                      padding: "7px 8px",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    ⬇ Save PDF
                  </button>
                </div>
              </div>
            )}
          </div>

          <SmartScrollArea
            pillColor="rgba(248, 227, 186, 0.45)"
            style={{ display: "flex", flexDirection: "column", gap: "10px", paddingRight: "4px" }}
          >
            {roadmap.length === 0 ? (
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.12)",
                  border: "1px solid rgba(248, 227, 186, 0.22)",
                  padding: "16px",
                  borderRadius: "14px",
                  fontSize: "0.86rem",
                  color: "rgba(255, 245, 247, 0.92)",
                  textAlign: "left",
                  lineHeight: 1.55,
                }}
              >
                Check-in ya interactive tool submit karte hi yahan aapka poora <strong style={{ color: "#f8e3ba" }}>Step-by-Step Roadmap</strong> live banta aur har follow-up ke saath update hota dikhega!
              </div>
            ) : (
              roadmap.map((item) => (
                <label
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "11px 12px",
                    borderRadius: "12px",
                    background: item.is_done ? "rgba(42, 14, 24, 0.42)" : "rgba(255, 255, 255, 0.14)",
                    border: item.is_done ? "1px solid rgba(248, 227, 186, 0.18)" : "1px solid rgba(248, 227, 186, 0.28)",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.86rem",
                    color: item.is_done ? "rgba(255, 240, 243, 0.62)" : "#ffffff",
                    textDecoration: item.is_done ? "line-through" : "none",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(item.is_done)}
                    onChange={() => toggleRoadmapCheck(item)}
                    style={{ marginTop: "3px", accentColor: "#f6dba7", cursor: "pointer" }}
                  />
                  <span>{item.step_text}</span>
                </label>
              ))
            )}
          </SmartScrollArea>

          <form onSubmit={handleAddCustomStep} style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px solid rgba(248, 227, 186, 0.2)", display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ display: "flex", gap: "5px" }}>
              {["High", "Quick Win"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setCustomStepPriority(tag)}
                  style={{
                    border: "none",
                    borderRadius: "999px",
                    padding: "3px 9px",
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
                style={{
                  flex: 1,
                  padding: "7px 10px",
                  borderRadius: "10px",
                  border: "1px solid rgba(248, 227, 186, 0.3)",
                  background: "rgba(255, 255, 255, 0.12)",
                  color: "#fff",
                  fontSize: "0.8rem",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#f6dba7",
                  color: "#4b1d2c",
                  border: "none",
                  borderRadius: "10px",
                  padding: "0 12px",
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                Add
              </button>
            </div>
          </form>
        </aside>
      )}
    </section>
  );
}

/* PROGRESS TRACKER DATA & CIRCULAR RING COMPONENT */
const PROGRESS_METRICS = [
  { label: "Wellbeing", pct: 72, color: "#f2a999" },
  { label: "Goals", pct: 58, color: "#f6d388" },
  { label: "Consistency", pct: 85, color: "#d5c7f7" },
];

const TRACKER_GOALS = [
  { title: "Finish career quiz", pct: 80, barColor: "#e89a8c" },
  { title: "7-day journal streak", pct: 60, barColor: "#e89a8c" },
  { title: "Weekly study plan", pct: 40, barColor: "#e89a8c" },
];

const STREAK_BADGES = [
  { label: "First check-in", earned: true },
  { label: "3-day streak", earned: true },
  { label: "Goal setter", earned: false },
];

function CircularProgressRing({ pct, color, label }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <div
      style={{
        background: "rgba(255, 255, 255, 0.05)",
        border: "1px solid rgba(248, 227, 186, 0.16)",
        borderRadius: "16px",
        padding: "16px 12px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      <div style={{ position: "relative", width: "92px", height: "92px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="92" height="92" viewBox="0 0 92 92" style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="8"
          />
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
        </svg>
        <span
          style={{
            position: "absolute",
            fontSize: "1.08rem",
            fontWeight: 700,
            color: "#fff8f9",
          }}
        >
          {pct}%
        </span>
      </div>
      <span style={{ fontSize: "0.84rem", fontWeight: 600, color: "rgba(255, 244, 246, 0.9)" }}>
        {label}
      </span>
    </div>
  );
}

/* SHIFTED PROGRESS TRACKER SECTION ("A peek at your progress") FOR LOWER POSITION ON HOME PAGE */
function ProgressPeekSection() {
  const [completedGoals, setCompletedGoals] = useState([false, false, false]);

  const toggleGoalBar = (idx) => {
    setCompletedGoals((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };
  const trackerDoneCount = completedGoals.filter(Boolean).length;

  return (
    <section style={{ padding: "48px 0 64px", background: "#fbf5f6" }}>
      <div className="wrap">
        <div style={{ textAlign: "left", marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 10px", fontSize: "clamp(1.7rem, 3vw, 2.25rem)", color: "#4b1d2c" }}>
            A peek at your progress
          </h2>
          <span
            style={{
              display: "inline-block",
              background: "#f6e7ea",
              color: "#78364b",
              border: "1px solid rgba(120, 54, 75, 0.18)",
              borderRadius: "999px",
              padding: "5px 14px",
              fontSize: "0.78rem",
              fontWeight: 600,
            }}
          >
            Sample data for demonstration only. Live progress saves inside your AI workspace.
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 310px), 1fr))",
            gap: "28px",
            alignItems: "center",
          }}
        >
          <div className="pw-progress-rings"
            style={{
              background: "linear-gradient(155deg, #4b1d2c 0%, #63283c 60%, #78364b 100%)",
              borderRadius: "22px",
              padding: "22px",
              boxShadow: "0 18px 38px rgba(75, 29, 44, 0.22)",
              border: "1px solid rgba(248, 227, 186, 0.22)",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px",
            }}
          >
            {PROGRESS_METRICS.map((m) => (
              <CircularProgressRing key={m.label} pct={m.pct} color={m.color} label={m.label} />
            ))}
          </div>

          <div style={{ textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
              <h3 style={{ margin: 0, fontSize: "1.2rem", color: "#4b1d2c", fontWeight: 700 }}>
                Goals • {trackerDoneCount} of {TRACKER_GOALS.length} done
              </h3>
              <span style={{ fontSize: "0.78rem", color: "#78364b", fontWeight: 600 }}>
                Click a goal to toggle
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "16px" }}>
              {TRACKER_GOALS.map((g, idx) => {
                const isDone = completedGoals[idx];
                const displayPct = isDone ? 100 : g.pct;
                return (
                  <div
                    key={g.title}
                    onClick={() => toggleGoalBar(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && toggleGoalBar(idx)}
                    style={{
                      background: "#ffffff",
                      border: isDone ? "1.5px solid #78364b" : "1px solid rgba(120, 54, 75, 0.14)",
                      borderRadius: "14px",
                      padding: "13px 16px",
                      boxShadow: "0 4px 14px rgba(120, 54, 75, 0.05)",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: "0.93rem",
                          color: isDone ? "#78364b" : "#2b2124",
                          textDecoration: isDone ? "line-through" : "none",
                        }}
                      >
                        {isDone ? `✓ ${g.title}` : g.title}
                      </span>
                      <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "#78364b" }}>
                        {displayPct}%
                      </span>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: "8px",
                        background: "#f4e6ea",
                        borderRadius: "999px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${displayPct}%`,
                          height: "100%",
                          background: isDone ? "#78364b" : g.barColor,
                          borderRadius: "999px",
                          transition: "width 0.35s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {STREAK_BADGES.map((b) => (
                <span
                  key={b.label}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    background: b.earned ? "#f5e3c6" : "#fff",
                    color: b.earned ? "#4b1d2c" : "#87767b",
                    border: b.earned ? "1px solid #e2be84" : "1px solid rgba(120, 54, 75, 0.2)",
                  }}
                >
                  <span>{b.earned ? "★" : "☆"}</span>
                  <span>{b.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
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
  const mentorName = selectedFrameGender === "male" ? "Ethan" : "Ava";

  const toggle = (i) => {
    setDone((previous) => previous.map((value, j) => (i === j ? !value : value)));
  };

  const startWithSelectedAvatar = () => {
    if (user) {
      onOpenChat("career", "avatar", selectedFrameGender);
    } else {
      onAuth("signup");
    }
  };

  return (
    <section id="home" className="pw-hero" aria-labelledby="pw-hero-heading">
      <div className="pw-hero-inner">
        <div className="pw-hero-copy">
          <h1 id="pw-hero-heading">
            <span>Your Journey.</span>
            <span>Your Growth.</span>
            <span>Your Future.</span>
          </h1>
          <p className="pw-hero-lead">
            Find clarity in your career, business and personal growth with AI-powered guidance.
          </p>
          <div className="pw-hero-actions">
            <button
              type="button"
              className="pw-hero-button pw-hero-primary"
              onClick={() => (user ? onOpenChat("career", "text") : onAuth("signup"))}
            >
              Start AI counselling
            </button>
            {!user && (
              <button
                type="button"
                className="pw-hero-button pw-hero-outline"
                onClick={() => onEnterDemo("career")}
              >
                Try live demo
              </button>
            )}
            {user ? (
              <button type="button" className="pw-hero-button pw-hero-outline" onClick={() => go("services")}>
                Explore services
              </button>
            ) : (
              <button type="button" className="pw-hero-explore" onClick={() => go("services")}>
                Explore services <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>

          <ul className="pw-hero-benefits" aria-label="Features">
            <li><Icon name="spark" /><span>11+ AI tools</span></li>
            <li><Icon name="users" /><span>2 voice mentors</span></li>
            <li><Icon name="chart" /><span>PDF roadmaps</span></li>
          </ul>
        </div>

        <div className="pw-hero-product">
          <aside className="pw-hero-preview" aria-label="AI mentor preview">
            <div className="pw-hero-preview-heading">
              <h2>Meet your AI mentor</h2>
              <span className="pw-hero-preview-label">Preview</span>
            </div>
            <div className="pw-hero-mentor-switch" role="group" aria-label="Choose your AI mentor">
              {[
                { gender: "female", name: "Ava" },
                { gender: "male", name: "Ethan" },
              ].map((mentor) => (
                <button
                  type="button"
                  key={mentor.gender}
                  aria-pressed={selectedFrameGender === mentor.gender}
                  onClick={() => setSelectedFrameGender(mentor.gender)}
                  className={selectedFrameGender === mentor.gender ? "pw-hero-mentor-option is-selected" : "pw-hero-mentor-option"}
                >
                  {mentor.name}
                </button>
              ))}
            </div>

            <div className="pw-hero-mentor-body">
              <MentorPortrait gender={selectedFrameGender} className="pw-hero-portrait" />
              <div className="pw-hero-conversation" aria-live="polite">
                <p className="pw-hero-bubble">
                  Hi, I’m {mentorName}. What would you like to work on today?
                </p>
                <div className="pw-hero-voice-preview" aria-hidden="true">
                  <div className="pw-hero-waveform">
                    {[9, 17, 27, 36, 24, 42, 30, 18, 9].map((height, index) => (
                      <span key={index} style={{ height: `${height}px` }} />
                    ))}
                  </div>
                  <span className="pw-hero-mic-circle">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="9" y="2" width="6" height="12" rx="3" />
                      <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <button type="button" className="pw-hero-button pw-hero-primary pw-hero-voice-button" onClick={startWithSelectedAvatar}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="2" width="6" height="12" rx="3" />
                <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6" />
              </svg>
              Start voice session
            </button>
            {!user && <p className="pw-hero-signup-note">Create an account to start voice counselling.</p>}
          </aside>

          <aside className="pw-hero-roadmap" aria-label="Sample growth roadmap">
            <div className="pw-hero-roadmap-heading"><h2>Your next steps</h2><span>Example roadmap</span></div>
            <div className="pw-hero-steps" role="group" aria-label="Explore the roadmap">
              {["Explore", "Plan", "Grow"].map((label, index) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={stageIdx === index}
                  aria-controls="pw-hero-stage"
                  className={stageIdx === index ? "pw-hero-step is-active" : "pw-hero-step"}
                  onClick={() => setStageIdx(index)}
                >
                  <span className="pw-hero-step-dot" aria-hidden="true">{index + 1}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div id="pw-hero-stage" className="pw-hero-stage-detail" aria-live="polite">
              <strong>{HERO_STAGES[stageIdx].title}</strong>
              <p>{HERO_STAGES[stageIdx].desc}</p>
            </div>
            <details className="pw-hero-plan">
              <summary>
                <span>Today's growth plan</span>
                <span className="pw-hero-plan-count">{count} of {GOALS.length} done</span>
              </summary>
              <div className="pw-hero-plan-content">
                <div className="pw-hero-progress" role="progressbar" aria-label="Sample goal completion" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                  <span style={{ width: `${pct}%` }} />
                </div>
                <ul>
                  {GOALS.map((goal, index) => (
                    <li key={goal}>
                      <button
                        type="button"
                        className={done[index] ? "pw-hero-goal is-done" : "pw-hero-goal"}
                        aria-pressed={done[index]}
                        onClick={() => toggle(index)}
                      >
                        <span className="pw-hero-checkbox" aria-hidden="true">{done[index] ? "✓" : ""}</span>
                        {goal}
                      </button>
                    </li>
                  ))}
                </ul>
                <p>{pct === 100 ? "Wonderful. A full day of progress." : "Tap a goal to tick it off."}</p>
              </div>
            </details>
          </aside>
        </div>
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
          Pathwise is a guidance and counselling platform for students, professionals and anyone working on themselves. Talk 1-on-1 with Ava or Ethan—our Live AI Avatar Mentors—or use structured student, business and self-development tools, and keep your goals, notes and progress together.
        </p>
        <div style={{ marginTop: "18px" }}>
          <button
            type="button"
            className="btn outline"
            onClick={onOpenAboutPage}
          >
            Meet Our 4-Member Team →
          </button>
        </div>
      </div>
    </section>
  );
}

const CARD_STYLES = [
  {
    background:
      "radial-gradient(circle at 12% 14%, rgba(235, 195, 132, 0.85) 0%, transparent 56%), radial-gradient(circle at 88% 22%, rgba(232, 162, 186, 0.88) 0%, transparent 58%), radial-gradient(circle at 46% 88%, rgba(202, 194, 240, 0.92) 0%, transparent 62%), radial-gradient(circle at 92% 90%, rgba(236, 192, 140, 0.8) 0%, transparent 54%), #f6e7ea",
    boxShadow: "0 26px 52px -8px rgba(120, 54, 75, 0.25), 0 12px 24px -6px rgba(43, 33, 36, 0.1)",
  },
  {
    background:
      "radial-gradient(circle at 86% 14%, rgba(235, 195, 132, 0.85) 0%, transparent 56%), radial-gradient(circle at 16% 24%, rgba(232, 162, 186, 0.88) 0%, transparent 58%), radial-gradient(circle at 54% 88%, rgba(202, 194, 240, 0.92) 0%, transparent 62%), radial-gradient(circle at 10% 90%, rgba(236, 192, 140, 0.8) 0%, transparent 54%), #f6e7ea",
    boxShadow: "0 26px 52px -8px rgba(120, 54, 75, 0.25), 0 12px 24px -6px rgba(43, 33, 36, 0.1)",
  },
  {
    background:
      "radial-gradient(circle at 20% 16%, rgba(202, 194, 240, 0.9) 0%, transparent 56%), radial-gradient(circle at 86% 24%, rgba(235, 195, 132, 0.85) 0%, transparent 56%), radial-gradient(circle at 48% 88%, rgba(232, 162, 186, 0.88) 0%, transparent 60%), radial-gradient(circle at 90% 88%, rgba(202, 194, 240, 0.82) 0%, transparent 54%), #f6e7ea",
    boxShadow: "0 26px 52px -8px rgba(120, 54, 75, 0.25), 0 12px 24px -6px rgba(43, 33, 36, 0.1)",
  },
];

function Services({ onAuth, user, onOpenChat, onOpenServiceDetail }) {
  const shortDescriptions = {
    career:
      "Calm, practical help for exam stress, study habits and choosing a course or career.",
    business:
      "1-on-1 step-by-step guidance from shop setup to launch, with a live action roadmap.",
    self_dev:
      "Build habits, resilience and direction, one small step at a time.",
  };

  // Move the card surface, but measure the stationary wrapper for stable tilt.
  const handleCardMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const shell = event.currentTarget;
    const rect = shell.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    shell.style.setProperty("--pw-tilt-x", `${(0.5 - y) * 10}deg`);
    shell.style.setProperty("--pw-tilt-y", `${(x - 0.5) * 10}deg`);
  };

  const resetCardMove = (event) => {
    event.currentTarget.style.setProperty("--pw-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--pw-tilt-y", "0deg");
  };

  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="head">
          <h2>Three ways we can help</h2>
          <p>Pick a counseling track to start your session or explore what's included.</p>
        </div>

        <div className="pw-motion-grid">
          {SERVICES.slice(0, 3).map((s) => (
            <div
              key={s.id || s.title}
              className="pw-motion-shell"
              onPointerMove={handleCardMove}
              onPointerLeave={resetCardMove}
              onPointerCancel={resetCardMove}
            >
              <article
                className="pw-motion-card"
                onClick={() => (user ? onOpenChat(s.id, "text") : onOpenServiceDetail(s.id))}
              >
                <div className="pw-motion-content">
                  <div className="pw-motion-icon">
                    <Icon name={s.icon} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{shortDescriptions[s.id] || s.text}</p>
                </div>

                <div
                  className="pw-motion-actions"
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    className="pw-motion-details"
                    onClick={() => onOpenServiceDetail(s.id)}
                  >
                    See what's included
                  </button>
                  <button
                    type="button"
                    className="pw-motion-start"
                    onClick={() => (user ? onOpenChat(s.id, "text") : onOpenServiceDetail(s.id))}
                  >
                    Get started
                  </button>
                </div>
              </article>
            </div>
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
                <button className={i === step ? "step active" : "step"} onClick={() => setStep(i)}>
                  <span className="num">{i + 1}</span>{s.title}
                </button>
              </li>
            ))}
          </ol>
          <div className="panel" key={step}>
            <h3>{STEPS[step].title}</h3>
            <p>{STEPS[step].text}</p>
            <button className="btn gold" onClick={() => setStep((step + 1) % STEPS.length)}>
              {step === STEPS.length - 1 ? "Back to the start" : "Next step"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Why({ onOpenPage }) {
  const targets = ["mentors", "privacy", "resources", "service-detail"];
  return (
    <section className="section" style={{ paddingTop: "24px" }}>
      <div className="wrap">
        <div className="head">
          <h2>Why choose Pathwise</h2>
          <p>Built to feel safe, simple and genuinely useful.</p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: "26px",
            paddingTop: "8px",
          }}
        >
          {WHY.map((w, idx) => (
            <div
              key={w.title}
              onClick={() => onOpenPage(targets[idx] || "about")}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
                padding: "8px 4px",
                borderTop: "2px solid rgba(120, 54, 75, 0.16)",
                paddingTop: "18px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(120, 54, 75, 0.1)",
                  color: "#78364b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon name={w.icon} />
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "1.04rem", color: "#4b1d2c" }}>{w.title}</h3>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#5c4d52", lineHeight: 1.55 }}>{w.text}</p>
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#78364b", display: "inline-block", marginTop: "8px" }}>
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ onNavigateHome, onOpenPage }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSent(true);
        setEmail("");
      }
    } catch {
      alert("Backend server is not reachable. Make sure Uvicorn is running.");
    }
  };
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <div className="logo static"><span className="logo-mark"><Icon name="spark" /></span>Pathwise</div>
          <p className="foot-text">Guidance, 1-on-1 Live AI Avatar counselling (Ava & Ethan) and personal growth in one place.</p>
        </div>
        <div>
          <h4>Explore Pathwise</h4>
          <button onClick={() => onNavigateHome("home")}>Home</button>
          <button onClick={() => onOpenPage("about")}>About & Mission</button>
          <button onClick={() => onOpenPage("service-detail")}>Services & Tools</button>
          <button onClick={() => onOpenPage("mentors")}>AI Mentors (Ava & Ethan)</button>
          <button onClick={() => onOpenPage("resources")}>Resources & Playbooks</button>
          <button onClick={() => onOpenPage("reviews")}>User Reviews</button>
          <button onClick={() => onOpenPage("faqs")}>FAQs</button>
          <button onClick={() => onOpenPage("plans")}>Plans & Pricing</button>
        </div>
        <div>
          <h4>Legal & Contact</h4>
          <button onClick={() => onOpenPage("privacy")}>Privacy Policy</button>
          <button onClick={() => onOpenPage("terms")}>Terms of Service</button>
          <a href="mailto:support@pathwise.ai">support@pathwise.ai</a>
          <span>Mumbai, India</span>
        </div>
        <div>
          <h4>Get gentle updates</h4>
          {sent ? (
            <p className="thanks">Thank you. You are on the list.</p>
          ) : (
            <form onSubmit={submit} className="news">
              <input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
              <button className="btn gold small">Join</button>
            </form>
          )}
        </div>
      </div>
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} Pathwise Counseling Platform.</span>
        <span>Pathwise offers guidance and self-help support, not emergency or medical care.</span>
      </div>
    </footer>
  );
}


const PLAYBOOK_RESOURCES = [
  {
    id: "career-switch",
    category: "Students & Career",
    readTime: "6 min read",
    title: "30-Day Career & Stream Clarity Playbook",
    summary: "Stop overthinking options. Use a 3-step skill + interest matrix to pick your next academic or career direction.",
    steps: [
      "List your top 3 subjects or work tasks that give you energy rather than draining you.",
      "Map each option against 2 real-world roles and check entry skills needed in the next 90 days.",
      "Run a 15-minute Aptitude & Career Finder session inside Pathwise to lock your weekly study blocks.",
    ],
    track: "career",
    prompt: "Help me build a 30-day career clarity roadmap based on my strengths and interests.",
  },
  {
    id: "startup-breakeven",
    category: "Business",
    readTime: "8 min read",
    title: "Founder Break-Even & Pricing Guide",
    summary: "Calculate your exact unit economics, fixed costs, and monthly sales target before spending on ads.",
    steps: [
      "Separate fixed monthly overhead (rent, tools, salaries) from variable cost per unit.",
      "Test 3 pricing tiers using contribution margin = Price - Variable Cost.",
      "Simulate worst-case and best-case months in the Pathwise Break-Even Calculator.",
    ],
    track: "business",
    prompt: "Walk me through calculating break-even point and pricing strategy for my business.",
  },
  {
    id: "cbt-reframe",
    category: "Self-Growth",
    readTime: "5 min read",
    title: "5-Minute CBT Overthinking Reset",
    summary: "Break anxious loops before exams or big presentations with evidence-based thought reframing.",
    steps: [
      "Write down the exact worst-case thought triggering stress right now.",
      "List 2 objective facts that challenge that thought and 1 small action you control today.",
      "Practice the 4-4-6 breathing cadence with Ava or Ethan before returning to work.",
    ],
    track: "self_dev",
    prompt: "I am overthinking and feeling overwhelmed. Guide me through a 5-minute CBT thought reframe.",
  },
  {
    id: "exam-sprint",
    category: "Students & Career",
    readTime: "7 min read",
    title: "Exam Week Active-Recall Blueprint",
    summary: "Replace passive re-reading with spaced repetition and 50-minute focus sprints.",
    steps: [
      "Divide your syllabus into Red (weak), Yellow (okay), and Green (strong) topics.",
      "Spend 70% of your morning energy on Red topics using closed-book recall.",
      "Use the built-in Pathwise Focus Timer and tick off daily milestones.",
    ],
    track: "career",
    prompt: "Create an active-recall exam week study schedule for my upcoming tests.",
  },
  {
    id: "customer-discovery",
    category: "Business",
    readTime: "6 min read",
    title: "Customer Discovery Interview Script",
    summary: "Ask non-leading questions that uncover what customers will actually pay for.",
    steps: [
      "Never pitch your solution in the first 10 minutes—ask about their last painful workflow.",
      "Identify what workarounds or spreadsheets they already pay for or spend hours on.",
      "Roleplay a tough investor or customer call inside Business Scenario Simulator.",
    ],
    track: "business",
    prompt: "Roleplay a customer discovery interview with me and critique my questions.",
  },
  {
    id: "confidence-loop",
    category: "Self-Growth",
    readTime: "5 min read",
    title: "Daily Confidence & Habit Loop",
    summary: "Build unshakeable self-trust using micro-promises you can keep even on low-energy days.",
    steps: [
      "Pick one 10-minute keystone habit anchored to an existing morning routine.",
      "Track your daily streak without breaking two days in a row.",
      "Review weekly wins inside your Pathwise Session Summary.",
    ],
    track: "self_dev",
    prompt: "Help me design a realistic 10-minute daily habit loop to build consistency.",
  },
];

const HOME_TESTIMONIALS = [
  {
    id: "t1",
    group: "Students",
    name: "Riya Sharma",
    role: "Final Year B.Tech Student",
    quote: "I was stuck between MBA prep and software roles. One 15-minute session with Ava gave me a weekly plan I actually followed.",
  },
  {
    id: "t2",
    group: "Founders",
    name: "Kabir Mehta",
    role: "D2C Skincare Founder",
    quote: "The Break-Even Calculator and Ethan's pricing roleplay saved us from underpricing our launch bundle.",
  },
  {
    id: "t3",
    group: "Self-Growth",
    name: "Zoya Khan",
    role: "Product Designer",
    quote: "Having a private, calm space for CBT reframing at 11 PM without judgement changed how I handle burnout.",
  },
];

const HOME_FAQS = [
  {
    q: "How do 1-on-1 Live AI Avatar sessions with Ava & Ethan work?",
    a: "Click 'Talk 1-on-1' anywhere on Pathwise to start a live voice-enabled session with Ava or Ethan. They listen via your browser mic, respond naturally with speech, and build a live action roadmap beside the conversation.",
  },
  {
    q: "Can I try Pathwise without creating an account first?",
    a: "Yes! Click 'Try Demo' in the top bar or Hero section to open the full AI Counselor Workspace immediately as a Demo Guest.",
  },
  {
    q: "Are my counseling notes and business metrics private?",
    a: "Yes. Your personal reflections, uploaded files, and tool calculations stay private to your workspace session.",
  },
  {
    q: "Can I switch between Student, Business, and Self-Development tracks?",
    a: "Anytime! You can switch tracks inside the workspace or press Ctrl+K (⌘K) to jump directly to any of the 11 interactive tools.",
  },
];

function JourneyDiagramSection({ onOpenPage, onEnterDemo }) {
  const nodes = [
    {
      step: "1. Share Your Goal",
      desc: "Pick Student, Business, or Self-Dev and tell us where you feel stuck.",
      icon: "🎯",
      action: () => onEnterDemo("career"),
    },
    {
      step: "2. 1-on-1 Call with Ava or Ethan",
      desc: "Talk live with voice & expressions or chat calmly at your own pace.",
      icon: "🎙️",
      action: () => onOpenPage("mentors"),
    },
    {
      step: "3. Interactive Tools & Live Roadmap",
      desc: "Turn advice into a clear weekly checklist, calculators, and daily habits.",
      icon: "🧭",
      action: () => onOpenPage("service-detail"),
    },
  ];

  return (
    <section className="section" style={{ paddingTop: "36px", paddingBottom: "28px" }}>
      <div className="wrap">
        <div className="head" style={{ marginBottom: "34px" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8a5a14" }}>
            How Everything Connects
          </span>
          <h2 style={{ marginTop: "6px" }}>A Clear, Connected Journey</h2>
          <p>No clutter — just three connected steps from confusion to daily clarity.</p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: "28px",
            alignItems: "start",
            position: "relative",
          }}
        >
          {nodes.map((n, idx) => (
            <div
              key={n.step}
              onClick={n.action}
              style={{
                cursor: "pointer",
                textAlign: "center",
                padding: "8px 12px",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "76px",
                  height: "76px",
                  margin: "0 auto 16px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #fcf6f2, #f6dba7)",
                  border: "2px solid #d8a657",
                  boxShadow: "0 10px 24px rgba(120, 54, 75, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.9rem",
                  position: "relative",
                }}
              >
                {n.icon}
                {idx < nodes.length - 1 && (
                  <span
                    className="pw-hide-mobile"
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-95px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "76px",
                      height: "2px",
                      background: "linear-gradient(90deg, #d8a657, rgba(120, 54, 75, 0.35))",
                    }}
                  />
                )}
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: "1.12rem", color: "#4b1d2c" }}>{n.step}</h3>
              <p style={{ margin: 0, fontSize: "0.92rem", color: "#5c4d52", lineHeight: 1.6, maxWidth: "280px", marginInline: "auto" }}>
                {n.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection({ onEnterDemo }) {
  return (
    <section className="section" style={{ paddingTop: "24px", paddingBottom: "36px" }}>
      <div className="wrap">
        <div className="head" style={{ marginBottom: "28px" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#78364b" }}>
            The Transformation
          </span>
          <h2 style={{ marginTop: "6px" }}>A Shift in Perspective</h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "32px",
            borderTop: "1px solid rgba(120, 54, 75, 0.16)",
            borderBottom: "1px solid rgba(120, 54, 75, 0.16)",
            padding: "28px 0",
          }}
        >
          <div style={{ paddingRight: "16px" }}>
            <h3 style={{ margin: "0 0 14px", fontSize: "1.2rem", color: "#66585c" }}>Before Pathwise</h3>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "12px", color: "#5c4d52", fontSize: "0.95rem", lineHeight: 1.6 }}>
              <li><span style={{ color: "#9c3d52", fontWeight: 700, marginRight: "8px" }}>✕</span> Feeling overwhelmed by scattered advice and unclear choices</li>
              <li><span style={{ color: "#9c3d52", fontWeight: 700, marginRight: "8px" }}>✕</span> No structured weekly roadmap or accountability</li>
              <li><span style={{ color: "#9c3d52", fontWeight: 700, marginRight: "8px" }}>✕</span> Overthinking big career or business decisions alone</li>
            </ul>
          </div>

          <div style={{ borderLeft: "1.5px solid rgba(216, 166, 87, 0.55)", paddingLeft: "24px" }}>
            <h3 style={{ margin: "0 0 14px", fontSize: "1.2rem", color: "#78364b" }}>With Pathwise</h3>
            <ul style={{ listStyle: "none", margin: "0 0 18px", padding: 0, display: "flex", flexDirection: "column", gap: "12px", color: "#2b2124", fontSize: "0.95rem", lineHeight: 1.6 }}>
              <li><span style={{ color: "#8a5a14", fontWeight: 700, marginRight: "8px" }}>✓</span> Personalized pathways designed around your exact situation</li>
              <li><span style={{ color: "#8a5a14", fontWeight: 700, marginRight: "8px" }}>✓</span> Direct 1-on-1 sessions with Ava, Ethan & 11 interactive tools</li>
              <li><span style={{ color: "#8a5a14", fontWeight: 700, marginRight: "8px" }}>✓</span> Clear confidence with a living, trackable roadmap</li>
            </ul>
            <button type="button" onClick={() => onEnterDemo("career")} className="btn solid small">
              Experience It Free →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsPage({ onBackHome, onEnterDemo }) {
  const [filter, setFilter] = useState("All");
  const filteredStories = filter === "All" ? HOME_TESTIMONIALS : HOME_TESTIMONIALS.filter((t) => t.group === filter);

  return (
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button
          type="button"
          onClick={onBackHome}
          style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
        >
          ← Back to Home
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "14px", marginBottom: "26px" }}>
          <div>
            <span style={{ background: "#f6dba7", color: "#4b1d2c", padding: "4px 12px", borderRadius: "999px", fontSize: "0.76rem", fontWeight: 700 }}>
              Community Stories
            </span>
            <h1 style={{ margin: "10px 0 6px", fontSize: "2.1rem", color: "#4b1d2c" }}>Student & Founder Reviews</h1>
            <p style={{ margin: 0, color: "#5c4d52" }}>See how learners, founders, and professionals use Ava, Ethan, and Pathwise tools.</p>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["All", "Students", "Founders", "Self-Growth"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(120, 54, 75, 0.22)",
                  background: filter === tab ? "#78364b" : "#fff",
                  color: filter === tab ? "#fff" : "#78364b",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "18px", marginBottom: "32px" }}>
          {filteredStories.map((t) => (
            <div key={t.id} className="pw-blend-card" style={{ borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
              <p style={{ margin: 0, fontSize: "0.96rem", color: "#3d2f34", lineHeight: 1.65 }}>"{t.quote}"</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.82rem" }}>
                <strong style={{ color: "#78364b" }}>{t.name} • {t.role}</strong>
                <span style={{ background: "#fff", color: "#78364b", padding: "3px 10px", borderRadius: "999px", fontWeight: 700 }}>{t.group}</span>
              </div>
            </div>
          ))}
        </div>

        <button type="button" className="btn solid" onClick={() => onEnterDemo("career")}>
          Try Your Own Session Free →
        </button>
      </div>
    </main>
  );
}

function FaqsPage({ onBackHome, onOpenPage }) {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap" style={{ maxWidth: "820px" }}>
        <button
          type="button"
          onClick={onBackHome}
          style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
        >
          ← Back to Home
        </button>

        <div style={{ marginBottom: "26px" }}>
          <span style={{ background: "#f6dba7", color: "#4b1d2c", padding: "4px 12px", borderRadius: "999px", fontSize: "0.76rem", fontWeight: 700 }}>
            Help Center
          </span>
          <h1 style={{ margin: "10px 0 8px", fontSize: "2.1rem", color: "#4b1d2c" }}>Frequently Asked Questions</h1>
          <p style={{ margin: 0, color: "#5c4d52" }}>Everything you need to know about Ava, Ethan, privacy, and your counseling workspace.</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="pw-blend-card" style={{ borderRadius: "16px", overflow: "hidden" }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    padding: "16px 20px",
                    background: "transparent",
                    border: "none",
                    textAlign: "left",
                    fontWeight: 700,
                    fontSize: "0.96rem",
                    color: "#2b2124",
                    cursor: "pointer",
                  }}
                >
                  <span>{item.q}</span>
                  <span style={{ color: "#78364b", fontWeight: 700, fontSize: "1.2rem" }}>{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div style={{ padding: "0 20px 16px", fontSize: "0.92rem", color: "#4d3f44", lineHeight: 1.65 }}>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button type="button" className="btn outline" onClick={() => onOpenPage("plans")}>
          View Free & Pro Plans →
        </button>
      </div>
    </main>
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
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button
          type="button"
          onClick={onBackHome}
          style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
        >
          ← Back to Home
        </button>

        {/* Track Switcher Tabs */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "22px" }}>
          {[
            { id: "career", label: "🎓 Student & Career" },
            { id: "business", label: "📈 Business & Startup" },
            { id: "self_dev", label: "🌱 Self-Development" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTrack(t.id)}
              style={{
                padding: "10px 18px",
                borderRadius: "999px",
                border: "1px solid rgba(120, 54, 75, 0.25)",
                background: track === t.id ? "#78364b" : "#fff",
                color: track === t.id ? "#fff" : "#78364b",
                fontWeight: 700,
                fontSize: "0.88rem",
                cursor: "pointer",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Hero Card for Selected Track */}
        <div style={{ background: "#fff", borderRadius: "24px", padding: "28px", border: "1px solid rgba(120, 54, 75, 0.15)", marginBottom: "28px", boxShadow: "0 16px 38px rgba(43, 14, 24, 0.06)" }}>
          <span style={{ background: "#f6dba7", color: "#4b1d2c", padding: "4px 12px", borderRadius: "999px", fontSize: "0.76rem", fontWeight: 700 }}>
            Interactive Track Deep-Dive
          </span>
          <h1 style={{ margin: "12px 0 8px", fontSize: "2rem", color: "#4b1d2c" }}>{serviceMeta.title}</h1>
          <p style={{ margin: "0 0 18px", color: "#5c4d52", maxWidth: "680px", lineHeight: 1.65 }}>{serviceMeta.text}</p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn solid"
              onClick={() => (user ? onOpenChat(track, "text") : onEnterDemo(track))}
            >
              Launch {track === "career" ? "Student" : track === "business" ? "Business" : "Self-Dev"} Workspace →
            </button>
            <button
              type="button"
              className="btn outline"
              onClick={() => (user ? onOpenChat(track, "avatar", "female") : onEnterDemo(track))}
            >
              Talk 1-on-1 with Ava
            </button>
          </div>
        </div>

        {/* Clickable Tools Gallery */}
        <h2 style={{ margin: "0 0 14px", fontSize: "1.35rem", color: "#4b1d2c" }}>
          Interactive Tools Included ({toolsList.length})
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "16px" }}>
          {toolsList.map((tool) => (
            <div
              key={tool.id}
              className="pw-blend-card"
              onClick={() => onJumpTool(track, tool)}
              style={{
                background: "#fff",
                borderRadius: "18px",
                padding: "20px",
                border: "1px solid rgba(120, 54, 75, 0.16)",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div>
                <div style={{ fontSize: "1.5rem", marginBottom: "8px" }}>{tool.icon || "✨"}</div>
                <h3 style={{ margin: "0 0 6px", fontSize: "1.08rem", color: "#2b2124" }}>{tool.shortName}</h3>
                <p style={{ margin: 0, fontSize: "0.86rem", color: "#66585c", lineHeight: 1.55 }}>{tool.subtitle}</p>
              </div>
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#78364b" }}>Open Tool in Workspace →</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function MentorsShowcasePage({ onBackHome, onOpenChat, onEnterDemo, user }) {
  const [speakingMentor, setSpeakingMentor] = useState(null);

  const playVoiceSample = (mentorName, gender, line) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(line);
    utter.rate = 0.98;
    utter.pitch = gender === "female" ? 1.12 : 0.92;
    setSpeakingMentor(mentorName);
    utter.onend = () => setSpeakingMentor(null);
    window.speechSynthesis.speak(utter);
  };

  const mentors = [
    {
      name: "Ava",
      gender: "female",
      role: "Career, Clarity & Mindset AI Mentor",
      badge: "Warm & Empathetic Voice",
      stats: "4.9 ★ • 1,200+ sessions",
      bio: "Ava specializes in breaking down overwhelming career choices, exam anxiety, and daily confidence blocks into calm, step-by-step weekly plans.",
      sampleLine: "Hi! I am Ava, your Pathwise AI mentor. Tell me what is on your mind today, and we will map it out together.",
      tags: ["Career Clarity", "Study Plans", "CBT Reframing"],
    },
    {
      name: "Ethan",
      gender: "male",
      role: "Business, Strategy & Execution AI Mentor",
      badge: "Sharp & Analytical Voice",
      stats: "4.8 ★ • 980+ sessions",
      bio: "Ethan helps founders and ambitious learners stress-test startup pricing, practice tough roleplays, and turn messy ideas into measurable goals.",
      sampleLine: "Hey there, I am Ethan. Let's look at your numbers, sharpen your strategy, and build real momentum.",
      tags: ["Startup Strategy", "Break-Even Math", "Pitch Roleplay"],
    },
  ];

  return (
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button
          type="button"
          onClick={onBackHome}
          style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
        >
          ← Back to Home
        </button>

        <div style={{ marginBottom: "28px" }}>
          <span style={{ background: "#f6dba7", color: "#4b1d2c", padding: "4px 12px", borderRadius: "999px", fontSize: "0.76rem", fontWeight: 700 }}>
            1-on-1 Interactive AI Voice Mentors
          </span>
          <h1 style={{ margin: "12px 0 8px", fontSize: "2.1rem", color: "#4b1d2c" }}>Meet Ava & Ethan</h1>
          <p style={{ margin: 0, color: "#5c4d52", maxWidth: "660px", lineHeight: 1.65 }}>
            Preview their voice style right here or launch a live 1-on-1 counseling call with voice-responsive visual indicators and a side-by-side roadmap.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "22px" }}>
          {mentors.map((m) => (
            <div
              key={m.name}
              className="pw-blend-card"
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "24px",
                border: "1.5px solid rgba(120, 54, 75, 0.16)",
                boxShadow: "0 18px 40px rgba(43, 14, 24, 0.06)",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <MentorPortrait gender={m.gender} className="pw-mentor-page-portrait" />
                <div>
                  <h2 style={{ margin: 0, fontSize: "1.35rem", color: "#2b2124" }}>{m.name}</h2>
                  <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "#78364b" }}>{m.role}</div>
                  <div style={{ fontSize: "0.76rem", color: "#66585c", marginTop: "2px" }}>{m.stats} • {m.badge}</div>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: "0.92rem", color: "#4d3f44", lineHeight: 1.6 }}>{m.bio}</p>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {m.tags.map((tag) => (
                  <span key={tag} style={{ background: "#f8eff2", color: "#78364b", padding: "4px 10px", borderRadius: "999px", fontSize: "0.76rem", fontWeight: 600 }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "6px" }}>
                <button
                  type="button"
                  className="btn solid"
                  onClick={() => (user ? onOpenChat(m.gender === "female" ? "career" : "business", "avatar", m.gender) : onEnterDemo(m.gender === "female" ? "career" : "business"))}
                >
                  Start 1-on-1 Voice Session
                </button>
                <button
                  type="button"
                  className="btn outline"
                  onClick={() => playVoiceSample(m.name, m.gender, m.sampleLine)}
                >
                  {speakingMentor === m.name ? "🔊 Speaking..." : `▶ Hear ${m.name}'s Voice`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function ResourcesPage({ onBackHome, onOpenChat, onEnterDemo, user }) {
  const [catFilter, setCatFilter] = useState("All");
  const [activeGuide, setActiveGuide] = useState(null);

  const items = catFilter === "All" ? PLAYBOOK_RESOURCES : PLAYBOOK_RESOURCES.filter((r) => r.category === catFilter);

  return (
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button
          type="button"
          onClick={onBackHome}
          style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
        >
          ← Back to Home
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "14px", marginBottom: "24px" }}>
          <div>
            <h1 style={{ margin: "0 0 8px", fontSize: "2.1rem", color: "#4b1d2c" }}>Resources & Playbooks</h1>
            <p style={{ margin: 0, color: "#5c4d52" }}>Click any guide to read the full action steps or practice it live with Ava & Ethan.</p>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["All", "Students & Career", "Business", "Self-Growth"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(120, 54, 75, 0.22)",
                  background: catFilter === c ? "#78364b" : "#fff",
                  color: catFilter === c ? "#fff" : "#78364b",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "18px" }}>
          {items.map((item) => (
            <article
              key={item.id}
              className="pw-blend-card"
              onClick={() => setActiveGuide(item)}
              style={{
                background: "#fff",
                borderRadius: "20px",
                padding: "22px",
                border: "1px solid rgba(120, 54, 75, 0.15)",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem", marginBottom: "10px" }}>
                  <span style={{ background: "#f8eff2", color: "#78364b", padding: "3px 10px", borderRadius: "999px", fontWeight: 700 }}>{item.category}</span>
                  <span style={{ color: "#66585c" }}>{item.readTime}</span>
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: "1.12rem", color: "#2b2124" }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "#5c4d52", lineHeight: 1.55 }}>{item.summary}</p>
              </div>
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#78364b" }}>Read Playbook →</span>
            </article>
          ))}
        </div>

        {activeGuide && (
          <div
            onClick={() => setActiveGuide(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(38, 12, 22, 0.55)",
              backdropFilter: "blur(5px)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "560px",
                background: "#fff",
                borderRadius: "22px",
                padding: "26px",
                boxShadow: "0 24px 60px rgba(43, 14, 24, 0.3)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <span style={{ background: "#f6dba7", color: "#4b1d2c", padding: "3px 10px", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 700 }}>
                  {activeGuide.category} • {activeGuide.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  style={{ border: "none", background: "#f8eff2", color: "#78364b", width: "30px", height: "30px", borderRadius: "8px", fontWeight: 700, cursor: "pointer" }}
                >
                  ✕
                </button>
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: "1.4rem", color: "#4b1d2c" }}>{activeGuide.title}</h2>
              <p style={{ margin: "0 0 16px", fontSize: "0.92rem", color: "#5c4d52", lineHeight: 1.6 }}>{activeGuide.summary}</p>
              <ol style={{ margin: "0 0 20px", paddingLeft: "20px", color: "#2b2124", lineHeight: 1.75, fontSize: "0.92rem" }}>
                {activeGuide.steps.map((st) => (
                  <li key={st} style={{ marginBottom: "6px" }}>{st}</li>
                ))}
              </ol>
              <button
                type="button"
                className="btn solid"
                onClick={() => {
                  const track = activeGuide.track;
                  setActiveGuide(null);
                  if (user) onOpenChat(track, "text");
                  else onEnterDemo(track);
                }}
              >
                Practice This with Ava / Ethan →
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function PlansFaqPage({ onBackHome, onEnterDemo, onAuth, user }) {
  const [yearly, setYearly] = useState(true);
  return (
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap">
        <button
          type="button"
          onClick={onBackHome}
          style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
        >
          ← Back to Home
        </button>

        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h1 style={{ margin: "0 0 10px", fontSize: "2.1rem", color: "#4b1d2c" }}>Simple, Transparent Plans</h1>
          <p style={{ margin: "0 0 16px", color: "#5c4d52" }}>Start free with Demo Mode or unlock unlimited Ava & Ethan voice sessions.</p>
          <div style={{ display: "inline-flex", background: "#fff", padding: "4px", borderRadius: "999px", border: "1px solid rgba(120, 54, 75, 0.2)" }}>
            <button
              type="button"
              onClick={() => setYearly(false)}
              style={{
                padding: "7px 16px",
                borderRadius: "999px",
                border: "none",
                background: !yearly ? "#78364b" : "transparent",
                color: !yearly ? "#fff" : "#78364b",
                fontWeight: 700,
                fontSize: "0.82rem",
                cursor: "pointer",
              }}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              style={{
                padding: "7px 16px",
                borderRadius: "999px",
                border: "none",
                background: yearly ? "#78364b" : "transparent",
                color: yearly ? "#fff" : "#78364b",
                fontWeight: 700,
                fontSize: "0.82rem",
                cursor: "pointer",
              }}
            >
              Yearly (Save 25%)
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "20px", maxWidth: "820px", margin: "0 auto 40px" }}>
          <div className="pw-blend-card" style={{ borderRadius: "22px", padding: "26px" }}>
            <h3 style={{ margin: "0 0 6px", color: "#2b2124" }}>Explorer (Free)</h3>
            <div style={{ fontSize: "2rem", fontWeight: 800, color: "#78364b", marginBottom: "12px" }}>₹0</div>
            <ul style={{ margin: "0 0 20px", paddingLeft: "18px", color: "#5c4d52", lineHeight: 1.8, fontSize: "0.9rem" }}>
              <li>Instant Demo Workspace access</li>
              <li>All 11 interactive Career, Business & Self-Dev tools</li>
              <li>XP streaks & live milestone checklist</li>
            </ul>
            <button type="button" className="btn outline" onClick={() => onEnterDemo("career")}>
              Start Free Demo
            </button>
          </div>
          <div style={{ background: "linear-gradient(135deg, #4b1d2c, #78364b)", color: "#fff", borderRadius: "22px", padding: "26px", boxShadow: "0 18px 40px rgba(75, 29, 44, 0.25)" }}>
            <span style={{ background: "#f6dba7", color: "#4b1d2c", padding: "3px 10px", borderRadius: "999px", fontSize: "0.72rem", fontWeight: 700 }}>
              Most Popular
            </span>
            <h3 style={{ margin: "10px 0 6px", color: "#fff" }}>Pathwise Pro</h3>
            <div style={{ fontSize: "2rem", fontWeight: 800, color: "#f6dba7", marginBottom: "12px" }}>
              {yearly ? "₹299 / mo" : "₹399 / mo"}
            </div>
            <ul style={{ margin: "0 0 20px", paddingLeft: "18px", color: "#f5e6ea", lineHeight: 1.8, fontSize: "0.9rem" }}>
              <li>Unlimited 1-on-1 Live Voice sessions with Ava & Ethan</li>
              <li>Saved session history, PDF exports & WhatsApp summaries</li>
              <li>Priority AI roadmap memory across tracks</li>
            </ul>
            <button
              type="button"
              className="btn gold"
              onClick={() => (user ? onEnterDemo("career") : onAuth("signup"))}
            >
              {user ? "Open Pro Workspace" : "Create Account →"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function LegalPage({ docType = "privacy", onBackHome }) {
  const isPrivacy = docType === "privacy";
  return (
    <main style={{ paddingTop: "96px", paddingBottom: "64px", minHeight: "100vh", background: "#fbf5f6" }}>
      <div className="wrap" style={{ maxWidth: "780px" }}>
        <button
          type="button"
          onClick={onBackHome}
          style={{ background: "none", border: "none", color: "#78364b", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", marginBottom: "18px" }}
        >
          ← Back to Home
        </button>
        <div style={{ background: "#fff", borderRadius: "22px", padding: "30px", border: "1px solid rgba(120, 54, 75, 0.16)" }}>
          <h1 style={{ margin: "0 0 10px", fontSize: "1.9rem", color: "#4b1d2c" }}>
            {isPrivacy ? "Privacy Policy" : "Terms of Service"}
          </h1>
          <p style={{ color: "#66585c", fontSize: "0.86rem", marginBottom: "18px" }}>
            Last updated: December 2026 • Pathwise Counseling Platform
          </p>
          {isPrivacy ? (
            <div style={{ color: "#3d2f34", lineHeight: 1.75, fontSize: "0.95rem" }}>
              <p><strong>1. Private by Design:</strong> Your counseling reflections, roadmaps, and interactive tool entries belong to you. We never sell or share personal journal or session notes with third-party advertisers.</p>
              <p><strong>2. Local Preferences:</strong> Theme mode, XP progress, and active checklist preferences are stored securely so your workspace feels seamless across visits.</p>
              <p><strong>3. Voice & Avatar Sessions:</strong> Browser microphone input for Ava & Ethan is processed only when you actively click the mic button.</p>
            </div>
          ) : (
            <div style={{ color: "#3d2f34", lineHeight: 1.75, fontSize: "0.95rem" }}>
              <p><strong>1. Educational & Self-Help Guidance:</strong> Pathwise provides AI-assisted academic, business, and personal growth coaching. It is not a substitute for licensed medical, psychiatric, or legal advice.</p>
              <p><strong>2. Respectful Use:</strong> Users agree to use Pathwise tools and AI mentors responsibly for personal learning, planning, and productivity.</p>
              <p><strong>3. Contact:</strong> For support or account requests, email support@pathwise.ai.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function AuthModal({ mode, setMode, onClose, onSuccess }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const signup = mode === "signup";

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [onClose]);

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
        setMessage(data.message);
        onSuccess(data.user);
      }
    } catch {
      setError("Could not connect to backend. Check if FastAPI is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        {message ? (
          <div className="done">
            <h3>{signup ? "Welcome aboard" : "Welcome back"}</h3>
            <p>{message}</p>
            <button className="btn solid" onClick={onClose}>Continue</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3>{signup ? "Create your account" : "Log in to Pathwise"}</h3>
            {error && <p style={{ color: "#b91c1c", fontSize: "0.9rem", marginBottom: "10px" }}>{error}</p>}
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
            <button className="btn solid big full" disabled={loading}>
              {loading ? "Please wait..." : signup ? "Sign up" : "Log in"}
            </button>
            <p className="switch">
              {signup ? "Already have an account?" : "New here?"}{" "}
              <button type="button" className="link" onClick={() => { setError(""); setMode(signup ? "login" : "signup"); }}>
                {signup ? "Log in" : "Create an account"}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default function App() {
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
  const [top, setTop] = useState(false);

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
    const f = () => setTop(window.scrollY > 600);
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("scroll", f);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("keydown", onKeyDown);
    };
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

  const navigateHomeSection = (sectionId = "home") => {
    if (view !== "home") {
      setView("home");
      setTimeout(() => go(sectionId), 100);
    } else {
      go(sectionId);
    }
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
        .pw-clean-scroll::-webkit-scrollbar,
        .pw-clean-scroll::-webkit-scrollbar-track,
        .pw-clean-scroll::-webkit-scrollbar-thumb,
        .pw-clean-scroll::-webkit-scrollbar-button {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
          background: transparent !important;
        }
        .pw-theme-dark {
          background: #230c14 !important;
          color: #f8ecef !important;
        }
        .pw-theme-dark .section,
        .pw-theme-dark .about,
        .pw-theme-dark .hero {
          background: #230c14 !important;
          color: #f8ecef !important;
        }
        .pw-theme-dark h1, .pw-theme-dark h2, .pw-theme-dark h3 {
          color: #f6dba7 !important;
        }
        .pw-theme-dark p, .pw-theme-dark .lead {
          color: #e6d4d9 !important;
        }
        .pw-blend-card {
          background: linear-gradient(135deg, #fcf6f2 0%, #f9ebd2 52%, #f1d9e0 100%) !important;
          border: 1.5px solid rgba(120, 54, 75, 0.2) !important;
          box-shadow: 0 10px 26px rgba(75, 29, 44, 0.08) !important;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease, border-color 0.28s ease, background 0.28s ease !important;
          will-change: transform;
        }
        .pw-blend-card:hover {
          transform: translateY(-7px) scale(1.015) !important;
          box-shadow: 0 22px 44px rgba(120, 54, 75, 0.2), 0 0 0 1px rgba(216, 166, 87, 0.45) !important;
          border-color: rgba(120, 54, 75, 0.42) !important;
          background: linear-gradient(135deg, #fffaf6 0%, #f6dba7 48%, #ebd0d8 100%) !important;
        }
        .pw-blend-card:active {
          transform: translateY(-2px) scale(0.985) !important;
          box-shadow: 0 8px 18px rgba(120, 54, 75, 0.16) !important;
        }
        .pw-theme-dark .pw-blend-card {
          background: linear-gradient(135deg, #3a1622 0%, #4b1d2c 55%, #5c3a21 100%) !important;
          border-color: rgba(246, 219, 167, 0.28) !important;
          color: #f8ecef !important;
        }
        .pw-theme-dark .pw-blend-card:hover {
          background: linear-gradient(135deg, #4b1d2c 0%, #63273b 55%, #754a28 100%) !important;
          border-color: rgba(246, 219, 167, 0.55) !important;
        }
        /* Pathwise — redesigned homepage hero, scoped to this section only. */
        .pw-hero {
          --pw-hero-accent: #78354a;
          --pw-hero-heading: #6d2941;
          --pw-hero-body: #524049;
          --pw-hero-surface: #fffaf8;
          --pw-hero-line: rgba(120, 53, 74, 0.22);
          --pw-hero-bubble: #f6e4e9;
          --pw-hero-gold: #c69a54;
          --pw-hero-on-accent: #fffaf8;
          position: relative;
          text-align: left;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(26px, 3vw, 48px) 0 clamp(36px, 4.2vw, 64px);
          color: var(--pw-hero-body);
          background: radial-gradient(ellipse at 93% 90%, #f4dce5 0%, transparent 48%),
                      radial-gradient(ellipse at 5% 85%, #fae9ed 0%, transparent 52%),
                      #fff9f6;
        }
        .pw-hero-inner {
          width: min(1320px, calc(100% - 2 * clamp(20px, 5vw, 72px)));
          margin-inline: auto;
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          align-items: start;
          gap: clamp(28px, 4vw, 66px);
        }
        .pw-hero-copy, .pw-hero-product { min-width: 0; }
        .pw-hero-copy { padding-top: clamp(16px, 2.7vw, 40px); }
        .pw-hero-copy h1 {
          margin: 0;
          font-family: var(--display, Georgia, serif);
          font-size: clamp(2.65rem, 4.9vw, 5rem);
          color: var(--pw-hero-heading);
          font-weight: 600;
          letter-spacing: -0.045em;
          line-height: 1.09;
        }
        .pw-hero-copy h1 span { display: block; }
        .pw-hero-lead {
          margin: clamp(18px, 2vw, 24px) 0 0;
          max-width: 30em;
          color: var(--pw-hero-body);
          font-size: clamp(1.06rem, 1.55vw, 1.32rem);
          line-height: 1.65;
        }
        .pw-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
          margin-top: 24px;
        }
        .pw-hero-button {
          font-family: inherit;
          font-size: 0.97rem;
          font-weight: 700;
          line-height: 1.35;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 999px;
          padding: 13px 22px;
          min-height: 48px;
          text-align: center;
          cursor: pointer;
          border: 1.5px solid transparent;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .pw-hero-primary {
          background: var(--pw-hero-accent);
          color: var(--pw-hero-on-accent);
          box-shadow: 0 7px 20px rgba(120, 53, 74, 0.16);
        }
        .pw-hero-outline {
          background: transparent;
          color: var(--pw-hero-heading);
          border-color: var(--pw-hero-accent);
        }
        .pw-hero-button:hover { transform: translateY(-2px); }
        .pw-hero-primary:hover { box-shadow: 0 10px 25px rgba(120, 53, 74, 0.27); }
        .pw-hero-outline:hover { background: var(--pw-hero-bubble); }
        .pw-hero-explore {
          min-height: 44px;
          color: var(--pw-hero-heading);
          font-size: 0.87rem;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 4px;
          padding: 5px 0;
        }
        .pw-hero-benefits {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px 16px;
          margin-top: 26px;
          padding: 0;
          list-style: none;
        }
        .pw-hero-benefits li {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--pw-hero-heading);
          font-size: 0.84rem;
          font-weight: 600;
          white-space: nowrap;
        }
        .pw-hero-benefits li + li { border-left: 1px solid var(--pw-hero-line); padding-left: 16px; }
        .pw-hero-benefits .icon { width: 21px; height: 21px; color: var(--pw-hero-accent); }
        .pw-hero-product { display: grid; gap: 14px; }
        .pw-hero-preview, .pw-hero-roadmap {
          min-width: 0;
          background: var(--pw-hero-surface);
          border: 1px solid var(--pw-hero-line);
          border-radius: 24px;
          box-shadow: 0 16px 42px rgba(120, 53, 74, 0.11);
          padding: clamp(18px, 2vw, 25px);
        }
        .pw-hero-preview-heading, .pw-hero-roadmap-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px 12px;
          flex-wrap: wrap;
        }
        .pw-hero-preview-heading h2, .pw-hero-roadmap-heading h2 {
          margin: 0;
          font-family: var(--display, Georgia, serif);
          font-weight: 600;
          font-size: clamp(1.25rem, 2.15vw, 1.95rem);
          color: var(--pw-hero-heading);
          line-height: 1.2;
          letter-spacing: -0.025em;
        }
        .pw-hero-preview-label {
          border-radius: 999px;
          padding: 4px 11px;
          background: #f2e1bb;
          color: #613a2d;
          font-size: 0.75rem;
          font-weight: 700;
        }
        .pw-hero-mentor-switch {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 3px;
          border-radius: 999px;
          border: 1px solid var(--pw-hero-line);
          background: var(--pw-hero-bubble);
          margin: 13px auto 14px;
          padding: 3px;
          width: min(100%, 310px);
        }
        .pw-hero-mentor-option {
          border-radius: 999px;
          color: var(--pw-hero-heading);
          min-height: 40px;
          font-size: 0.95rem;
          font-weight: 600;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .pw-hero-mentor-option.is-selected {
          background: var(--pw-hero-accent);
          color: var(--pw-hero-on-accent);
        }
        .pw-hero-mentor-body {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(12px, 2vw, 22px);
          align-items: center;
        }
        .pw-hero-portrait {
          display: block;
          width: min(100%, 210px);
          aspect-ratio: 1;
          justify-self: center;
          background-color: #f7e1e6;
          background-size: 200% 100%;
          background-repeat: no-repeat;
          border-radius: 50% 50% 24px 24px;
          overflow: hidden;
          border: 1px solid var(--pw-hero-line);
        }
        .pw-hero-conversation { min-width: 0; }
        .pw-hero-bubble {
          padding: clamp(12px, 1.5vw, 18px);
          border-radius: 18px 18px 18px 5px;
          background: var(--pw-hero-bubble);
          margin: 0;
          color: var(--pw-hero-body);
          font-size: clamp(0.9rem, 1.25vw, 1.08rem);
          font-weight: 500;
          line-height: 1.55;
          overflow-wrap: anywhere;
        }
        .pw-hero-voice-preview {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin-top: 16px;
        }
        .pw-hero-waveform { display: flex; align-items: center; gap: 4px; height: 44px; }
        .pw-hero-waveform span {
          display: block;
          width: 3px;
          background: var(--pw-hero-gold);
          border-radius: 4px;
        }
        .pw-hero-mic-circle {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          flex: 0 0 42px;
          color: var(--pw-hero-heading);
          border: 1px solid var(--pw-hero-line);
          border-radius: 50%;
        }
        .pw-hero-mic-circle svg, .pw-hero-voice-button svg {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .pw-hero-voice-button { display: flex; width: min(100%, 340px); margin: 15px auto 0; }
        .pw-hero-signup-note {
          text-align: center;
          font-size: 0.75rem;
          color: var(--pw-hero-body);
          margin: 8px 0 0;
        }
        .pw-hero-roadmap { padding: 15px clamp(18px, 2vw, 25px); }
        .pw-hero-roadmap-heading h2 { font-size: clamp(1.15rem, 1.75vw, 1.45rem); }
        .pw-hero-roadmap-heading > span { font-size: 0.73rem; color: var(--pw-hero-body); }
        .pw-hero-steps {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          margin: 13px 0 12px;
        }
        .pw-hero-steps::before {
          content: "";
          position: absolute;
          height: 2px;
          background: var(--pw-hero-gold);
          top: 15px;
          left: 16.66%;
          right: 16.66%;
        }
        .pw-hero-step {
          position: relative;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-items: center;
          font-size: 0.83rem;
          color: var(--pw-hero-heading);
          font-weight: 600;
        }
        .pw-hero-step-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--pw-hero-surface);
          border: 2px solid var(--pw-hero-gold);
          display: grid;
          place-items: center;
          font-size: 0.8rem;
          color: var(--pw-hero-heading);
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .pw-hero-step.is-active .pw-hero-step-dot {
          background: var(--pw-hero-accent);
          border-color: var(--pw-hero-accent);
          color: var(--pw-hero-on-accent);
        }
        .pw-hero-stage-detail {
          border-top: 1px solid var(--pw-hero-line);
          padding-top: 12px;
          min-height: 54px;
        }
        .pw-hero-stage-detail strong { display: block; color: var(--pw-hero-heading); font-size: 0.9rem; }
        .pw-hero-stage-detail p { margin: 4px 0 0; font-size: 0.82rem; line-height: 1.5; color: var(--pw-hero-body); }
        .pw-hero-plan { border-top: 1px solid var(--pw-hero-line); margin-top: 8px; }
        .pw-hero-plan summary {
          cursor: pointer;
          min-height: 44px;
          display: flex;
          align-items: center;
          gap: 8px;
          list-style: none;
          color: var(--pw-hero-heading);
          font-size: 0.85rem;
          font-weight: 600;
        }
        .pw-hero-plan summary::-webkit-details-marker { display: none; }
        .pw-hero-plan summary::after { content: "+"; margin-left: 2px; font-size: 1.15rem; }
        .pw-hero-plan[open] summary::after { content: "−"; }
        .pw-hero-plan-count { margin-left: auto; color: var(--pw-hero-body); font-size: 0.72rem; font-weight: 500; white-space: nowrap; }
        .pw-hero-plan-content { padding-top: 3px; }
        .pw-hero-progress { height: 6px; border-radius: 999px; background: var(--pw-hero-bubble); overflow: hidden; }
        .pw-hero-progress span { display: block; height: 100%; background: var(--pw-hero-accent); border-radius: inherit; transition: width 0.3s ease; }
        .pw-hero-plan-content ul { list-style: none; display: grid; gap: 6px; padding: 0; margin: 10px 0; }
        .pw-hero-goal { min-height: 44px; display: flex; align-items: center; gap: 9px; width: 100%; padding: 8px 10px; text-align: left; border-radius: 10px; color: var(--pw-hero-body); background: var(--pw-hero-bubble); font-size: 0.8rem; }
        .pw-hero-goal.is-done { text-decoration: line-through; }
        .pw-hero-checkbox { width: 20px; height: 20px; flex: 0 0 20px; display: grid; place-items: center; border: 1.5px solid var(--pw-hero-accent); border-radius: 6px; color: var(--pw-hero-on-accent); }
        .pw-hero-goal.is-done .pw-hero-checkbox { background: var(--pw-hero-accent); }
        .pw-hero-plan-content > p { margin: 8px 0 0; font-size: 0.75rem; color: var(--pw-hero-body); }
        .pw-hero button:focus-visible, .pw-hero summary:focus-visible { outline: 3px solid var(--pw-hero-gold); outline-offset: 3px; }
        .pw-theme-dark .pw-hero {
          --pw-hero-accent: #b96b87;
          --pw-hero-heading: #f6dba7;
          --pw-hero-body: #f0dce3;
          --pw-hero-surface: #32131f;
          --pw-hero-line: rgba(246, 219, 167, 0.24);
          --pw-hero-bubble: #4b2635;
          --pw-hero-gold: #e1ba76;
          --pw-hero-on-accent: #230c14;
          background: radial-gradient(ellipse at 80% 85%, #40202e 0%, transparent 60%), #230c14;
        }
        @media (max-width: 960px) {
          .pw-hero-inner { grid-template-columns: minmax(0, 1fr); width: min(680px, calc(100% - 40px)); gap: 32px; }
          .pw-hero-copy { padding-top: 0; }
          .pw-hero-copy h1 { font-size: clamp(2.8rem, 8vw, 4.7rem); }
          .pw-hero-lead { max-width: 35em; }
          .pw-hero-portrait { max-width: 260px; margin: 0 auto; }
          .pw-hero-preview-heading h2 { font-size: clamp(1.3rem, 3.4vw, 1.85rem); }
        }
        @media (max-width: 520px) {
          .pw-hero { padding: 28px 0 40px; }
          .pw-hero-inner { width: calc(100% - 32px); gap: 26px; }
          .pw-hero-copy h1 { font-size: clamp(2.05rem, 9.3vw, 3.3rem); letter-spacing: -0.035em; }
          .pw-hero-lead { font-size: 1.01rem; line-height: 1.6; }
          .pw-hero-actions { margin-top: 23px; gap: 10px; }
          .pw-hero-actions .pw-hero-button { width: 100%; }
          .pw-hero-explore { width: 100%; text-align: center; }
          .pw-hero-benefits { margin-top: 22px; gap: 10px 12px; }
          .pw-hero-benefits li { font-size: 0.8rem; }
          .pw-hero-benefits li + li { padding-left: 0; border-left: none; }
          .pw-hero-preview, .pw-hero-roadmap { padding: 18px; border-radius: 20px; }
          .pw-hero-mentor-body { grid-template-columns: minmax(0, 1fr); gap: 14px; }
          .pw-hero-portrait { width: min(100%, 210px); }
          .pw-hero-voice-preview { margin-top: 8px; }
          .pw-hero-preview-heading h2 { font-size: 1.35rem; }
          .pw-hero-bubble { text-align: center; }
          .pw-hero-voice-button { margin-top: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pw-hero-button, .pw-hero-mentor-option, .pw-hero-step-dot, .pw-hero-progress span { transition: none; }
          .pw-hero-button:hover { transform: none; }
        }
        /* Shared Ava / Ethan artwork and voice-state animation. */
        .pw-mentor-portrait {
          display: block;
          background-color: #f7e1e6;
          background-size: 200% 100%;
          background-repeat: no-repeat;
          overflow: hidden;
          flex-shrink: 0;
          aspect-ratio: 1;
        }
        .pw-live-mentor-visual {
          width: min(100%, 180px);
          margin: 6px auto 12px;
          display: grid;
          justify-items: center;
          gap: 7px;
        }
        .pw-live-mentor-ring {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          padding: 4px;
          border: 2px solid rgba(246, 219, 167, 0.72);
          border-radius: 50%;
          background: rgba(246, 219, 167, 0.1);
          box-shadow: 0 12px 26px rgba(0, 0, 0, 0.22);
          transition: box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .pw-live-mentor-portrait {
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }
        .pw-live-mentor-visual[data-voice-state="speaking"] .pw-live-mentor-ring {
          border-color: #f6dba7;
          box-shadow: 0 0 24px rgba(246, 219, 167, 0.46);
          animation: pwMentorPulse 1.55s ease-in-out infinite;
        }
        .pw-live-mentor-visual[data-voice-state="listening"] .pw-live-mentor-ring {
          border-color: #fda4af;
          box-shadow: 0 0 24px rgba(253, 164, 175, 0.46);
          animation: pwMentorPulse 1.9s ease-in-out infinite;
        }
        .pw-live-mentor-visual[data-voice-state="thinking"] .pw-live-mentor-ring {
          border-color: #d9b978;
          animation: pwMentorPulse 2.4s ease-in-out infinite;
        }
        .pw-live-mentor-wave {
          height: 28px;
          display: flex;
          gap: 4px;
          align-items: center;
          justify-content: center;
          color: #f6dba7;
        }
        .pw-live-mentor-wave span {
          width: 3px;
          height: var(--pw-wave-height);
          border-radius: 3px;
          background: currentColor;
          transform: scaleY(0.2);
          opacity: 0.55;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }
        .pw-live-mentor-visual[data-voice-state="speaking"] .pw-live-mentor-wave span {
          opacity: 1;
          animation: pwMentorWave 0.8s ease-in-out var(--pw-wave-delay) infinite alternate;
        }
        .pw-live-mentor-visual[data-voice-state="listening"] .pw-live-mentor-wave {
          color: #fda4af;
        }
        .pw-live-mentor-visual[data-voice-state="listening"] .pw-live-mentor-wave span {
          opacity: 1;
          animation: pwMentorWave 1.1s ease-in-out var(--pw-wave-delay) infinite alternate;
        }
        .pw-live-mentor-visual[data-voice-state="thinking"] .pw-live-mentor-wave span {
          animation: pwMentorWave 1.8s ease-in-out var(--pw-wave-delay) infinite alternate;
        }
        .pw-mentor-page-portrait {
          width: 76px;
          border-radius: 18px;
          border: 1px solid rgba(120, 54, 75, 0.2);
        }
        @keyframes pwMentorPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.035); }
        }
        @keyframes pwMentorWave {
          from { transform: scaleY(0.25); }
          to { transform: scaleY(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pw-live-mentor-ring,
          .pw-live-mentor-visual .pw-live-mentor-wave span {
            animation: none !important;
            transition: none !important;
          }
        }
        /* Pathwise service cards: scoped 3D interaction */
        .pw-motion-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }
        .pw-motion-shell {
          --pw-tilt-x: 0deg;
          --pw-tilt-y: 0deg;
          display: flex;
          min-width: 0;
          position: relative;
        }
        .pw-motion-card {
          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-start;
          width: 100%;
          min-width: 0;
          min-height: 340px;
          padding: 30px 28px;
          gap: 24px;
          text-align: left;
          border-radius: 24px;
          border: 1px solid rgba(120, 54, 75, 0.18);
          background: linear-gradient(135deg, #fff9f6 0%, #f9ebd2 52%, #f3dce5 100%);
          box-shadow: 0 10px 26px rgba(75, 29, 44, 0.08);
          cursor: pointer;
          transform: perspective(1000px) translateY(0) rotateX(0deg) rotateY(0deg) scale(1);
          transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.38s ease, border-color 0.38s ease;
        }
        .pw-motion-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          z-index: -1;
          pointer-events: none;
          background: linear-gradient(135deg, #dec08a 0%, #e2a1b3 35%, #e0cfe9 68%, #eddbad 100%);
          opacity: 0;
          transition: opacity 0.42s ease;
        }
        .pw-motion-content {
          width: 100%;
          min-width: 0;
        }
        .pw-motion-icon {
          display: grid;
          place-items: center;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: var(--teal, #78364b);
          color: #f6dba7;
          margin-bottom: 22px;
        }
        .pw-motion-card h3 {
          margin: 0 0 12px;
          font-family: var(--display, Georgia, serif);
          font-size: 1.3rem;
          line-height: 1.3;
          font-weight: 700;
          color: var(--teal-d, #4b1d2c);
          overflow-wrap: anywhere;
        }
        .pw-motion-card p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: var(--muted, #68565d);
          overflow-wrap: anywhere;
        }
        .pw-motion-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          width: 100%;
        }
        .pw-motion-details {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 6px 0;
          border: 0;
          background: none;
          color: var(--teal-d, #4b1d2c);
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        .pw-motion-start {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          min-height: 44px;
          padding: 11px 24px;
          border: 0;
          border-radius: 999px;
          background: var(--teal, #78364b);
          color: #fff9f6;
          font-size: 0.9rem;
          font-weight: 600;
          box-shadow: 0 6px 16px rgba(120, 54, 75, 0.22);
        }
        .pw-motion-card:focus-within {
          border-color: rgba(120, 54, 75, 0.48);
          box-shadow: 0 20px 36px rgba(120, 54, 75, 0.19);
        }
        .pw-motion-card:focus-within::before {
          opacity: 1;
        }
        @media (hover: hover) and (pointer: fine) {
          .pw-motion-shell:hover {
            z-index: 1;
          }
          .pw-motion-shell:hover .pw-motion-card {
            transform: perspective(1000px) translateY(-7px)
              rotateX(var(--pw-tilt-x)) rotateY(var(--pw-tilt-y)) scale(1.018);
            transition: transform 0.15s ease-out, box-shadow 0.38s ease, border-color 0.38s ease;
            box-shadow: 0 25px 45px rgba(120, 54, 75, 0.23);
            border-color: rgba(120, 54, 75, 0.34);
          }
          .pw-motion-shell:hover .pw-motion-card::before {
            opacity: 1;
          }
          .pw-motion-shell .pw-motion-card:active {
            transform: perspective(1000px) translateY(-2px) scale(0.987);
            transition-duration: 0.12s;
          }
        }
        @media (hover: none), (pointer: coarse) {
          .pw-motion-card:active {
            transform: scale(0.985);
            transition-duration: 0.12s;
          }
          .pw-motion-card:active::before {
            opacity: 1;
          }
        }
        .pw-theme-dark .pw-motion-card {
          background: linear-gradient(135deg, #3a1622, #4b1d2c, #5c3a21);
          border-color: rgba(246, 219, 167, 0.28);
        }
        .pw-theme-dark .pw-motion-card::before {
          background: linear-gradient(135deg, #512034, #763e58, #594052);
        }
        .pw-theme-dark .pw-motion-details {
          color: #f6dba7;
        }
        @media (max-width: 960px) {
          .pw-motion-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .pw-motion-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 20px;
          }
          .pw-motion-card {
            min-height: 0;
            padding: 24px;
          }
          .pw-motion-start {
            width: 100%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pw-motion-grid .pw-motion-shell .pw-motion-card,
          .pw-motion-grid .pw-motion-shell:hover .pw-motion-card,
          .pw-motion-grid .pw-motion-shell .pw-motion-card:active {
            transform: none;
            transition: none;
          }
          .pw-motion-card::before {
            transition: none;
          }
        }
        .pw-theme-dark .pw-center {
          background: #2e111b !important;
          color: #f8ecef !important;
        }
        /* Step 2: mobile UI — all desktop-only controls stay in place. */
        .pw-workspace-mobile-header,
        .pw-mobile-drawer-backdrop,
        .pw-mobile-drawer-close,
        .pw-nav-search-icon,
        .pw-mobile-send-icon {
          display: none;
        }
        @media (max-width: 960px) {
          /* Compact, accessible homepage navigation. */
          .pw-hide-mobile { display: none !important; }
          .pw-main-nav {
            background: #fff9f6;
            border-bottom: 1px solid rgba(120, 54, 75, 0.12);
            z-index: 60;
          }
          .pw-main-nav .pw-nav-layout {
            width: calc(100% - 32px);
            max-width: 100%;
            height: 62px !important;
            min-height: 62px !important;
            gap: 8px !important;
          }
          .pw-main-nav .logo { font-size: 1.34rem; gap: 8px; margin-right: 0 !important; }
          .pw-main-nav .logo-mark { width: 34px; height: 34px; flex-shrink: 0; }
          .pw-main-nav .pw-nav-actions { gap: 8px !important; }
          .pw-main-nav .pw-nav-profile { display: none !important; }
          .pw-main-nav .pw-nav-search,
          .pw-main-nav .pw-nav-menu {
            min-width: 44px !important;
            width: 44px !important;
            height: 44px !important;
            padding: 0 !important;
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            border-radius: 12px !important;
          }
          .pw-main-nav .pw-nav-search-shortcut { display: none; }
          .pw-nav-search-icon { display: inline-flex; align-items: center; justify-content: center; }
          .pw-nav-search-icon svg, .pw-mobile-icon-button svg, .pw-mobile-send-icon svg, .pw-workspace-mobile-options svg {
            width: 22px; height: 22px; fill: none; stroke: currentColor;
            stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
          }
          .pw-nav-drawer { max-height: 100dvh; overscroll-behavior: contain; padding-bottom: max(20px, env(safe-area-inset-bottom)) !important; }
          .pw-nav-drawer button { min-height: 44px; }
          .pw-theme-dark .pw-main-nav { background: #32131f !important; border-color: #5c3443; }
          .pw-theme-dark .pw-main-nav .logo { color: #f6dba7; }

          /* Workspace: one visible panel at a time, navigation is always reachable. */
          .pw-workspace {
            flex-direction: column !important;
            height: var(--pw-mobile-viewport-height, 100dvh) !important;
            top: 0 !important;
            bottom: auto !important;
            padding: 0 !important;
            gap: 0 !important;
            min-width: 0;
            background: #fff9f6 !important;
          }
          .pw-workspace-mobile-header {
            position: relative;
            z-index: 22;
            display: flex;
            flex-direction: column;
            flex: 0 0 auto;
            gap: 7px;
            padding: max(8px, env(safe-area-inset-top)) 12px 10px;
            background: #fff9f6;
            border-bottom: 1px solid rgba(120, 54, 75, 0.15);
          }
          .pw-workspace-mobile-top { display: grid; grid-template-columns: 44px minmax(0,1fr) 44px; gap: 8px; align-items: center; }
          .pw-mobile-icon-button {
            width: 44px; height: 44px; display: grid; place-items: center;
            background: #fff; color: #78354a; border: 1px solid #ead5dc; border-radius: 12px;
          }
          .pw-workspace-mobile-brand { text-align: center; min-width: 0; color: #78354a; }
          .pw-workspace-mobile-brand > span { display: flex; align-items: center; justify-content: center; gap: 6px; font: 700 1.24rem/1.2 var(--display, Georgia, serif); }
          .pw-workspace-mobile-brand .logo-mark { width: 25px; height: 25px; flex-shrink: 0; }
          .pw-workspace-mobile-brand .logo-mark .icon { width: 15px; height: 15px; }
          .pw-workspace-mobile-brand small { display: block; font-size: 0.7rem; line-height: 1.35; margin-top: 2px; color: #68565d; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .pw-workspace-mobile-tabs, .pw-mobile-mode-switch {
            display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 3px; padding: 3px;
            background: #f6e4e9; border: 1px solid #e9d2db; border-radius: 999px; min-width: 0;
          }
          .pw-workspace-mobile-tabs button, .pw-mobile-mode-switch button {
            min-height: 38px; padding: 4px 7px; border-radius: 999px; color: #78354a; font-size: 0.82rem; font-weight: 650; white-space: nowrap;
          }
          .pw-workspace-mobile-tabs button[aria-pressed="true"], .pw-mobile-mode-switch button[aria-pressed="true"] { color: #fff; background: #78354a; }
          .pw-workspace-mobile-controls { display: flex; align-items: center; justify-content: flex-end; gap: 8px; }
          .pw-workspace-mobile-controls > .pw-mobile-mode-switch { flex: 1; }
          .pw-workspace-mobile-options { position: relative; }
          .pw-workspace-mobile-options summary {
            list-style: none; display: flex; align-items: center; gap: 4px;
            cursor: pointer; min-height: 42px; padding: 0 9px; border: 1px solid #ead5dc; border-radius: 12px; color: #78354a; font-size: 0.77rem;
          }
          .pw-workspace-mobile-options summary::-webkit-details-marker { display: none; }
          .pw-workspace-mobile-options summary svg { width: 18px; height: 18px; }
          .pw-workspace-mobile-option-panel {
            position: absolute; right: 0; top: calc(100% + 9px); z-index: 30; width: min(310px, calc(100vw - 24px));
            padding: 14px; display: grid; gap: 9px; max-height: min(60dvh, 420px); overflow-y: auto;
            background: #fff9f6; color: #4a2131; border: 1px solid #e8d0d9; border-radius: 16px; box-shadow: 0 16px 32px rgba(74, 33, 49, 0.18);
          }
          .pw-mobile-option-label { font-weight: 600; font-size: 0.81rem; }
          .pw-workspace-mobile-option-panel > button { min-height: 44px; padding: 10px; text-align: left; background: #f7eaed; border-radius: 9px; font-size: 0.85rem; }
          .pw-mobile-timer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 0.8rem; }
          .pw-mobile-timer span { flex-basis: 100%; }
          .pw-mobile-timer button { flex: 1; min-height: 44px; border-radius: 10px; background: #f6e4e9; color: #78354a; font-weight: 600; }
          .pw-desktop-workspace-header { display: none !important; }
          .pw-workspace .pw-center,
          .pw-workspace .pw-roadmap {
            width: 100% !important;
            min-width: 0 !important;
            min-height: 0 !important;
            height: auto !important;
            flex: 1 1 0 !important;
            margin: 0 !important;
            border-radius: 0 !important;
            border: 0 !important;
            box-shadow: none !important;
            animation: none !important;
          }
          .pw-workspace .pw-center { background: #fff9f6; }
          .pw-workspace .pw-roadmap { padding: 16px 14px max(14px, env(safe-area-inset-bottom)) !important; }
          .pw-workspace .pw-roadmap form { flex-shrink: 0; }
          .pw-workspace .pw-roadmap input[type="text"] { min-width: 0; font-size: 16px !important; }
          .pw-workspace .pw-roadmap label { overflow-wrap: anywhere; }
          .pw-workspace .pw-roadmap button { min-height: 40px; }
          .pw-workspace .pw-smart-scroll { min-height: 0; min-width: 0; }
          .pw-workspace .pw-clean-scroll { min-height: 0; min-width: 0; overscroll-behavior: contain; overflow-wrap: anywhere; }
          .pw-center .pw-clean-scroll { padding: 14px 12px !important; }
          .pw-workspace .pw-center .pw-clean-scroll > * { min-width: 0; max-width: 100%; }
          .pw-mobile-drawer-backdrop {
            display: block; position: absolute; inset: 0; z-index: 49; background: rgba(43, 14, 24, 0.44); border: 0;
          }
          .pw-workspace .pw-drawer {
            position: absolute !important; inset: 0 auto 0 0 !important; z-index: 50 !important;
            width: min(310px, calc(100vw - 32px)) !important;
            min-width: 0 !important; max-width: calc(100vw - 32px);
            height: 100% !important; overflow-y: auto !important;
            border-radius: 0 20px 20px 0 !important; overscroll-behavior: contain;
            padding: 16px !important; transform: translateX(-105%) !important; visibility: hidden;
          }
          .pw-workspace .pw-drawer.is-open { visibility: visible; transform: translateX(0) !important; }
          .pw-drawer .pw-smart-scroll { min-height: 100px; flex: 1 0 100px !important; }
          .pw-drawer button { min-height: 44px; }
          .pw-mobile-drawer-close { margin-left: auto; display: grid; place-items: center; width: 44px; height: 44px; color: #f6dba7; border: 1px solid rgba(246,219,167,0.4); border-radius: 11px; font-size: 1.3rem; }
          .pw-workspace .pw-voice-session { min-height: 0; overflow-y: auto; justify-content: flex-start !important; padding: 12px 14px 16px !important; }
          .pw-workspace .pw-voice-card { flex-shrink: 0; padding: 12px !important; background: #fff9f6 !important; color: #4a2131 !important; border: 1px solid #eedde3 !important; box-shadow: none !important; border-radius: 20px !important; }
          .pw-voice-controls { justify-content: center !important; gap: 8px !important; }
          .pw-voice-mentor-switch {
            order: -1; width: min(100%, 280px); display: grid !important; grid-template-columns: repeat(2,minmax(0,1fr)); padding: 3px !important;
            background: #f6e4e9 !important; border-color: #e6cbd4 !important;
          }
          .pw-voice-mentor-switch button { min-height: 38px; color: #78354a !important; }
          .pw-voice-mentor-switch button[aria-pressed="true"] { background: #78354a !important; color: #fff !important; }
          .pw-voice-status { background: #f6e4e9 !important; border-color: #e7ccd5 !important; color: #4a2131 !important; }
          .pw-voice-settings { justify-content: center; }
          .pw-voice-settings > div { background: #f6e4e9 !important; }
          .pw-voice-settings button { color: #78354a !important; background: #f6e4e9 !important; min-height: 36px; border: 1px solid #e6cbd4 !important; }
          .pw-voice-settings button[aria-pressed="true"] { background: #78354a !important; color: #fff !important; }
          .pw-voice-card .pw-live-mentor-visual { width: min(100%, clamp(142px, 46vw, 200px)); }
          .pw-voice-card .pw-live-mentor-wave { width: 100%; height: 34px; border-radius: 999px; background: #78354a; }
          .pw-voice-card .pw-voice-mentor-name { color: #4a2131 !important; font-family: var(--display, Georgia, serif); }
          .pw-voice-card .pw-voice-helper { color: #68565d !important; }
          .pw-voice-caption { background: #f6e4e9 !important; border-color: #e9d2db !important; color: #4a2131 !important; max-height: 130px !important; overflow-wrap: anywhere; }
          .pw-voice-caption > strong { color: #78354a !important; }
          .pw-voice-quick-replies button { background: #f6e4e9 !important; color: #78354a !important; border-color: #e9d2db !important; min-height: 44px; }
          .pw-chat-composer {
            flex: 0 0 auto; padding: 9px 10px max(9px, env(safe-area-inset-bottom)) !important;
            display: grid !important; grid-template-columns: 44px minmax(0,1fr) 44px 44px; gap: 6px !important; align-items: center;
            background: #fff9f6 !important;
          }
          .pw-chat-composer > input:not([type="file"]) { min-width: 0; width: 100%; height: 44px; padding: 0 10px !important; font-size: 16px !important; }
          .pw-chat-composer > .pw-composer-send { min-width: 44px; width: 44px; padding: 0 !important; }
          .pw-chat-composer .pw-composer-send:not([data-sending="true"]) .pw-send-text { display: none; }
          .pw-chat-composer .pw-composer-send:not([data-sending="true"]) .pw-mobile-send-icon { display: inline-flex; }
          .pw-composer-listening { min-width: 0; width: 100%; overflow: hidden; padding: 0 7px !important; gap: 3px !important; }
          .pw-composer-listening-wave { min-width: 0; overflow: hidden; }
          .pw-composer-listening-wave span { flex-shrink: 0; }
          .pw-composer-listening-label { display: none; }
          .pw-chat-message { max-width: 88% !important; min-width: 0; overflow-wrap: anywhere; }
          .pw-workspace input:not([type="checkbox"]):not([type="file"]), .pw-workspace textarea, .pw-workspace select { max-width: 100%; font-size: 16px !important; }
          .pw-workspace .pw-tool-grid { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
          .pw-workspace .pw-stock-form { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
          .pw-workspace .pw-stock-form > button { min-height: 44px; }
          .pw-workspace .pw-tool-grid > *, .pw-workspace .pw-stock-form > * { min-width: 0; overflow-wrap: anywhere; }
          .pw-theme-dark .pw-workspace-mobile-header { background: #32131f; border-color: #5e3443; }
          .pw-theme-dark .pw-workspace-mobile-brand, .pw-theme-dark .pw-workspace-mobile-brand small { color: #f6dba7; }
          .pw-theme-dark .pw-mobile-icon-button, .pw-theme-dark .pw-workspace-mobile-options summary { background: #462330; color: #f6dba7; border-color: #684456; }
          .pw-theme-dark .pw-workspace-mobile-option-panel { background: #32131f; color: #f6dba7; border-color: #684456; }
          .pw-theme-dark .pw-workspace-mobile-option-panel > button { background: #492a38; color: #f6dba7; }
          .pw-theme-dark .pw-voice-card { background: #32131f !important; border-color: #684456 !important; }
          .pw-theme-dark .pw-voice-caption { color: #f8ecef !important; background: #4b2635 !important; border-color: #684456 !important; }
          .pw-theme-dark .pw-voice-caption > strong { color: #f6dba7 !important; }
          .pw-theme-dark .pw-voice-card .pw-voice-mentor-name, .pw-theme-dark .pw-voice-card .pw-voice-helper { color: #f6dba7 !important; }
          .pw-theme-dark .pw-chat-composer { background: #32131f !important; }
          .pw-theme-dark .pw-voice-session { background: #230c14 !important; }
          .pw-profile-two-grid { grid-template-columns: minmax(0,1fr) !important; }
        }

        @media (max-width: 640px) {
          /* Mobile-first page spacing; smaller, easier-to-tap service cards. */
          .wrap { width: calc(100% - 32px); max-width: 100%; }
          .pw-hero { padding: 24px 0 32px; }
          .pw-hero-inner { width: calc(100% - 32px); gap: 25px; }
          .pw-hero-copy h1 { font-size: clamp(2.15rem, 9.3vw, 3.5rem); line-height: 1.08; }
          .pw-hero-lead { margin-top: 16px; font-size: 1rem; line-height: 1.55; }
          .pw-hero-actions { margin-top: 18px; gap: 9px; }
          .pw-hero-actions .pw-hero-button { width: 100%; min-height: 48px; }
          .pw-hero-actions .pw-hero-explore { min-height: 38px; }
          .pw-hero-benefits { margin-top: 17px; justify-content: space-between; gap: 8px; }
          .pw-hero-benefits li { flex: 1; white-space: normal; font-size: 0.73rem; line-height: 1.2; gap: 5px; }
          .pw-hero-benefits li + li { padding-left: 7px; border-left: 1px solid var(--pw-hero-line); }
          .pw-hero-benefits .icon { width: 17px; height: 17px; }
          .pw-hero-preview, .pw-hero-roadmap { padding: 15px; border-radius: 20px; }
          .pw-hero-preview-heading h2 { font-size: 1.3rem; }
          .pw-hero-mentor-switch { margin: 12px auto; }
          .pw-hero-mentor-body { grid-template-columns: minmax(0,0.95fr) minmax(0,1.05fr); gap: 9px; align-items: center; }
          .pw-hero-portrait { width: min(100%, 170px); border-radius: 50% 50% 15px 15px; }
          .pw-hero-bubble { text-align: left; font-size: 0.84rem; padding: 10px; line-height: 1.45; }
          .pw-hero-voice-preview { margin-top: 8px; gap: 5px; }
          .pw-hero-waveform { gap: 3px; height: 32px; transform: scale(0.8); }
          .pw-hero-mic-circle { display: none; }
          .pw-hero-voice-button { width: 100%; margin-top: 12px; }
          #services.section { padding: 42px 0; }
          #services .head { margin-bottom: 22px; }
          #services .head h2 { font-size: clamp(1.65rem, 6.6vw, 2.2rem); }
          #services .head p { font-size: 0.94rem; line-height: 1.5; }
          .pw-motion-grid { grid-template-columns: minmax(0, 1fr); gap: 14px; }
          .pw-motion-card { min-height: auto; padding: 16px; gap: 13px; border-radius: 20px; }
          .pw-motion-content { display: grid; grid-template-columns: 50px minmax(0,1fr); gap: 6px 12px; align-items: start; }
          .pw-motion-icon { grid-column: 1; grid-row: 1 / 3; margin: 0; width: 50px; height: 50px; border-radius: 13px; }
          .pw-motion-content h3 { grid-column: 2; font-size: 1.1rem; margin: 1px 0 0; line-height: 1.22; }
          .pw-motion-content p { grid-column: 2; font-size: 0.87rem; line-height: 1.52; }
          .pw-motion-actions { gap: 6px; align-items: stretch; }
          .pw-motion-details { margin-left: 62px; font-size: 0.86rem; min-height: 40px; align-self: flex-start; }
          .pw-motion-start { min-height: 46px; width: 100%; }
          .pw-motion-shell:nth-child(odd) .pw-motion-card { background: linear-gradient(135deg,#fff9f6,#f6e4e9); }
          .pw-motion-shell:nth-child(even) .pw-motion-card { background: linear-gradient(135deg,#fff9f6,#f5e7ce); }
          .pw-theme-dark .pw-motion-shell:nth-child(n) .pw-motion-card { background: linear-gradient(135deg,#3a1622,#4b1d2c,#5c3a21); }
          .pw-profile-week-chart { gap: 5px !important; }
          .pw-profile-week-chart span { font-size: 0.65rem !important; }
          .pw-progress-rings { grid-template-columns: repeat(3,minmax(0,1fr)) !important; gap: 6px !important; }
          .pw-progress-rings > div { min-width: 0; padding: 10px 4px !important; }
          .pw-progress-rings > div > div { max-width: 100%; }
          .pw-progress-rings svg { max-width: 100%; }
          .pw-progress-rings > div > span { font-size: 0.68rem !important; overflow-wrap: anywhere; }
          .pw-palette-overlay { padding: 14px 12px !important; }
          .pw-palette-overlay input { min-width: 0; font-size: 16px !important; }
          .pw-palette-list { max-height: 60dvh !important; }
          .overlay { padding: 12px !important; overflow-y: auto; }
          .modal { max-height: calc(100dvh - 24px); overflow-y: auto; padding: 27px 20px !important; }
          .modal input { font-size: 16px; }
        }
        @media (max-width: 360px) {
          .pw-workspace-mobile-option-panel { width: min(290px, calc(100vw - 24px)); }
          .pw-hero-benefits li { font-size: 0.68rem; }
          .pw-hero-benefits .icon { width: 15px; height: 15px; }
          .pw-motion-content { grid-template-columns: 42px minmax(0,1fr); gap: 6px 10px; }
          .pw-motion-icon { width: 42px; height: 42px; }
          .pw-motion-details { margin-left: 52px; }
          .pw-workspace .pw-tool-grid, .pw-workspace .pw-stock-form { grid-template-columns: minmax(0,1fr) !important; }
        }
        @media (max-width: 960px) and (max-height: 560px) {
          .pw-workspace-mobile-header { gap: 4px; padding-top: 4px; padding-bottom: 5px; }
          .pw-workspace-mobile-brand small { display: none; }
          .pw-workspace-mobile-tabs button, .pw-mobile-mode-switch button { min-height: 32px; }
          .pw-workspace-mobile-top .pw-mobile-icon-button { height: 38px; }
        }
      `}</style>
      <div className={theme === "dark" ? "pw-theme-dark" : ""}>
      {!isChatView && !isProfileView && (
        <Navbar
          onAuth={setAuth}
          user={user}
          onLogout={handleLogout}
          view={view}
          setView={setView}
          onOpenChat={openChatWithCategory}
          onEnterDemo={enterDemoMode}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenPage={openPage}
          xp={xp}
          streak={streak}
          theme={theme}
          onToggleTheme={toggleTheme}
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
          xp={xp}
          streak={streak}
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
            onBackHome={() => navigateHomeSection("home")}
            onOpenChat={openChatWithCategory}
            onAuth={setAuth}
            user={user}
          />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : view === "service-detail" ? (
        <>
          <ServiceDetailPage
            initialTrack={serviceDetailTrack}
            onBackHome={() => navigateHomeSection("home")}
            onJumpTool={jumpToTool}
            onOpenChat={openChatWithCategory}
            user={user}
            onEnterDemo={enterDemoMode}
          />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : view === "mentors" ? (
        <>
          <MentorsShowcasePage
            onBackHome={() => navigateHomeSection("home")}
            onOpenChat={openChatWithCategory}
            onEnterDemo={enterDemoMode}
            user={user}
          />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : view === "resources" ? (
        <>
          <ResourcesPage
            onBackHome={() => navigateHomeSection("home")}
            onOpenChat={openChatWithCategory}
            onEnterDemo={enterDemoMode}
            user={user}
          />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : view === "reviews" ? (
        <>
          <ReviewsPage onBackHome={() => navigateHomeSection("home")} onEnterDemo={enterDemoMode} />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : view === "faqs" ? (
        <>
          <FaqsPage onBackHome={() => navigateHomeSection("home")} onOpenPage={openPage} />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : view === "plans" ? (
        <>
          <PlansFaqPage
            onBackHome={() => navigateHomeSection("home")}
            onEnterDemo={enterDemoMode}
            onAuth={setAuth}
            user={user}
          />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : view === "privacy" || view === "terms" ? (
        <>
          <LegalPage docType={view} onBackHome={() => navigateHomeSection("home")} />
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      ) : (
        <>
          <main>
            <Hero onAuth={setAuth} user={user} onOpenChat={openChatWithCategory} onEnterDemo={enterDemoMode} />
            <Services
              onAuth={setAuth}
              user={user}
              onOpenChat={openChatWithCategory}
              onOpenServiceDetail={(trackId) => openPage("service-detail", trackId)}
            />
            <JourneyDiagramSection onOpenPage={openPage} onEnterDemo={enterDemoMode} />
            <About onOpenAboutPage={() => openPage("about")} />
            <BeforeAfterSection onEnterDemo={enterDemoMode} />
            <Why onOpenPage={openPage} />
          </main>
          <Footer onNavigateHome={navigateHomeSection} onOpenPage={openPage} />
        </>
      )}
      {top && !isChatView && !isProfileView && <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>}
      {auth && <AuthModal mode={auth} setMode={setAuth} onClose={() => setAuth(null)} onSuccess={handleAuthSuccess} />}
      <CommandPaletteModal
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpCategory={(cat, mode, gender = "female") => {
          if (!user) enterDemoMode(cat);
          else openChatWithCategory(cat, mode, gender);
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