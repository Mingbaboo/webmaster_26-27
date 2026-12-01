import React, { useState } from "react";
import { CheckCircle2, Highlighter, RotateCcw } from "lucide-react";
import { HALLUCINATION_PASSAGES } from "../../data/mediaAndLabs";
import { useProgress } from "../../context/ProgressContext";
import { useToast } from "../../context/ToastContext";

export const HallucinationSpotter: React.FC = () => {
  const { completeLab } = useProgress();
  const { pushToast } = useToast();

  const [passageIdx, setPassageIdx] = useState<number>(0);
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState<boolean>(false);

  const passage = HALLUCINATION_PASSAGES[passageIdx];
  const totalHallucinations = passage.sentences.filter((s) => s.isHallucination).length;

  const toggleFlag = (id: string) => {
    if (checked) return;
    setFlaggedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGrade = () => {
    setChecked(true);
    const hits = passage.sentences.filter(
      (s) => s.isHallucination && flaggedIds.includes(s.id)
    ).length;
    const falseAlarms = passage.sentences.filter(
      (s) => !s.isHallucination && flaggedIds.includes(s.id)
    ).length;

    if (hits === totalHallucinations && falseAlarms === 0) {
      const first = completeLab("hallucination-spotter", "citation-pro", 35);
      pushToast(
        "Sharp Fact-Checker!",
        first
          ? `Caught all ${totalHallucinations} hallucinations with zero false alarms (+35 XP)!`
          : `Perfect audit: caught all ${totalHallucinations} fabricated claims.`,
        "xp"
      );
    }
  };

  const handleSwitch = (idx: number) => {
    setPassageIdx(idx);
    setFlaggedIds([]);
    setChecked(false);
  };

  return (
    <section className="editorial-section-block" aria-labelledby="hallucination-title">
      <div className="editorial-section-head">
        <div>
          <span className="kicker">
            <Highlighter size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
            Red-Pen Audit Challenge
          </span>
          <h2 id="hallucination-title">Spot the Hidden AI Hallucinations</h2>
          <p className="subline">
            Read the AI-generated study paragraph below and click the <strong>{totalHallucinations} sentences</strong> containing fabricated quotes, wrong dates, or non-existent citations.
          </p>
        </div>

        <div className="tab-row">
          {HALLUCINATION_PASSAGES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className="tab-btn"
              aria-pressed={idx === passageIdx}
              onClick={() => handleSwitch(idx)}
            >
              {p.subject}
            </button>
          ))}
        </div>
      </div>

      <div className="paper-manuscript">
        <div className="manuscript-meta">
          <span>Prompt: {passage.promptUsed}</span>
          <span>Flagged: {flaggedIds.length} / {totalHallucinations} suspected</span>
        </div>

        <p className="manuscript-body">
          {passage.sentences.map((s) => {
            const isFlagged = flaggedIds.includes(s.id);
            let stateClass = "";
            if (checked) {
              if (s.isHallucination && isFlagged) stateClass = "audit-caught";
              else if (s.isHallucination && !isFlagged) stateClass = "audit-missed";
              else if (!s.isHallucination && isFlagged) stateClass = "audit-false-alarm";
            } else if (isFlagged) {
              stateClass = "audit-flagged";
            }

            return (
              <button
                key={s.id}
                type="button"
                className={`sentence-span ${stateClass}`}
                onClick={() => toggleFlag(s.id)}
                aria-pressed={isFlagged}
              >
                {s.text}{" "}
              </button>
            );
          })}
        </p>

        <div className="action-row" style={{ marginTop: "1.2rem" }}>
          <button type="button" className="btn btn-primary" onClick={handleGrade} disabled={checked}>
            <CheckCircle2 size={15} aria-hidden="true" /> Check My Red-Pen Audit
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setFlaggedIds([]);
              setChecked(false);
            }}
          >
            <RotateCcw size={14} aria-hidden="true" /> Clear Marks
          </button>
        </div>

        {checked && (
          <div className="audit-breakdown" role="status" aria-live="polite">
            <h3 style={{ margin: "0 0 0.7rem", fontSize: "1.05rem" }}>Line-by-Line Verification Key</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.55rem" }}>
              {passage.sentences.map((s, idx) => (
                <li
                  key={s.id}
                  className={`audit-key-row ${s.isHallucination ? "is-fake" : "is-real"}`}
                >
                  <strong>
                    S{idx + 1} ({s.isHallucination ? "HALLUCINATION" : "VERIFIED"}):
                  </strong>{" "}
                  {s.reason}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};