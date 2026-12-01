import React, { useState } from "react";
import { AI_TIMELINE } from "../../data/mediaAndLabs";

export const AiTimelineStrip: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(5); // Default to 2017 Transformers
  const item = AI_TIMELINE[selectedIdx];

  return (
    <section className="timeline-strip" aria-labelledby="timeline-heading">
      <div className="timeline-top">
        <div>
          <span className="mono-label mono-label-accent">Historical Scrubber // 1950&ndash;2026</span>
          <h2 id="timeline-heading" style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "1.45rem", margin: "0.2rem 0 0" }}>
            Seven Milestones That Shaped Modern AI
          </h2>
        </div>
        <span className="tag tag-theme">{item.era}</span>
      </div>

      <div className="timeline-nodes" role="tablist" aria-label="AI History Milestones">
        {AI_TIMELINE.map((m, idx) => (
          <button
            key={m.year}
            type="button"
            role="tab"
            aria-selected={idx === selectedIdx}
            className={`timeline-node ${idx === selectedIdx ? "active" : ""}`}
            onClick={() => setSelectedIdx(idx)}
          >
            <span className="timeline-year">{m.year}</span>
            <span className="timeline-lbl">{m.label}</span>
          </button>
        ))}
      </div>

      <div className="timeline-detail" role="tabpanel">
        <div>
          <strong style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}>
            {item.year}: {item.headline}
          </strong>
          <p style={{ margin: "0.35rem 0 0", fontSize: "0.92rem", color: "var(--text-body)" }}>
            {item.detail}
          </p>
        </div>
        <div className="takeaway-rule" style={{ margin: 0 }}>
          <strong>Why It Matters:</strong> {item.whyItMatters}
        </div>
      </div>
    </section>
  );
};