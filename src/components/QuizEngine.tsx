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
      setStatusMessage(`Answer all ${questions.length} items before grading (${unanswered} remaining).`);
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
      setStatusMessage(
        firstTime
          ? `Result: ${correctCount}/${questions.length}. Module mastered (+100 XP & badge unlocked).`
          : `Result: ${correctCount}/${questions.length}. Mastery confirmed (XP previously claimed).`
      );
    } else {
      setStatusMessage(
        `Result: ${correctCount}/${questions.length}. Reach at least ${passing}/${questions.length} to unlock this module badge.`
      );
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setStatusMessage("");
  };

  return (
    <section className="quiz-wrapper" aria-labelledby={`quiz-heading-${moduleId}`}>
      <div className="lab-header">
        <div>
          <span className="mono-label">Assessment // 5 Questions (80% to Pass)</span>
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
                {q.options.map((opt, optIdx) => (
                  <label key={opt} className="quiz-option">
                    <input
                      type="radio"
                      name={q.id}
                      checked={chosen === optIdx}
                      onChange={() => handleSelect(q.id, optIdx)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {submitted && (
                <div className={`quiz-feedback ${chosen !== undefined && isCorrect ? "ok" : "bad"}`}>
                  {chosen === undefined
                    ? "Select an option to grade this item."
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
            Grade Assessment
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            <RotateCcw size={14} aria-hidden="true" /> Clear
          </button>
          {nextHref && nextLabel && (
            <a href={nextHref} className="btn btn-forest">
              {nextLabel}
            </a>
          )}
        </div>

        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`banner ${statusMessage.includes("mastered") || statusMessage.includes("confirmed") ? "banner-success" : ""}`}
            style={{ marginTop: "1.1rem", marginBottom: 0 }}
          >
            {statusMessage}
          </div>
        )}
      </form>
    </section>
  );
};