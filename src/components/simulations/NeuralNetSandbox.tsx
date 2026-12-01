import React, { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";
import { useToast } from "../../context/ToastContext";

type ActivationFn = "sigmoid" | "relu";

export const NeuralNetSandbox: React.FC = () => {
  const { completeLab } = useProgress();
  const { pushToast } = useToast();

  const [x1, setX1] = useState<number>(1.0);
  const [x2, setX2] = useState<number>(0.6);
  const [w1, setW1] = useState<number>(0.4);
  const [w2, setW2] = useState<number>(-0.5);
  const [bias, setBias] = useState<number>(0.1);
  const [target, setTarget] = useState<number>(0.9);
  const [lr, setLr] = useState<number>(0.5);
  const [activation, setActivation] = useState<ActivationFn>("sigmoid");
  const [stepCount, setStepCount] = useState<number>(0);

  // Forward pass: z = w1*x1 + w2*x2 + b
  const z = w1 * x1 + w2 * x2 + bias;
  const output = activation === "sigmoid" ? 1 / (1 + Math.exp(-z)) : Math.max(0, z);
  const error = output - target;
  const loss = 0.5 * error * error;

  const handleGradientStep = () => {
    const dOutDz =
      activation === "sigmoid" ? output * (1 - output) : z > 0 ? 1 : 0.05;
    const dLossDz = error * dOutDz;

    const nextW1 = Math.max(-2, Math.min(2, +(w1 - lr * dLossDz * x1).toFixed(3)));
    const nextW2 = Math.max(-2, Math.min(2, +(w2 - lr * dLossDz * x2).toFixed(3)));
    const nextB = Math.max(-2, Math.min(2, +(bias - lr * dLossDz).toFixed(3)));

    setW1(nextW1);
    setW2(nextW2);
    setBias(nextB);
    setStepCount((c) => c + 1);

    const first = completeLab("neural-sandbox", "sandbox-scientist", 35);
    if (first) {
      pushToast("Lab Medal Unlocked (+35 XP)", "Ran live backpropagation on the Neuron Sandbox.", "xp");
    }
  };

  const handleReset = () => {
    setX1(1.0);
    setX2(0.6);
    setW1(0.4);
    setW2(-0.5);
    setBias(0.1);
    setTarget(0.9);
    setStepCount(0);
  };

  const strokeForWeight = (w: number) => (w >= 0 ? "#1a56db" : "#c81e1e");
  const widthForWeight = (w: number) => Math.max(1.5, Math.min(6, Math.abs(w) * 3.5));

  return (
    <section className="lab-panel" aria-labelledby="nn-title">
      <div className="lab-header">
        <div>
          <span className="mono-label mono-label-accent">
            Interactive Sandbox 01C &bull; Live Forward Pass &amp; Backpropagation
          </span>
          <h2 id="nn-title">Train an Artificial Neuron Step-by-Step</h2>
        </div>
        <div className="tab-row" role="group" aria-label="Activation Function">
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activation === "sigmoid"}
            onClick={() => setActivation("sigmoid")}
          >
            Sigmoid (0 to 1)
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activation === "relu"}
            onClick={() => setActivation("relu")}
          >
            ReLU (max(0, z))
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: "center" }}>
        {/* Animated SVG Neuron Diagram */}
        <div className="nn-stage">
          <svg
            viewBox="0 0 460 220"
            width="100%"
            role="img"
            aria-label={`Neuron diagram computing output ${output.toFixed(3)} toward target ${target.toFixed(2)}`}
          >
            {/* Animated Signal Wires */}
            <line
              x1="78"
              y1="62"
              x2="215"
              y2="110"
              stroke={strokeForWeight(w1)}
              strokeWidth={widthForWeight(w1)}
              className="signal-wire"
            />
            <line
              x1="78"
              y1="158"
              x2="215"
              y2="110"
              stroke={strokeForWeight(w2)}
              strokeWidth={widthForWeight(w2)}
              className="signal-wire"
            />
            <line
              x1="255"
              y1="110"
              x2="375"
              y2="110"
              stroke="#047857"
              strokeWidth="3.5"
              className="signal-wire"
            />

            {/* Weight Callout Labels */}
            <rect x="116" y="54" width="66" height="22" rx="4" fill="#ffffff" stroke={strokeForWeight(w1)} strokeWidth="1.25" />
            <text x="149" y="69" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600" fill="#0b1d42">
              w₁={w1.toFixed(2)}
            </text>

            <rect x="116" y="142" width="66" height="22" rx="4" fill="#ffffff" stroke={strokeForWeight(w2)} strokeWidth="1.25" />
            <text x="149" y="157" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600" fill="#0b1d42">
              w₂={w2.toFixed(2)}
            </text>

            {/* Input Nodes */}
            <circle cx="56" cy="62" r="24" fill="#ffffff" stroke="#1a56db" strokeWidth="2.5" />
            <text x="56" y="59" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#4b6769">
              x₁
            </text>
            <text x="56" y="72" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" fill="#0b1d42">
              {x1.toFixed(1)}
            </text>

            <circle cx="56" cy="158" r="24" fill="#ffffff" stroke="#1a56db" strokeWidth="2.5" />
            <text x="56" y="155" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#4b6769">
              x₂
            </text>
            <text x="56" y="168" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" fill="#0b1d42">
              {x2.toFixed(1)}
            </text>

            {/* Hidden Sum + Activation Neuron */}
            <circle cx="235" cy="110" r="36" fill="#0b1d42" stroke="#38bdf8" strokeWidth="3" />
            <text x="235" y="102" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#93c5fd">
              z={z.toFixed(2)}
            </text>
            <text x="235" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#ffffff">
              {activation.toUpperCase()}
            </text>
            <text x="235" y="132" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#cbd5e1">
              b={bias.toFixed(2)}
            </text>

            {/* Output Node */}
            <rect x="366" y="76" width="80" height="68" rx="8" fill="#047857" />
            <text x="406" y="99" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#d1fae5">
              PREDICTION
            </text>
            <text x="406" y="121" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="19" fontWeight="700" fill="#ffffff">
              {output.toFixed(3)}
            </text>
            <text x="406" y="136" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#a7f3d0">
              Goal: {target.toFixed(2)}
            </text>
          </svg>

          <div className="nn-metrics-row">
            <div>
              <span className="mono-label">Squared Loss</span>
              <strong style={{ display: "block", fontSize: "1.25rem", color: loss < 0.01 ? "var(--accent-pine)" : "var(--accent-copper)" }}>
                {loss.toFixed(4)}
              </strong>
            </div>
            <div>
              <span className="mono-label">Training Steps</span>
              <strong style={{ display: "block", fontSize: "1.25rem" }}>{stepCount}</strong>
            </div>
            <div>
              <span className="mono-label">Formula</span>
              <code style={{ fontSize: "0.78rem" }}>z = w₁x₁ + w₂x₂ + b</code>
            </div>
          </div>
        </div>

        {/* Sliders & Backprop Controls */}
        <div style={{ display: "grid", gap: "0.85rem" }}>
          <div className="grid-2" style={{ gap: "0.9rem" }}>
            <div>
              <label htmlFor="nn-w1" className="field-label">
                Weight w₁: {w1.toFixed(2)}
              </label>
              <input id="nn-w1" type="range" min="-2" max="2" step="0.05" value={w1} onChange={(e) => setW1(parseFloat(e.target.value))} />
            </div>
            <div>
              <label htmlFor="nn-w2" className="field-label">
                Weight w₂: {w2.toFixed(2)}
              </label>
              <input id="nn-w2" type="range" min="-2" max="2" step="0.05" value={w2} onChange={(e) => setW2(parseFloat(e.target.value))} />
            </div>
            <div>
              <label htmlFor="nn-bias" className="field-label">
                Bias b: {bias.toFixed(2)}
              </label>
              <input id="nn-bias" type="range" min="-2" max="2" step="0.05" value={bias} onChange={(e) => setBias(parseFloat(e.target.value))} />
            </div>
            <div>
              <label htmlFor="nn-lr" className="field-label">
                Learning Rate: {lr.toFixed(2)}
              </label>
              <input id="nn-lr" type="range" min="0.05" max="1.5" step="0.05" value={lr} onChange={(e) => setLr(parseFloat(e.target.value))} />
            </div>
          </div>

          <div>
            <label htmlFor="nn-target" className="field-label">
              Target Label (Ground Truth): {target.toFixed(2)}
            </label>
            <input id="nn-target" type="range" min="0.1" max="0.95" step="0.05" value={target} onChange={(e) => setTarget(parseFloat(e.target.value))} />
          </div>

          <div className="action-row" style={{ marginTop: "0.4rem" }}>
            <button type="button" className="btn btn-primary" onClick={handleGradientStep}>
              <Play size={15} aria-hidden="true" /> Run 1 Gradient Descent Step
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
              <RotateCcw size={14} aria-hidden="true" /> Reset Weights
            </button>
          </div>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Click <strong>Run 1 Gradient Descent Step</strong> repeatedly to watch calculus automatically nudge w₁, w₂, and b until Loss drops toward 0.0000.
          </p>
        </div>
      </div>
    </section>
  );
};