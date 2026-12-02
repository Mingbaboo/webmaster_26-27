import React, { useState } from "react";
import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { useToast } from "../context/ToastContext";
import type { BadgeId } from "../types/schema";

interface InlineMicroCheckProps {
  checkId: string;
  badgeId: BadgeId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const InlineMicroCheck: React.FC<InlineMicroCheckProps> = ({
  checkId,
  badgeId,
  question,
  options,
  correctIndex,
  explanation
}) => {
  const { completeLab } = useProgress();
  const { pushToast } = useToast();
  const [picked, setPicked] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    setPicked(idx);
    if (idx === correctIndex) {
      const first = completeLab(`micro-${checkId}`, badgeId, 15);
      if (first) {
        pushToast("Quick-Check Cleared (+15 XP)", "Locked in the core concept before moving on.", "xp");
      }
    }
  };

  const isCorrect = picked === correctIndex;

  return (
    <aside className="micro-check-strip" aria-label="Quick understanding check">
      <div className="micro-check-head">
        <span className="kicker">
          <HelpCircle size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
          15-Second Pause &amp; Check
        </span>
        {picked !== null && (
          <span className={`tag ${isCorrect ? "tag-green" : "tag-red"}`}>
            {isCorrect ? "+15 XP Verified" : "Try Another"}
          </span>
        )}
      </div>

      <p className="micro-check-q">{question}</p>

      <div className="micro-check-options">
        {options.map((opt, idx) => {
          const chosen = picked === idx;
          let cls = "micro-opt-btn";
          if (chosen && idx === correctIndex) cls += " is-correct";
          else if (chosen && idx !== correctIndex) cls += " is-wrong";

          return (
            <button
              key={opt}
              type="button"
              className={cls}
              aria-pressed={chosen}
              onClick={() => handlePick(idx)}
            >
              <span className="micro-letter">{String.fromCharCode(65 + idx)}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div
          className={`micro-feedback ${isCorrect ? "ok" : "bad"}`}
          role="status"
          aria-live="polite"
        >
          {isCorrect ? (
            <CheckCircle2 size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
          ) : (
            <XCircle size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
          )}
          <span>{explanation}</span>
        </div>
      )}
    </aside>
  );
};