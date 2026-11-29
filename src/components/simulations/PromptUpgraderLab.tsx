import React, { useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";

interface PromptScore {
  total: number;
  hasRole: boolean;
  hasTask: boolean;
  hasContext: boolean;
  hasFormat: boolean;
  hasVerification: boolean;
}

function evaluatePrompt(text: string): PromptScore {
  const lower = text.toLowerCase();
  const hasRole = /(act as|you are|role:|as a|as an|tutor|coach|teacher|grader)/.test(lower);
  const hasTask =
    /(quiz|compare|explain|debug|critique|create|outline|check|solve|ask me|generate|list)/.test(
      lower
    );
  const hasContext =
    text.trim().split(/\s+/).length >= 14 &&
    /(grade|ap |chapter|unit|exam|class|rubric|topic|biology|calculus|history|physics|spanish|essay|code|for)/.test(
      lower
    );
  const hasFormat =
    /(table|bullet|numbered|step-by-step|one question at a time|json|checklist|concise|sentences|rubric|format)/.test(
      lower
    );
  const hasVerification =
    /(hint|do not give|wait for my|cite|verify|source|explain why|counterargument|check)/.test(
      lower
    );

  const total =
    (hasRole ? 20 : 0) +
    (hasTask ? 20 : 0) +
    (hasContext ? 20 : 0) +
    (hasFormat ? 20 : 0) +
    (hasVerification ? 20 : 0);

  return { total, hasRole, hasTask, hasContext, hasFormat, hasVerification };
}

const SAMPLE_WEAK = "Tell me about photosynthesis for my test.";
const SAMPLE_STRONG =
  "Act as an AP Biology tutor. Quiz me on the light-dependent reactions of photosynthesis for my 11th-grade unit exam. Ask one question at a time in a numbered format, wait for my answer before explaining why, and do not give away the solution immediately.";

export const PromptUpgraderLab: React.FC = () => {
  const { completeLab } = useProgress();
  const [promptText, setPromptText] = useState<string>(SAMPLE_WEAK);
  const [groundingMode, setGroundingMode] = useState<"ungrounded" | "grounded">("ungrounded");
  const [xpNotice, setXpNotice] = useState<string>("");

  const score = useMemo(() => evaluatePrompt(promptText), [promptText]);

  const handleLoadStrong = () => {
    setPromptText(SAMPLE_STRONG);
    const first = completeLab("prompt-upgrader", "prompt-engineer", 35);
    if (first) {
      setXpNotice("Lab Badge Unlocked: RTCF Prompt Architect (+35 XP).");
    }
  };

  const handleCheckOwn = () => {
    if (score.total >= 80) {
      const first = completeLab("prompt-upgrader", "prompt-engineer", 35);
      setXpNotice(
        first
          ? "Your custom prompt scored 80+/100. Badge unlocked (+35 XP)."
          : `Prompt verified at ${score.total}/100.`
      );
    } else {
      setXpNotice(
        `Current score: ${score.total}/100. Satisfy at least four RTCF criteria below to reach 80+.`
      );
    }
  };

  const checklist = [
    { label: "Role — specifies persona (e.g., 'Act as an AP Physics tutor')", ok: score.hasRole },
    { label: "Task — explicit cognitive action ('quiz', 'critique', 'compare')", ok: score.hasTask },
    { label: "Context — grade level, course/topic, 14+ words", ok: score.hasContext },
    { label: "Format — table, bullets, step-by-step, or one question at a time", ok: score.hasFormat },
    { label: "Guardrail — hints only, wait for attempt, or require citations", ok: score.hasVerification }
  ];

  return (
    <section className="lab-panel" aria-labelledby="lab2-title">
      <div className="lab-header">
        <div>
          <span className="mono-label">Interactive Instrument 02 // Rubric Parser</span>
          <h2 id="lab2-title">RTCF Prompt Scorer &amp; RAG Grounding Comparison</h2>
        </div>
        <span className={`tag ${score.total >= 80 ? "tag-green" : score.total >= 40 ? "tag-amber" : "tag-red"}`}>
          Score: {score.total} / 100
        </span>
      </div>

      {xpNotice && (
        <div className="banner banner-success" role="status" aria-live="polite">
          {xpNotice}
        </div>
      )}

      <div className="grid-2">
        <div>
          <label htmlFor="prompt-editor" className="field-label">
            Study Prompt Input
          </label>
          <textarea
            id="prompt-editor"
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
          />
          <div className="action-row" style={{ marginTop: "0.85rem" }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCheckOwn}>
              Verify Score
            </button>
            <button type="button" className="btn btn-forest btn-sm" onClick={handleLoadStrong}>
              Load High-Scoring RTCF Example
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setPromptText(SAMPLE_WEAK)}
            >
              Reset
            </button>
          </div>
        </div>

        <div>
          <span className="field-label">Live Structural Checklist</span>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, borderTop: "1px solid var(--rule-hairline)" }}>
            {checklist.map((item) => (
              <li
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "0.55rem 0.65rem",
                  borderBottom: "1px solid var(--rule-hairline)",
                  background: item.ok ? "var(--accent-forest-soft)" : "transparent",
                  color: item.ok ? "var(--accent-forest)" : "var(--text-muted)",
                  fontSize: "0.86rem",
                  fontWeight: item.ok ? 600 : 400
                }}
              >
                {item.ok ? <Check size={15} aria-hidden="true" /> : <X size={15} aria-hidden="true" />}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--rule-strong)", marginTop: "1.75rem", paddingTop: "1.4rem" }}>
        <div className="lab-header" style={{ borderBottom: "none", marginBottom: "0.75rem", paddingBottom: 0 }}>
          <div>
            <span className="mono-label">Verification Principle</span>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", margin: "0.2rem 0 0" }}>
              Ungrounded Memory vs. Grounded Source Context (RAG)
            </h3>
          </div>
          <div className="tab-row">
            <button
              type="button"
              className="tab-btn"
              aria-pressed={groundingMode === "ungrounded"}
              onClick={() => setGroundingMode("ungrounded")}
            >
              Ungrounded
            </button>
            <button
              type="button"
              className="tab-btn"
              aria-pressed={groundingMode === "grounded"}
              onClick={() => setGroundingMode("grounded")}
            >
              Grounded (RAG)
            </button>
          </div>
        </div>

        <div className="code-output">
          {groundingMode === "ungrounded" ? (
            <>
              <div>QUERY: &quot;What late-lab penalty does our AP Physics syllabus specify?&quot;</div>
              <br />
              <div style={{ color: "#f7b2a6" }}>
                [UNGROUNDED GUESS] &quot;Most AP Physics classes deduct 10% per school day and stop accepting labs after one week.&quot;
              </div>
              <div style={{ color: "#d4cec0", marginTop: "0.45rem" }}>
                &rarr; Fluent but fabricated; the model has never seen your teacher&apos;s document.
              </div>
            </>
          ) : (
            <>
              <div>
                QUERY: &quot;Using ONLY the pasted syllabus excerpt below, quote the late-lab rule verbatim. If absent, state Not Specified.&quot;
              </div>
              <br />
              <div style={{ color: "#a7d7be" }}>
                [GROUNDED RESPONSE] &quot;Labs submitted within 48 hours of the lab date receive up to 85% credit; after 48 hours, students must attend office hours.&quot;
              </div>
              <div style={{ color: "#d4cec0", marginTop: "0.45rem" }}>
                &rarr; Directly auditable against your primary source.
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};