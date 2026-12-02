import React, { useMemo, useRef, useState } from "react";
import { Compass, RotateCcw } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";
import { useToast } from "../../context/ToastContext";

interface WordVector {
  word: string;
  cluster: "STEM & Math" | "Music & Arts" | "Royalty & People";
  color: string;
  x: number;
  y: number;
}

const WORD_VECTORS: WordVector[] = [
  { word: "calculus", cluster: "STEM & Math", color: "#184e9e", x: -0.76, y: 0.68 },
  { word: "derivative", cluster: "STEM & Math", color: "#184e9e", x: -0.62, y: 0.78 },
  { word: "algorithm", cluster: "STEM & Math", color: "#184e9e", x: -0.82, y: 0.34 },
  { word: "matrix", cluster: "STEM & Math", color: "#184e9e", x: -0.54, y: 0.44 },

  { word: "flute", cluster: "Music & Arts", color: "#116b52", x: -0.68, y: -0.58 },
  { word: "melody", cluster: "Music & Arts", color: "#116b52", x: -0.46, y: -0.72 },
  { word: "symphony", cluster: "Music & Arts", color: "#116b52", x: -0.78, y: -0.36 },
  { word: "rhythm", cluster: "Music & Arts", color: "#116b52", x: -0.36, y: -0.52 },

  { word: "man", cluster: "Royalty & People", color: "#8c234d", x: 0.28, y: -0.34 },
  { word: "woman", cluster: "Royalty & People", color: "#8c234d", x: 0.74, y: -0.34 },
  { word: "king", cluster: "Royalty & People", color: "#8c234d", x: 0.28, y: 0.52 },
  { word: "queen", cluster: "Royalty & People", color: "#8c234d", x: 0.74, y: 0.52 }
];

function cosineSimilarity(ax: number, ay: number, bx: number, by: number): number {
  const magA = Math.hypot(ax, ay);
  const magB = Math.hypot(bx, by);
  if (magA < 1e-6 || magB < 1e-6) return 0;
  return (ax * bx + ay * by) / (magA * magB);
}

