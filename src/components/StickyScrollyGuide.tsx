import React, { useEffect, useRef, useState } from "react";

interface ScrollyBeat {
  step: string;
  tag: string;
  headline: string;
  body: string;
  takeaway: string;
}

const BEATS: ScrollyBeat[] = [
  {
    step: "01",
    tag: "Input Layer",
    headline: "Your prompt gets chopped into numeric chunks.",
    body: "Before an AI can answer a single homework question, it breaks your sentence into roughly 4-character sub-word tokens and swaps each chunk for a catalog ID number. To the model, 'photosynthesis' isn't a biology concept yet—it is just three integers.",
    takeaway: "Because tokens aren't letters, LLMs are great at ideas and oddly bad at spelling puzzles."
  },
  {
    step: "02",
    tag: "Embedding Space",
    headline: "Numbers become coordinates on a map of meaning.",
    body: "Each token ID is projected into a high-dimensional geometry where related ideas sit near each other. 'Flute' clusters near 'clarinet' and 'acoustic', while 'derivative' sits near 'slope' and 'tangent'.",
    takeaway: "Meaning inside a neural network is literally distance and direction in vector space."
  },
  {
    step: "03",
    tag: "Self-Attention",
    headline: "Words look across the sentence to disambiguate each other.",
    body: "The word 'bank' means something completely different next to 'river' versus 'deposit'. Dozens of attention heads run in parallel, routing numeric weights between words so every token absorbs context from its neighbors.",
    takeaway: "Specific context in your prompt gives attention heads sharper anchors to latch onto."
  },
  {
    step: "04",
    tag: "Softmax Sampling",
    headline: "The model doesn't 'know'—it rolls weighted dice for the next word.",
    body: "At the finish line, the network assigns a probability percentage to every token in its vocabulary, picks one according to Temperature, appends it, and repeats the entire loop for the next word.",
    takeaway: "That is why fluent answers can still be fabricated—plausibility is not fact-checking."
  }
];

