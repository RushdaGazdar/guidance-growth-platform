import React, { useState } from 'react';

const ONBOARDING_QUESTIONS = {
  student: {
    title: "Student Career",
    subtitle: "Tell us about your academic stage so we can guide your path",
    questions: [
      {
        id: "stage",
        label: "1. What is your current academic stage?",
        options: ["School (10th / 12th)", "Undergraduate College", "Postgraduate", "Competitive Exam Prep"]
      },
      {
        id: "interest",
        label: "2. Which field interests you the most?",
        options: ["Tech, Coding & AI", "Commerce, Finance & Business", "Arts, Design & Humanities", "Still Exploring / Confused"]
      },
      {
        id: "need",
        label: "3. What do you need the most help with right now?",
        options: ["Choosing the right stream/career", "Aptitude & IQ assessment", "Skill building & resume", "Internships & interview prep"]
      }
    ]
  },
  business: {
    title: "Business Counseling",
    subtitle: "Help us understand your venture so Ava & Ethan can tailor strategies",
    questions: [
      {
        id: "stage",
        label: "1. What stage is your business currently in?",
        options: ["Just an Idea", "Early Startup (0-1 Year)", "Growing Business", "Established & Scaling"]
      },
      {
        id: "category",
        label: "2. What type of business is it?",
        options: ["E-commerce / D2C / Retail", "Tech / SaaS / Agency", "Local Service / Consultancy", "Manufacturing / Other"]
      },
      {
        id: "need",
        label: "3. What is your biggest priority right now?",
        options: ["Getting first customers & marketing", "Funding & financial planning", "Operations & team building", "Product strategy & scaling"]
      }
    ]
  },
  self: {
    title: "Self-Development",
    subtitle: "Let's understand your personal growth goals",
    questions: [
      {
        id: "focus",
        label: "1. Which area do you want to improve first?",
        options: ["Communication & Public Speaking", "Time Management & Focus", "Confidence & Mindset", "Leadership & Decision Making"]
      },
      {
        id: "habit_style",
        label: "2. How consistent are you with daily routines?",
        options: ["I struggle to stay consistent", "I start strong but lose focus", "I am fairly disciplined", "Looking for a structured plan"]
      },
      {
        id: "goal",
        label: "3. What is your main goal for the next 3 months?",
        options: ["Overcoming procrastination", "Building a productive daily habit", "Better work-life balance", "Personal branding & networking"]
      }
    ]
  }
};

export default function OnboardingModal({ user, onComplete }) {
  const [step, setStep] = useState(1); // 1 = Select Need, 2 = 3 Questions
  const [category, setCategory] = useState(null);
  const [answers, setAnswers] = useState({});

  const handleCategorySelect = (key) => {
    setCategory(key);
    setAnswers({});
    setStep(2);
  };

  const handleAnswer = (qId, option) => {
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const isComplete = category && ONBOARDING_QUESTIONS[category].questions.every((q) => answers[q.id]);

  const handleSave = () => {
    if (!isComplete) return;

    const userHistory = {
      userId: user?.id || user?.email || "new_user",
      category,
      categoryTitle: ONBOARDING_QUESTIONS[category].title,
      answers,
      createdAt: new Date().toISOString()
    };

    localStorage.setItem('pathwise_user_needs', JSON.stringify(userHistory));
    onComplete(userHistory);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-[#F5EFE6] border-2 border-[#D4AF37] shadow-2xl overflow-hidden text-[#2C1A1D]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#5C1A26] via-[#7A2332] to-[#5C1A26] px-6 py-5 text-[#F5EFE6] border-b border-[#D4AF37]/40">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                Welcome to PathWise • Step {step} of 2
              </span>
              <h2 className="text-2xl font-bold mt-1">
                {step === 1 ? "What brings you to PathWise today?" : ONBOARDING_QUESTIONS[category].title}
              </h2>
            </div>
            <div className="h-10 w-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold">
              {step}/2
            </div>
          </div>
          <p className="text-sm text-[#F5EFE6]/80 mt-1">
            {step === 1
              ? "Answer a few quick questions so we can understand your needs from day one."
              : ONBOARDING_QUESTIONS[category].subtitle}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {step === 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { key: 'student', title: 'Student Career', desc: 'Stream choice, Aptitude test & Career roadmap', icon: '🎓' },
                { key: 'business', title: 'Business Counseling', desc: 'Startup ideas, Marketing, Scaling & Strategy', icon: '🚀' },
                { key: 'self', title: 'Self-Development', desc: 'Confidence, Habits, Focus & Personal Growth', icon: '🌱' }
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleCategorySelect(item.key)}
                  className="group text-left p-5 rounded-xl bg-white/85 border border-[#5C1A26]/20 hover:border-[#D4AF37] hover:bg-gradient-to-br hover:from-[#5C1A26] hover:to-[#3E1018] hover:text-[#F5EFE6] transition-all duration-300 shadow-sm hover:shadow-lg transform hover:-translate-y-1"
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-lg text-[#5C1A26] group-hover:text-[#D4AF37]">{item.title}</h3>
                  <p className="text-xs text-[#2C1A1D]/70 group-hover:text-[#F5EFE6]/85 mt-2 leading-relaxed">{item.desc}</p>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {ONBOARDING_QUESTIONS[category].questions.map((q) => (
                <div key={q.id} className="bg-white/80 p-4 rounded-xl border border-[#5C1A26]/15">
                  <p className="font-semibold text-[#5C1A26] mb-3">{q.label}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const active = answers[q.id] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleAnswer(q.id, opt)}
                          className={`text-left text-sm px-4 py-2.5 rounded-lg border transition-all duration-200 ${
                            active
                              ? "bg-[#5C1A26] text-[#F5EFE6] border-[#D4AF37] font-medium shadow-md"
                              : "bg-[#F5EFE6]/60 text-[#2C1A1D] border-[#5C1A26]/20 hover:border-[#D4AF37] hover:bg-white"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#EBE2D3] border-t border-[#5C1A26]/15 flex justify-between items-center">
          {step === 2 ? (
            <>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 text-sm font-medium text-[#5C1A26] hover:underline"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!isComplete}
                className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  isComplete
                    ? "bg-gradient-to-r from-[#5C1A26] to-[#7A2332] text-[#D4AF37] border border-[#D4AF37] shadow-md hover:shadow-lg cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Save & Continue →
              </button>
            </>
          ) : (
            <p className="text-xs text-[#2C1A1D]/60">Takes only 15 seconds • Personalizes your experience</p>
          )}
        </div>

      </div>
    </div>
  );
}