export const EmbeddingCompassLab: React.FC = () => {
  const { completeLab } = useProgress();
  const { pushToast } = useToast();

  const svgRef = useRef<SVGSVGElement | null>(null);
  const [query, setQuery] = useState<{ x: number; y: number }>({ x: -0.58, y: 0.62 });
  const [dragging, setDragging] = useState<boolean>(false);
  const [showAnalogy, setShowAnalogy] = useState<boolean>(false);
  const [interacted, setInteracted] = useState<boolean>(false);

  const SIZE = 380;
  const PAD = 34;
  const toSvgX = (x: number) => PAD + ((x + 1) / 2) * (SIZE - PAD * 2);
  const toSvgY = (y: number) => PAD + ((1 - y) / 2) * (SIZE - PAD * 2);

  const recordEngagement = () => {
    if (interacted) return;
    setInteracted(true);
    const first = completeLab("embedding-compass", "sandbox-scientist", 35);
    if (first) {
      pushToast("Vector Space Explorer (+35 XP)", "Measured live cosine similarity in 2D embedding space.", "xp");
    }
  };

  const updateFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * SIZE;
    const py = ((clientY - rect.top) / rect.height) * SIZE;
    const normX = ((px - PAD) / (SIZE - PAD * 2)) * 2 - 1;
    const normY = 1 - ((py - PAD) / (SIZE - PAD * 2)) * 2;
    setQuery({
      x: Math.max(-0.96, Math.min(0.96, +normX.toFixed(2))),
      y: Math.max(-0.96, Math.min(0.96, +normY.toFixed(2)))
    });
    recordEngagement();
  };

  const ranked = useMemo(() => {
    return WORD_VECTORS.map((w) => ({
      ...w,
      sim: cosineSimilarity(query.x, query.y, w.x, w.y)
    })).sort((a, b) => b.sim - a.sim);
  }, [query]);

  const handleToggleAnalogy = () => {
    const next = !showAnalogy;
    setShowAnalogy(next);
    if (next) {
      setQuery({ x: 0.74, y: 0.52 });
      recordEngagement();
    }
  };

  return (
    <section className="editorial-section-block" aria-labelledby="compass-title">
      <div className="editorial-section-head">
        <div>
          <span className="kicker">
            <Compass size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
            Interactive Vector Space &bull; Live Cosine Similarity
          </span>
          <h2 id="compass-title">2D Embedding Compass: How AI Measures &ldquo;Meaning&rdquo;</h2>
          <p className="subline">
            Drag the gold <strong>Query Pin (q)</strong> anywhere on the map—or click any word—to see how models rank semantic closeness using the angle between vectors rather than dictionary definitions.
          </p>
        </div>

        <div className="action-row">
          <button
            type="button"
            className={`btn btn-sm ${showAnalogy ? "btn-primary" : "btn-secondary"}`}
            aria-pressed={showAnalogy}
            onClick={handleToggleAnalogy}
          >
            {showAnalogy ? "Hide King − Man + Woman" : "Show King − Man + Woman"}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setShowAnalogy(false);
              setQuery({ x: -0.58, y: 0.62 });
            }}
          >
            <RotateCcw size={14} aria-hidden="true" /> Reset
          </button>
        </div>
      </div>

      <div className="compass-grid">
        <div className="compass-canvas-box">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            width="100%"
            className={`compass-svg ${dragging ? "is-dragging" : ""}`}
            role="img"
            aria-label={`2D word embedding plot. Query vector at (${query.x}, ${query.y}), nearest word is ${ranked[0].word}.`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
              updateFromPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!dragging) return;
              updateFromPointer(e.clientX, e.clientY);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            <rect width={SIZE} height={SIZE} fill="#fdfcf9" />

            {[-0.5, 0, 0.5].map((v) => (
              <g key={v}>
                <line
                  x1={toSvgX(v)}
                  y1={PAD}
                  x2={toSvgX(v)}
                  y2={SIZE - PAD}
                  stroke={v === 0 ? "#8aa29d" : "#e2e6de"}
                  strokeWidth={v === 0 ? 1.5 : 1}
                />
                <line
                  x1={PAD}
                  y1={toSvgY(v)}
                  x2={SIZE - PAD}
                  y2={toSvgY(v)}
                  stroke={v === 0 ? "#8aa29d" : "#e2e6de"}
                  strokeWidth={v === 0 ? 1.5 : 1}
                />
              </g>
            ))}

            <line
              x1={toSvgX(0)}
              y1={toSvgY(0)}
              x2={toSvgX(query.x)}
              y2={toSvgY(query.y)}
              stroke="#d98218"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />

            {showAnalogy && (
              <g>
                <line
                  x1={toSvgX(0.28)}
                  y1={toSvgY(-0.34)}
                  x2={toSvgX(0.74)}
                  y2={toSvgY(-0.34)}
                  stroke="#8c234d"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <line
                  x1={toSvgX(0.28)}
                  y1={toSvgY(0.52)}
                  x2={toSvgX(0.74)}
                  y2={toSvgY(0.52)}
                  stroke="#0b5d5e"
                  strokeWidth="3"
                />
                <text
                  x={toSvgX(0.51)}
                  y={toSvgY(0.52) - 10}
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#0b5d5e"
                >
                  + (woman − man)
                </text>
              </g>
            )}

            {WORD_VECTORS.map((w) => {
              const cx = toSvgX(w.x);
              const cy = toSvgY(w.y);
              const isClosest = ranked[0].word === w.word;
              return (
                <g
                  key={w.word}
                  style={{ cursor: "pointer" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setQuery({ x: w.x, y: w.y });
                    recordEngagement();
                  }}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isClosest ? 8 : 5.5}
                    fill={w.color}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y={cy - 11}
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="11"
                    fontWeight={isClosest ? "700" : "600"}
                    fill="#112527"
                  >
                    {w.word}
                  </text>
                </g>
              );
            })}

            <g>
              <circle
                cx={toSvgX(query.x)}
                cy={toSvgY(query.y)}
                r="13"
                fill="rgba(217,130,24,0.22)"
              />
              <circle
                cx={toSvgX(query.x)}
                cy={toSvgY(query.y)}
                r="7.5"
                fill="#d98218"
                stroke="#112527"
                strokeWidth="2"
              />
              <text
                x={toSvgX(query.x)}
                y={toSvgY(query.y) + 22}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                fontWeight="700"
                fill="#8a4b00"
              >
                q ({query.x.toFixed(2)}, {query.y.toFixed(2)})
              </text>
            </g>
          </svg>
          <div className="compass-legend">
            <span>
              <i style={{ background: "#184e9e" }} /> STEM &amp; Math
            </span>
            <span>
              <i style={{ background: "#116b52" }} /> Music &amp; Arts
            </span>
            <span>
              <i style={{ background: "#8c234d" }} /> Royalty &amp; People
            </span>
          </div>
        </div>

        <div className="compass-readout">
          <div className="compass-readout-top">
            <span className="kicker">Nearest Semantic Neighbors</span>
            <code className="compass-formula">cos(θ) = (q · v) / (‖q‖ ‖v‖)</code>
          </div>

          <div className="similarity-list">
            {ranked.slice(0, 6).map((item, idx) => {
              const normalizedPct = Math.round(((item.sim + 1) / 2) * 100);
              return (
                <div key={item.word} className={`sim-row ${idx === 0 ? "top-match" : ""}`}>
                  <div className="sim-word-cell">
                    <strong>{item.word}</strong>
                    <span>{item.cluster}</span>
                  </div>
                  <div className="bar-bg" style={{ height: "11px" }}>
                    <div
                      className="bar-fg"
                      style={{
                        width: `${Math.max(4, normalizedPct)}%`,
                        background: item.color
                      }}
                    />
                  </div>
                  <code className="sim-val">{item.sim >= 0 ? `+${item.sim.toFixed(2)}` : item.sim.toFixed(2)}</code>
                </div>
              );
            })}
          </div>

          <div className="takeaway-rule" style={{ marginTop: "1rem", marginBottom: 0 }}>
            {showAnalogy ? (
              <>
                <strong>Vector Analogy Verified:</strong> Starting at <code>king</code>, subtracting the{" "}
                <code>man</code> direction, and adding <code>woman</code> lands directly on{" "}
                <strong>queen (+1.00)</strong>—because gender and status act as geometric axes.
              </>
            ) : (
              <>
                <strong>Closest Match:</strong> Your query ray points almost straight toward{" "}
                <strong>{ranked[0].word}</strong> (<code>{ranked[0].sim.toFixed(2)}</code>). Vectors pointing in opposite directions score near <code>-1.00</code>.
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};