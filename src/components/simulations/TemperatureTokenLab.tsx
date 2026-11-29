import React, { useMemo, useState } from "react";
import { Sliders, Sparkles } from "lucide-react";
import { TOKEN_PROMPTS } from "../../data/curriculum";
import { useProgress } from "../../context/ProgressContext";

interface ComputedToken {
  token: string;
  logit: number;
  note: string;
  prob: number;
}

function computeSoftmax(
  candidates: { token: string; logit: number; note: string }[],
  temperature: number
): { items: ComputedToken[]; entropy: number } {
  const safeT = Math.max(0.1, temperature);
  const scaled = candidates.map((c) => c.logit / safeT);
  const maxLogit = Math.max(...scaled);
  const exps = scaled.map((v) => Math.exp(v - maxLogit));
  const sum = exps.reduce((a, b) => a + b, 0);

  const items = candidates.map((c, i) => ({
    ...c,
    prob: exps[i] / sum
  }));

  const entropy = -items.reduce((acc, item) => {
    return item.prob > 1e-9 ? acc + item.prob * Math.log2(item.prob) : acc;
  }, 0);

  return { items, entropy };
}

type FitMode = "underfit" | "balanced" | "overfit";

const FIT_DATA: Record<
  FitMode,
  {
    label: string;
    trainAcc: string;
    testAcc: string;
    pathD: string;
    diagnosis: string;
  }
> = {
  underfit: {
    label: "Underfit (Degree 1 Line)",
    trainAcc: "71%",
    testAcc: "69%",
    pathD: "M 20 155 L 380 45",
    diagnosis:
      "Model capacity is too rigid to capture the curved underlying relationship, producing high error on both training and test data."
  },
  balanced: {
    label: "Balanced Fit (Smooth Curve)",
    trainAcc: "92%",
    testAcc: "90%",
    pathD: "M 20 165 Q 150 40, 260 85 T 380 30",
    diagnosis:
      "Captures the true signal while ignoring random sensor noise—training and unseen test accuracy stay closely aligned."
  },
  overfit: {
    label: "Overfit (Memorized Noise)",
    trainAcc: "99%",
    testAcc: "64%",
    pathD: "M 20 165 L 65 112 L 110 148 L 155 42 L 205 110 L 255 62 L 310 120 L 350 28 L 380 55",
    diagnosis:
      "The model bends violently through every single training point (including noise), causing severe errors on unseen test points."
  }
};

const DATA_POINTS = [
  { x: 25, y: 162, type: "train" },
  { x: 65, y: 112, type: "train" },
  { x: 110, y: 148, type: "train" },
  { x: 155, y: 42, type: "train" },
  { x: 205, y: 110, type: "train" },
  { x: 255, y: 62, type: "train" },
  { x: 310, y: 120, type: "train" },
  { x: 350, y: 28, type: "train" },
  { x: 90, y: 108, type: "test" },
  { x: 185, y: 74, type: "test" },
  { x: 285, y: 78, type: "test" },
  { x: 335, y: 58, type: "test" }
];

