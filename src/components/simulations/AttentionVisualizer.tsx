import React, { useState } from "react";
import { ATTENTION_SENTENCES } from "../../data/mediaAndLabs";
import { useProgress } from "../../context/ProgressContext";

export const AttentionVisualizer: React.FC = () => {
  const { completeLab } = useProgress();
  const [sentenceIdx, setSentenceIdx] = useState<number>(0);
  const [focusIdx, setFocusIdx] = useState<number>(ATTENTION_SENTENCES[0].defaultFocusIndex);
  const [badgeNotice, setBadgeNotice] = useState<string>("");

  const current = ATTENTION_SENTENCES[sentenceIdx];
  const interactiveIndices = Object.keys(current.weights).map(Number);
  const activeWeights = current.weights[focusIdx] ?? current.weights[current.defaultFocusIndex];

  const handleSentenceSwitch = (idx: number) => {
    setSentenceIdx(idx);
    setFocusIdx(ATTENTION_SENTENCES[idx].defaultFocusIndex);
    const first = completeLab("attention-lab", "sandbox-scientist", 35);
    if (first) {
      setBadgeNotice("Lab Achievement Unlocked: Explored Transformer Self-Attention (+35 XP).");
    }
  };

  const handleSelectToken = (idx: number) => {
    if (!current.weights[idx]) return;
    setFocusIdx(idx);
    const first = completeLab("attention-lab", "sandbox-scientist", 35);
    if (first) {
      setBadgeNotice("Lab Achievement Unlocked: Explored Transformer Self-Attention (+35 XP).");
    }
  };

  const tokenCount = current.tokens.length;
  const svgWidth = 860;
  const stepX = svgWidth / tokenCount;

  return (
    <section className="lab-panel" aria-labelledby="attention-title">
      <div className="lab-header">
        <div>
          <span className="mono-label mono-label-accent">
            Interactive Visualizer 01B // Transformer Self-Attention
          </span>
          <h2 id="attention-title">How Context Resolves Ambiguous Words</h2>
        </div>
        <div className="tab-row" role="group" aria-label="Choose Example Sentence">
          {ATTENTION_SENTENCES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className="tab-btn"
              aria-pressed={idx === sentenceIdx}
              onClick={() => handleSentenceSwitch(idx)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {badgeNotice && (
        <div className="banner banner-success" role="status" aria-live="polite">
          {badgeNotice}
        </div>
      )}

      <p style={{ marginTop: 0, fontSize: "0.93rem", color: "var(--text-body)" }}>
        Click any highlighted token below (<strong>trophy</strong>, <strong>suitcase</strong>,{" "}
        <strong>it</strong>, or the final adjective) to inspect where a transformer attention head routes its context weights.
      </p>

      {/* SVG Attention Arc Canvas */}
      <div className="attention-stage">
        <svg
          viewBox={`0 0 ${svgWidth} 125`}
          width="100%"
          role="img"
          aria-label={`Attention arc visualization focused on token ${current.tokens[focusIdx]}`}
        >
          {activeWeights.map((weight, targetIdx) => {
            if (targetIdx === focusIdx || weight < 0.03) return null;
            const x1 = focusIdx * stepX + stepX / 2;
            const x2 = targetIdx * stepX + stepX / 2;
            const dist = Math.abs(x2 - x1);
            const arcHeight = Math.min(112, 24 + dist * 0.16);
            const midX = (x1 + x2) / 2;
            const strokeW = Math.max(1.2, weight * 13);
            const isTop = weight >= 0.25;

            return (
              <path
                key={targetIdx}
                d={`M ${x1} 118 Q ${midX} ${118 - arcHeight}, ${x2} 118`}
                fill="none"
                stroke={isTop ? "var(--theme-accent)" : "var(--text-muted)"}
                strokeOpacity={Math.min(1, 0.28 + weight * 1.6)}
                strokeWidth={strokeW}
              />
            );
          })}
        </svg>

        <div className="attention-token-strip">
          {current.tokens.map((tok, idx) => {
            const clickable = interactiveIndices.includes(idx);
            const isFocused = idx === focusIdx;
            const weight = activeWeights[idx] ?? 0;

            return (
              <button
                key={`${tok}-${idx}`}
                type="button"
                disabled={!clickable}
                onClick={() => handleSelectToken(idx)}
                className={`attn-token ${clickable ? "clickable" : ""} ${isFocused ? "focused" : ""}`}
                style={{
                  borderBottomWidth: weight >= 0.2 ? "4px" : "1px",
                  borderBottomColor: weight >= 0.2 ? "var(--theme-accent)" : undefined
                }}
              >
                <span className="attn-word">{tok}</span>
                <span className="attn-pct">{Math.round(weight * 100)}%</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="takeaway-rule" style={{ marginTop: "1rem", marginBottom: 0 }}>
        <strong>Attention Head Reading ({current.tokens[focusIdx]}):</strong>{" "}
        {current.explanations[focusIdx]}
      </div>
    </section>
  );
};