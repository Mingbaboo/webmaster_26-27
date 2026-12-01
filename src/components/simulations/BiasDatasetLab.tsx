import React, { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";
import { useToast } from "../../context/ToastContext";

export const BiasDatasetLab: React.FC = () => {
  const { completeLab } = useProgress();
  const { pushToast } = useToast();

  // Percentage of historical scholarship training records from Well-Funded vs Rural schools
  const [ruralSharePct, setRuralSharePct] = useState<number>(12);
  const [auditApplied, setAuditApplied] = useState<boolean>(false);

  // Synthetic deterministic subgroup confusion metrics reacting to dataset balance
  const baseRecallA = 0.91;
  const rawRecallB = Math.min(0.9, Math.max(0.42, 0.34 + ruralSharePct * 0.0115));
  const recallB = auditApplied ? Math.min(0.9, rawRecallB + 0.18) : rawRecallB;

  const groupASize = 800;
  const groupBSize = 200;
  const truePosA = Math.round(groupASize * 0.25 * baseRecallA);
  const falseNegA = Math.round(groupASize * 0.25) - truePosA;
  const trueNegA = Math.round(groupASize * 0.75 * 0.96);
  const falsePosA = Math.round(groupASize * 0.75) - trueNegA;

  const truePosB = Math.round(groupBSize * 0.25 * recallB);
  const falseNegB = Math.round(groupBSize * 0.25) - truePosB;
  const trueNegB = Math.round(groupBSize * 0.75 * 0.94);
  const falsePosB = Math.round(groupBSize * 0.75) - trueNegB;

  const overallAccuracy =
    ((truePosA + trueNegA + truePosB + trueNegB) / (groupASize + groupBSize)) * 100;
  const recallGap = Math.abs(baseRecallA - recallB) * 100;

  const handleToggleAudit = () => {
    setAuditApplied((v) => !v);
    const first = completeLab("bias-dataset-lab", "citation-pro", 35);
    if (first) {
      pushToast("Fairness Auditor (+35 XP)", "Tested subgroup recall vs. aggregate accuracy.", "xp");
    }
  };

  return (
    <section className="editorial-section-block" aria-labelledby="bias-lab-title">
      <div className="editorial-section-head">
        <div>
          <span className="kicker">
            <AlertTriangle size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
            Interactive Fairness Audit &bull; Live Subgroup Math
          </span>
          <h2 id="bias-lab-title">Why &ldquo;93% Overall Accuracy&rdquo; Can Still Hide Severe Bias</h2>
          <p className="subline">
            Imagine an automated scholarship screener trained on historical awards. Drag the training representation slider below to watch how aggregate accuracy looks great while underrepresented applicants get missed.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="bias-controls">
          <div>
            <label htmlFor="rural-share" className="field-label">
              Underrepresented Group Share in Training Data: <strong>{ruralSharePct}%</strong>
            </label>
            <input
              id="rural-share"
              type="range"
              min="5"
              max="50"
              step="1"
              value={ruralSharePct}
              onChange={(e) => setRuralSharePct(parseInt(e.target.value, 10))}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--text-muted)" }}>
              <span>5% (Heavily Skewed)</span>
              <span>50% (Balanced Representation)</span>
            </div>
          </div>

          <div className="bias-toggle-box">
            <label style={{ display: "flex", alignItems: "center", gap: "0.65rem", cursor: "pointer", fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={auditApplied}
                onChange={handleToggleAudit}
              />
              <span>Apply Subgroup Threshold Calibration &amp; Human Review</span>
            </label>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.86rem", color: "var(--text-muted)" }}>
              Auditing recall separately per subgroup catches silent disparities that overall accuracy conceals.
            </p>
          </div>

          <div className="bias-summary-row">
            <div>
              <span className="kicker">Overall Accuracy</span>
              <strong className="big-stat">{overallAccuracy.toFixed(1)}%</strong>
            </div>
            <div>
              <span className="kicker">Recall Gap (A vs B)</span>
              <strong
                className="big-stat"
                style={{ color: recallGap > 15 ? "var(--accent-copper)" : "var(--accent-pine)" }}
              >
                {recallGap.toFixed(1)} pts
              </strong>
            </div>
          </div>
        </div>

        <div className="bias-bars-panel">
          <div className="subgroup-meter">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
              <strong>Group A (Well-Represented) — Qualified Candidates Caught</strong>
              <strong>{Math.round(baseRecallA * 100)}% Recall</strong>
            </div>
            <div className="bar-bg" style={{ height: "18px" }}>
              <div className="bar-fg" style={{ width: `${baseRecallA * 100}%`, background: "#047857" }} />
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
              TP: {truePosA} &bull; Missed (FN): {falseNegA} &bull; FP: {falsePosA} &bull; TN: {trueNegA}
            </div>
          </div>

          <div className="subgroup-meter" style={{ marginTop: "1.15rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
              <strong>Group B (Underrepresented) — Qualified Candidates Caught</strong>
              <strong style={{ color: recallB < 0.72 ? "var(--accent-copper)" : "var(--accent-pine)" }}>
                {Math.round(recallB * 100)}% Recall
              </strong>
            </div>
            <div className="bar-bg" style={{ height: "18px" }}>
              <div
                className="bar-fg"
                style={{
                  width: `${recallB * 100}%`,
                  background: recallB < 0.72 ? "#c81e1e" : "#047857"
                }}
              />
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
              TP: {truePosB} &bull; Missed (FN): {falseNegB} &bull; FP: {falsePosB} &bull; TN: {trueNegB}
            </div>
          </div>

          <div className="takeaway-rule" style={{ marginTop: "1.15rem", marginBottom: 0 }}>
            <strong>Key Insight:</strong> Even when Group B has only {ruralSharePct}% training share and misses{" "}
            <strong>{falseNegB} of 50</strong> qualified scholars, overall accuracy stays above{" "}
            <strong>{Math.floor(overallAccuracy)}%</strong> because Group A is 4× larger.
          </div>
        </div>
      </div>
    </section>
  );
};