export const TemperatureTokenLab: React.FC = () => {
  const { completeLab } = useProgress();
  const [activeTab, setActiveTab] = useState<"temperature" | "overfitting">("temperature");
  const [presetId, setPresetId] = useState<string>(TOKEN_PROMPTS[0].id);
  const [temperature, setTemperature] = useState<number>(0.8);
  const [sampledToken, setSampledToken] = useState<string | null>(null);
  const [fitMode, setFitMode] = useState<FitMode>("balanced");
  const [xpNotice, setXpNotice] = useState<string>("");

  const preset = TOKEN_PROMPTS.find((p) => p.id === presetId) ?? TOKEN_PROMPTS[0];
  const { items, entropy } = useMemo(
    () => computeSoftmax(preset.candidates, temperature),
    [preset, temperature]
  );

  const awardLabXp = () => {
    const first = completeLab("temperature-lab", "sandbox-scientist", 35);
    if (first) {
      setXpNotice("Lab Achievement unlocked: Token & Fit Scientist (+35 XP)!");
    }
  };

  const handleSample = () => {
    const r = Math.random();
    let cumulative = 0;
    let pick = items[items.length - 1].token;
    for (const item of items) {
      cumulative += item.prob;
      if (r <= cumulative) {
        pick = item.token;
        break;
      }
    }
    setSampledToken(pick);
    awardLabXp();
  };

  const handleFitChange = (mode: FitMode) => {
    setFitMode(mode);
    awardLabXp();
  };

  return (
    <section className="lab-panel" aria-labelledby="lab1-title">
      <div className="lab-header">
        <div>
          <span className="card-tag">Interactive Sandbox &bull; Live Math Engine</span>
          <h2 id="lab1-title" style={{ margin: 0 }}>
            Inside the Model: Softmax Temperature &amp; Generalization
          </h2>
        </div>
        <div className="tab-row" role="group" aria-label="Simulation Mode">
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activeTab === "temperature"}
            onClick={() => setActiveTab("temperature")}
          >
            <Sliders size={14} aria-hidden="true" /> Softmax Token Explorer
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activeTab === "overfitting"}
            onClick={() => setActiveTab("overfitting")}
          >
            Overfitting Curve Visualizer
          </button>
        </div>
      </div>

      {xpNotice && (
        <div className="banner banner-success" role="status" aria-live="polite">
          {xpNotice}
        </div>
      )}

      {activeTab === "temperature" ? (
        <div>
          <div className="grid-2" style={{ marginBottom: "1.25rem" }}>
            <div>
              <label htmlFor="prompt-preset" className="field-label">
                1. Choose Input Context
              </label>
              <select
                id="prompt-preset"
                value={presetId}
                onChange={(e) => {
                  setPresetId(e.target.value);
                  setSampledToken(null);
                }}
              >
                {TOKEN_PROMPTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.contextNote}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="temp-slider" className="field-label">
                2. Temperature (T = {temperature.toFixed(2)}) &bull; Entropy:{" "}
                {entropy.toFixed(2)} bits
              </label>
              <input
                id="temp-slider"
                type="range"
                min="0.1"
                max="2.0"
                step="0.05"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)"
                }}
              >
                <span>0.10 (Deterministic)</span>
                <span>1.00 (Baseline)</span>
                <span>2.00 (High Randomness)</span>
              </div>
            </div>
          </div>

          <div className="code-output" style={{ marginBottom: "1.25rem" }}>
            <span>{preset.prefix}</span>
            <span
              style={{
                background: "#0f766e",
                color: "#ffffff",
                padding: "2px 6px",
                borderRadius: "4px",
                marginLeft: "4px",
                fontWeight: 700
              }}
            >
              {sampledToken ?? " [next token?]"}
            </span>
          </div>

          <div aria-label="Next token probability distribution">
            {items.map((item) => {
              const pct = item.prob * 100;
              return (
                <div key={item.token} className="token-row">
                  <span className={`token-chip ${sampledToken === item.token ? "sampled" : ""}`}>
                    {item.token}
                  </span>
                  <div>
                    <div className="bar-bg">
                      <div className="bar-fg" style={{ width: `${Math.max(pct, 1)}%` }} />
                    </div>
                    <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: "2px" }}>
                      Logit: {item.logit.toFixed(1)} &bull; {item.note}
                    </div>
                  </div>
                  <strong style={{ textAlign: "right", fontSize: "0.9rem" }}>
                    {pct.toFixed(1)}%
                  </strong>
                </div>
              );
            })}
          </div>

          <div className="action-row" style={{ marginTop: "1rem" }}>
            <button type="button" className="btn btn-teal" onClick={handleSample}>
              <Sparkles size={15} aria-hidden="true" /> Sample Next Token
            </button>
            <span style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
              Formula: p(i) = exp(logit_i / T) / &Sigma; exp(logit_j / T)
            </span>
          </div>
        </div>
      ) : (
        <div>
          <div className="tab-row" style={{ marginBottom: "1.25rem" }}>
            {(["underfit", "balanced", "overfit"] as FitMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className="tab-btn"
                aria-pressed={fitMode === mode}
                onClick={() => handleFitChange(mode)}
              >
                {FIT_DATA[mode].label}
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ alignItems: "center" }}>
            <div
              style={{
                background: "var(--bg-elevated)",
                borderRadius: "var(--radius-md)",
                padding: "1rem",
                border: "1px solid var(--border-subtle)"
              }}
            >
              <svg
                viewBox="0 0 400 190"
                width="100%"
                role="img"
                aria-label={`Scatter plot demonstrating ${FIT_DATA[fitMode].label}`}
              >
                <line x1="20" y1="170" x2="385" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="20" y1="15" x2="20" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
                <path
                  d={FIT_DATA[fitMode].pathD}
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {DATA_POINTS.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.type === "train" ? 5 : 6}
                    fill={pt.type === "train" ? "#0f172a" : "#0f766e"}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>
              <div style={{ display: "flex", gap: "1rem", fontSize: "0.8rem", marginTop: "0.4rem" }}>
                <span>&bull; Dark dots = Training data</span>
                <span style={{ color: "var(--accent-teal)", fontWeight: 700 }}>
                  &bull; Teal dots = Unseen test data
                </span>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}>
                <div className="card" style={{ flex: 1, padding: "0.9rem" }}>
                  <span className="card-tag">Training Accuracy</span>
                  <strong style={{ fontSize: "1.5rem" }}>{FIT_DATA[fitMode].trainAcc}</strong>
                </div>
                <div className="card" style={{ flex: 1, padding: "0.9rem" }}>
                  <span className="card-tag">Unseen Test Accuracy</span>
                  <strong style={{ fontSize: "1.5rem", color: "var(--accent-teal)" }}>
                    {FIT_DATA[fitMode].testAcc}
                  </strong>
                </div>
              </div>
              <div className="takeaway-box">{FIT_DATA[fitMode].diagnosis}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};