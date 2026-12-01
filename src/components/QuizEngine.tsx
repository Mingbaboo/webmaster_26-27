import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import type { BadgeId, ModuleId, QuizQuestion } from "../types/schema";

interface QuizEngineProps {
  moduleId: ModuleId;
  badgeId: BadgeId;
  title: string;
  questions: QuizQuestion[];
  nextHref?: string;
  nextLabel?: string;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  moduleId,
  badgeId,
  title,
  questions,
  nextHref,
  nextLabel
}) => {
  const { state, completeModule } = useProgress();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [justPassed, setJustPassed] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const alreadyMastered = state.completedModules.includes(moduleId);

  const handleSelect = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const unanswered = questions.filter((q) => answers[q.id] === undefined).length;
    if (unanswered > 0) {
      setSubmitted(true);
      setJustPassed(false);
      setStatusMessage(`Please answer all ${questions.length} questions before grading (${unanswered} left).`);
      return;
    }

    const correctCount = questions.reduce(
      (sum, q) => sum + (answers[q.id] === q.answerIndex ? 1 : 0),
      0
    );
    const passing = Math.ceil(questions.length * 0.8);
    setSubmitted(true);

    if (correctCount >= passing) {
      const firstTime = completeModule(moduleId, badgeId, 100);
      setJustPassed(true);
      setStatusMessage(
        firstTime
          ? `Score: ${correctCount}/${questions.length}. Module mastered (+100 XP & medal unlocked)!`
          : `Score: ${correctCount}/${questions.length}. Mastery confirmed (XP already recorded).`
      );
    } else {
      setJustPassed(false);
      setStatusMessage(
        `Score: ${correctCount}/${questions.length}. Reach at least ${passing}/${questions.length} to unlock this module's medal.`
      );
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setJustPassed(false);
    setStatusMessage("");
  };

  return (
    <section className="quiz-wrapper" aria-labelledby={`quiz-heading-${moduleId}`}>
      <div className="lab-header">
        <div>
          <span className="mono-label mono-label-accent">Mastery Check &bull; 5 Questions (80% to Pass)</span>
          <h2 id={`quiz-heading-${moduleId}`}>{title}</h2>
        </div>
        {alreadyMastered && <span className="tag tag-green">Mastered (+100 XP)</span>}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {questions.map((q, idx) => {
          const chosen = answers[q.id];
          const isCorrect = chosen === q.answerIndex;
          return (
            <fieldset key={q.id} className="quiz-fieldset">
              <legend>
                {idx + 1}. {q.prompt}
              </legend>
              <div>
                {q.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  return (
                    <label
                      key={opt}
                      className={`quiz-option ${isSelected ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        checked={isSelected}
                        onChange={() => handleSelect(q.id, optIdx)}
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
              {submitted && (
                <div className={`quiz-feedback ${chosen !== undefined && isCorrect ? "ok" : "bad"}`}>
                  {chosen === undefined
                    ? "Select an option to check this question."
                    : isCorrect
                    ? `Correct — ${q.explanation}`
                    : `Review — ${q.explanation}`}
                </div>
              )}
            </fieldset>
          );
        })}

        <div className="action-row">
          <button type="submit" className="btn btn-primary">
            Check Answers
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            <RotateCcw size={15} aria-hidden="true" /> Clear
          </button>
          {nextHref && nextLabel && (
            <a href={nextHref} className="btn btn-forest">
              {nextLabel}
            </a>
          )}
        </div>

        {justPassed ? (
          <div className="mastery-stamp-card" role="status" aria-live="polite">
            <svg
              width="74"
              height="74"
              viewBox="0 0 74 74"
              className="mastery-stamp-svg"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="66" height="66" rx="8" fill="none" stroke="#047857" strokeWidth="3" />
              <rect x="9" y="9" width="56" height="56" rx="5" fill="none" stroke="#047857" strokeWidth="1" strokeDasharray="3 2" />
              <text x="37" y="33" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="#047857">
                MASTERED
              </text>
              <text x="37" y="50" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="16" fontWeight="700" fill="#047857">
                +100 XP
              </text>
            </svg>
            <div>
              <span className="mono-label" style={{ color: "var(--accent-pine)" }}>
                Credential Saved to Local Record
              </span>
              <div style={{ fontWeight: 600, color: "var(--accent-pine)", marginTop: "0.2rem" }}>
                {statusMessage}
              </div>
            </div>
          </div>
        ) : (
          statusMessage && (
            <div
              role="status"
              aria-live="polite"
              className="banner"
              style={{ marginTop: "1.15rem", marginBottom: 0 }}
            >
              {statusMessage}
            </div>
          )
        )}
      </form>
    </section>
  );
};