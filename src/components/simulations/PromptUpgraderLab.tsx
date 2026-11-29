import React, { useMemo, useState } from "react";
import { CheckCircle2, Sparkles, XCircle } from "lucide-react";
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
      setXpNotice("Lab Achievement unlocked: RTCF Prompt Architect (+35 XP)!");
    }
  };

  const handleCheckOwn = () => {
    if (score.total >= 80) {
      const first = completeLab("prompt-upgrader", "prompt-engineer", 35);
      if (first) {
        setXpNotice("Your custom prompt scored 80+/100! Badge unlocked (+35 XP).");
      } else {
        setXpNotice(`Strong engineered prompt (${score.total}/100)!`);
      }
    } else {
      setXpNotice(
        `Current score: ${score.total}/100. Add the missing RTCF dimensions below to reach 80+.`
      );
    }
  };

  const checklist = [
    { label: "Role (e.g., 'Act as an AP Physics tutor')", ok: score.hasRole },
    { label: "Task (clear action verb like 'quiz', 'critique', 'compare')", ok: score.hasTask },
    { label: "Context (grade level, subject, specific unit, 14+ words)", ok: score.hasContext },
    { label: "Format (table, bullets, step-by-step, one question at a time)", ok: score.hasFormat },
    { label: "Active Recall / Guardrail (hints, wait for my attempt, cite source)", ok: score.hasVerification }
  ];

  return (
    <section className="lab-panel" aria-labelledby="lab2-title">
      <div className="lab-header">
        <div>
          <span className="card-tag">Interactive Studio &bull; Live Rubric Parser</span>
          <h2 id="lab2-title" style={{ margin: 0 }}>
            RTCF Prompt Upgrader &amp; Grounding Comparator
          </h2>
        </div>
        <span className={`pill ${score.total >= 80 ? "pill-green" : score.total >= 40 ? "pill-amber" : "pill-red"}`}>
          Live Prompt Score: {score.total} / 100
        </span>
      </div>

      {xpNotice && (
        <div className="banner banner-info" role="status" aria-live="polite">
          {xpNotice}
        </div>
      )}

      <div className="grid-2">
        <div>
          <label htmlFor="prompt-editor" className="field-label">
            Draft or Edit Your Study Prompt
          </label>
          <textarea
            id="prompt-editor"
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            aria-describedby="prompt-help"
          />
          <p id="prompt-help" style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.4rem" }}>
            Tip: Aim for 80+ by specifying Role, Task, Context, Format, and an active-learning guardrail.
          </p>
          <div className="action-row" style={{ marginTop: "0.75rem" }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCheckOwn}>
              Score My Prompt
            </button>
            <button type="button" className="btn btn-teal btn-sm" onClick={handleLoadStrong}>
              <Sparkles size={14} aria-hidden="true" /> Upgrade to Strong RTCF Example
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setPromptText(SAMPLE_WEAK)}
            >
              Reset to Vague
            </button>
          </div>
        </div>

        <div>
          <h3 style={{ marginTop: 0, fontSize: "1rem" }}>Real-Time Diagnostic Rubric</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.55rem" }}>
            {checklist.map((item) => (
              <li
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  padding: "0.55rem 0.75rem",
                  borderRadius: "var(--radius-sm)",
                  background: item.ok ? "var(--status-green-bg)" : "var(--bg-elevated)",
                  color: item.ok ? "var(--status-green)" : "var(--text-secondary)",
                  fontSize: "0.88rem",
                  fontWeight: 600
                }}
              >
                {item.ok ? (
                  <CheckCircle2 size={16} aria-hidden="true" />
                ) : (
                  <XCircle size={16} aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-subtle)", margin: "1.75rem 0" }} />

      <div>
        <div className="lab-header" style={{ borderBottom: "none", marginBottom: "0.5rem", paddingBottom: 0 }}>
          <h3 style={{ margin: 0 }}>Grounded (RAG) vs. Ungrounded Answer Comparison</h3>
          <div className="tab-row">
            <button
              type="button"
              className="tab-btn"
              aria-pressed={groundingMode === "ungrounded"}
              onClick={() => setGroundingMode("ungrounded")}
            >
              Ungrounded (Memory Only)
            </button>
            <button
              type="button"
              className="tab-btn"
              aria-pressed={groundingMode === "grounded"}
              onClick={() => setGroundingMode("grounded")}
            >
              Grounded (With Source Notes)
            </button>
          </div>
        </div>

        <div className="code-output">
          {groundingMode === "ungrounded" ? (
            <>
              <div>Prompt: &quot;What late-work policy does our AP Physics syllabus specify?&quot;</div>
              <br />
              <div style={{ color: "#fca5a5" }}>
                [Ungrounded Risk] &quot;Most AP Physics classes deduct 10% per school day and stop accepting labs after one week.&quot;
              </div>
              <div style={{ color: "#cbd5e1", marginTop: "0.5rem" }}>
                &rarr; Sounds plausible, but completely fabricated for your actual classroom.
              </div>
            </>
          ) : (
            <>
              <div>
                Prompt: &quot;Using ONLY the pasted syllabus text below, state the late-lab policy and quote the exact line. If missing, say Not Specified.&quot;
              </div>
              <br />
              <div style={{ color: "#86efac" }}>
                [Grounded Output] &quot;Labs submitted within 48 hours of the lab date receive up to 85% credit; after 48 hours, students must attend office hours.&quot;
              </div>
              <div style={{ color: "#cbd5e1", marginTop: "0.5rem" }}>
                &rarr; Verifiable, traceable, and immune to generic guesswork.
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};