export const StickyScrollyGuide: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const beatRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-beat-idx"));
            if (!Number.isNaN(idx)) {
              setActiveStep(idx);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    beatRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="scrolly-band" aria-labelledby="scrolly-heading">
      <div className="scrolly-inner">
        <div className="scrolly-intro">
          <span className="kicker">Visual Walkthrough &bull; Scroll or Click Steps</span>
          <h2 id="scrolly-heading">What Actually Happens in the 0.4 Seconds Before AI Replies</h2>
        </div>

        <div className="scrolly-grid">
          {/* Left Narrative Column */}
          <div className="scrolly-steps">
            {BEATS.map((beat, idx) => (
              <article
                key={beat.step}
                ref={(el) => {
                  beatRefs.current[idx] = el;
                }}
                data-beat-idx={idx}
                className={`scrolly-beat ${activeStep === idx ? "active" : ""}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="beat-num-row">
                  <span className="beat-num">{beat.step}</span>
                  <span className="kicker">{beat.tag}</span>
                </div>
                <h3>{beat.headline}</h3>
                <p>{beat.body}</p>
                <div className="beat-takeaway">{beat.takeaway}</div>
              </article>
            ))}
          </div>

          {/* Right Sticky Morphing Visual Stage */}
          <div className="scrolly-stage-col">
            <div className="scrolly-stage" role="region" aria-live="polite" aria-label={`Visual stage for step ${activeStep + 1}`}>
              <div className="stage-header-bar">
                <span className="stage-step-pill">STEP {BEATS[activeStep].step} / 04</span>
                <span className="stage-tag-text">{BEATS[activeStep].tag}</span>
              </div>

              {activeStep === 0 && (
                <div className="stage-visual">
                  <div className="stage-prompt-echo">&ldquo;Explain photosynthesis simply&rdquo;</div>
                  <div className="stage-arrow-down" aria-hidden="true">↓</div>
                  <div className="stage-token-boxes">
                    {[
                      { t: "Explain", id: "18491" },
                      { t: "photo", id: "4210" },
                      { t: "synth", id: "29018" },
                      { t: "esis", id: "6634" },
                      { t: "simply", id: "9102" }
                    ].map((x) => (
                      <div key={x.id} className="stage-tok-card">
                        <strong>{x.t}</strong>
                        <span>ID {x.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeStep === 1 && (
                <div className="stage-visual">
                  <svg viewBox="0 0 360 220" width="100%" role="img" aria-label="2D semantic embedding map clustering biology terms near each other">
                    <rect width="360" height="220" fill="#092426" rx="6" />
                    <line x1="25" y1="195" x2="340" y2="195" stroke="rgba(255,255,255,0.2)" />
                    <line x1="25" y1="18" x2="25" y2="195" stroke="rgba(255,255,255,0.2)" />
                    {/* Biology cluster */}
                    <circle cx="245" cy="78" r="56" fill="rgba(20,184,166,0.14)" stroke="#2dd4bf" strokeDasharray="4 4" />
                    <circle cx="232" cy="68" r="6" fill="#2dd4bf" />
                    <text x="242" y="72" fill="#f7f5ef" fontSize="11" fontFamily="JetBrains Mono, monospace">chloroplast</text>
                    <circle cx="260" cy="96" r="6" fill="#2dd4bf" />
                    <text x="206" y="112" fill="#f7f5ef" fontSize="11" fontFamily="JetBrains Mono, monospace">photosynthesis</text>
                    <circle cx="222" cy="92" r="5" fill="#99f6e4" />
                    <text x="168" y="95" fill="#99f6e4" fontSize="10" fontFamily="JetBrains Mono, monospace">glucose</text>

                    {/* Math cluster */}
                    <circle cx="95" cy="145" r="44" fill="rgba(217,130,24,0.14)" stroke="#f59e0b" strokeDasharray="4 4" />
                    <circle cx="88" cy="138" r="6" fill="#f59e0b" />
                    <text x="98" y="142" fill="#fde68a" fontSize="11" fontFamily="JetBrains Mono, monospace">integral</text>
                    <circle cx="105" cy="162" r="5" fill="#fbbf24" />
                    <text x="58" y="166" fill="#fde68a" fontSize="10" fontFamily="JetBrains Mono, monospace">slope</text>
                  </svg>
                </div>
              )}

              {activeStep === 2 && (
                <div className="stage-visual">
                  <svg viewBox="0 0 360 220" width="100%" role="img" aria-label="Self-attention arcs linking bank to river instead of deposit">
                    <rect width="360" height="220" fill="#092426" rx="6" />
                    <path d="M 192 152 Q 130 42, 74 152" fill="none" stroke="#2dd4bf" strokeWidth="6" />
                    <path d="M 192 152 Q 245 78, 294 152" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
                    <path d="M 192 152 Q 165 110, 134 152" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    {[
                      { x: 40, w: 68, lbl: "river", hi: true },
                      { x: 114, w: 42, lbl: "had", hi: false },
                      { x: 162, w: 60, lbl: "bank", hi: true },
                      { x: 228, w: 34, lbl: "of", hi: false },
                      { x: 268, w: 64, lbl: "mud", hi: true }
                    ].map((b) => (
                      <g key={b.lbl}>
                        <rect
                          x={b.x}
                          y="152"
                          width={b.w}
                          height="34"
                          rx="5"
                          fill={b.lbl === "bank" ? "#0b5d5e" : b.hi ? "#134245" : "#112b2d"}
                          stroke={b.hi ? "#2dd4bf" : "rgba(255,255,255,0.2)"}
                          strokeWidth="1.5"
                        />
                        <text
                          x={b.x + b.w / 2}
                          y="173"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="12"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          {b.lbl}
                        </text>
                      </g>
                    ))}
                    <text x="180" y="34" textAnchor="middle" fill="#99f6e4" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      &ldquo;bank&rdquo; pulls 64% weight from &ldquo;river&rdquo; + &ldquo;mud&rdquo;
                    </text>
                  </svg>
                </div>
              )}

              {activeStep === 3 && (
                <div className="stage-visual">
                  <div className="stage-prompt-echo" style={{ fontSize: "0.95rem" }}>
                    &ldquo;Plants convert sunlight into chemical energy stored in ___&rdquo;
                  </div>
                  <div style={{ display: "grid", gap: "0.65rem", marginTop: "1rem" }}>
                    {[
                      { w: "glucose", pct: 74, col: "#2dd4bf" },
                      { w: "sugars", pct: 16, col: "#38bdf8" },
                      { w: "ATP", pct: 7, col: "#f59e0b" },
                      { w: "starlight", pct: 3, col: "#f87171" }
                    ].map((opt) => (
                      <div key={opt.w} style={{ display: "grid", gridTemplateColumns: "82px 1fr 42px", alignItems: "center", gap: "0.6rem" }}>
                        <code style={{ color: "#ffffff", fontSize: "0.86rem" }}>{opt.w}</code>
                        <div style={{ height: "12px", background: "rgba(255,255,255,0.12)", borderRadius: "4px", overflow: "hidden" }}>
                          <div style={{ width: `${opt.pct}%`, height: "100%", background: opt.col }} />
                        </div>
                        <span style={{ color: "#cbd5e1", fontSize: "0.8rem", fontFamily: "var(--font-mono)", textAlign: "right" }}>
                          {opt.pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="stage-dots" role="tablist" aria-label="Jump to walkthrough step">
                {BEATS.map((b, i) => (
                  <button
                    key={b.step}
                    type="button"
                    role="tab"
                    aria-selected={i === activeStep}
                    className={`stage-dot-btn ${i === activeStep ? "active" : ""}`}
                    onClick={() => setActiveStep(i)}
                  >
                    {b.step}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};