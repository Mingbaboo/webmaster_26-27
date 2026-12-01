import React from "react";
import type { BadgeId } from "../types/schema";

interface ConceptIllustrationProps {
  id: string;
}

/** Bespoke multi-color editorial SVG diagram for each of the 9 concept cards */
export const ConceptIllustration: React.FC<ConceptIllustrationProps> = ({ id }) => {
  switch (id) {
    case "hierarchy":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#eef2fa" />
          <rect x="16" y="12" width="288" height="92" fill="#dce6f7" stroke="#1d3f7a" strokeWidth="1.5" />
          <text x="24" y="27" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#1d3f7a">
            AI // RULE + SEARCH
          </text>
          <rect x="34" y="34" width="252" height="62" fill="#c7d8f4" stroke="#1d3f7a" strokeWidth="1.5" />
          <text x="42" y="48" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#132c57">
            ML // DATA PATTERNS
          </text>
          <rect x="52" y="55" width="216" height="34" fill="#1d3f7a" />
          <rect x="162" y="61" width="98" height="22" fill="#0e4d52" stroke="#f9faf8" strokeWidth="1.2" />
          <text x="60" y="75" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#eef2fa">
            DEEP LEARNING
          </text>
          <text x="172" y="75" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#f9faf8">
            GEN-AI
          </text>
        </svg>
      );

    case "learning-modes":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#eef2fa" />
          <line x1="22" y1="96" x2="298" y2="96" stroke="#1d3f7a" strokeWidth="1.5" />
          <line x1="22" y1="18" x2="22" y2="96" stroke="#1d3f7a" strokeWidth="1.5" />
          {/* Balanced smooth curve */}
          <path d="M 28 88 Q 130 28, 290 26" fill="none" stroke="#18533f" strokeWidth="2.5" />
          {/* Overfit jagged curve */}
          <path
            d="M 28 88 L 72 52 L 108 78 L 154 24 L 198 62 L 244 20 L 290 42"
            fill="none"
            stroke="#a63d2f"
            strokeWidth="1.75"
            strokeDasharray="4 3"
          />
          {[
            [72, 52],
            [108, 78],
            [154, 24],
            [198, 62],
            [244, 20]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#101d1e" />
          ))}
          <text x="190" y="109" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#18533f">
            — FIT
          </text>
          <text x="236" y="109" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#a63d2f">
            -- OVERFIT
          </text>
        </svg>
      );

    case "llm-mechanics":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#eef2fa" />
          {["To", "ken", "Vec", "Next?"].map((tok, i) => (
            <g key={tok} transform={`translate(${18 + i * 74}, 18)`}>
              <rect
                width="62"
                height="26"
                fill={i === 3 ? "#1d3f7a" : "#ffffff"}
                stroke="#1d3f7a"
                strokeWidth="1.5"
              />
              <text
                x="31"
                y="17"
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
                fontWeight="600"
                fill={i === 3 ? "#ffffff" : "#101d1e"}
              >
                {tok}
              </text>
            </g>
          ))}
          {/* Attention arcs */}
          <path d="M 49 44 Q 160 88, 271 44" fill="none" stroke="#1d3f7a" strokeWidth="2" />
          <path d="M 123 44 Q 197 76, 271 44" fill="none" stroke="#0e4d52" strokeWidth="2.5" />
          <path d="M 197 44 Q 234 65, 271 44" fill="none" stroke="#a63d2f" strokeWidth="1.5" />
          <text x="160" y="102" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#1d3f7a">
            SELF-ATTENTION WEIGHTS → SOFTMAX
          </text>
        </svg>
      );

    case "rtcf-method":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#e8f2ed" />
          {[
            { k: "R", lbl: "ROLE", fill: "#18533f" },
            { k: "T", lbl: "TASK", fill: "#0e4d52" },
            { k: "C", lbl: "CONTEXT", fill: "#2a6b53" },
            { k: "F", lbl: "FORMAT", fill: "#101d1e" }
          ].map((b, i) => (
            <g key={b.k} transform={`translate(${16 + i * 74}, 24)`}>
              <rect width="64" height="68" fill={b.fill} />
              <text
                x="32"
                y="38"
                textAnchor="middle"
                fontFamily="Newsreader, Georgia, serif"
                fontSize="24"
                fontWeight="600"
                fill="#f9faf8"
              >
                {b.k}
              </text>
              <text
                x="32"
                y="56"
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8.5"
                fill="#d5ebe2"
              >
                {b.lbl}
              </text>
            </g>
          ))}
        </svg>
      );

    case "grounding-rag":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#e8f2ed" />
          <rect x="16" y="24" width="76" height="68" fill="#ffffff" stroke="#18533f" strokeWidth="1.5" />
          <line x1="26" y1="42" x2="80" y2="42" stroke="#18533f" strokeWidth="2" />
          <line x1="26" y1="54" x2="72" y2="54" stroke="#8aa89c" strokeWidth="2" />
          <line x1="26" y1="66" x2="78" y2="66" stroke="#8aa89c" strokeWidth="2" />
          <text x="54" y="84" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#18533f">
            SOURCE PDF
          </text>

          <line x1="92" y1="58" x2="122" y2="58" stroke="#18533f" strokeWidth="2" />
          <polygon points="122,53 130,58 122,63" fill="#18533f" />

          <rect x="132" y="32" width="66" height="52" fill="#18533f" />
          <text x="165" y="55" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#ffffff">
            RAG
          </text>
          <text x="165" y="70" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#cde5da">
            RETRIEVE
          </text>

          <line x1="198" y1="58" x2="226" y2="58" stroke="#18533f" strokeWidth="2" />
          <polygon points="226,53 234,58 226,63" fill="#18533f" />

          <rect x="236" y="24" width="68" height="68" fill="#0e4d52" />
          <text x="270" y="54" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#ffffff">
            CITED
          </text>
          <text x="270" y="69" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#9de0d7">
            ANSWER
          </text>
        </svg>
      );

    case "subject-workflows":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#e8f2ed" />
          {[
            { x: 18, t: "STEM", sub: "Error Trace", col: "#18533f" },
            { x: 118, t: "WRITING", sub: "Critique", col: "#0e4d52" },
            { x: 218, t: "CODE", sub: "Edge Cases", col: "#101d1e" }
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x}, 20)`}>
              <rect width="84" height="76" fill="#ffffff" stroke={c.col} strokeWidth="1.5" />
              <rect width="84" height="22" fill={c.col} />
              <text x="42" y="15" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#ffffff">
                {c.t}
              </text>
              <text x="42" y="50" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11" fontWeight="600" fill="#101d1e">
                {c.sub}
              </text>
              <line x1="16" y1="62" x2="68" y2="62" stroke="#c7d3cf" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case "integrity":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#f3ebf0" />
          <rect x="20" y="24" width="84" height="68" fill="#18533f" />
          <text x="62" y="55" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#ffffff">
            GREEN
          </text>
          <text x="62" y="71" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#cde5da">
            PRACTICE
          </text>

          <rect x="118" y="24" width="84" height="68" fill="#8f5b12" />
          <text x="160" y="55" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#ffffff">
            YELLOW
          </text>
          <text x="160" y="71" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#f7e7c8">
            DISCLOSE
          </text>

          <rect x="216" y="24" width="84" height="68" fill="#a63d2f" />
          <text x="258" y="55" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#ffffff">
            RED
          </text>
          <text x="258" y="71" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#f8d8d3">
            BYPASS
          </text>
        </svg>
      );

    case "bias-privacy":
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#f3ebf0" />
          {/* Tilted balance beam representing dataset bias */}
          <line x1="160" y1="22" x2="160" y2="96" stroke="#5e2249" strokeWidth="2.5" />
          <rect x="130" y="92" width="60" height="8" fill="#5e2249" />
          <line x1="68" y1="54" x2="252" y2="34" stroke="#101d1e" strokeWidth="2.5" />
          <rect x="44" y="56" width="52" height="24" fill="#a63d2f" />
          <text x="70" y="71" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#ffffff">
            SKEWED
          </text>
          <rect x="224" y="36" width="52" height="24" fill="#5e2249" />
          <text x="250" y="51" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#ffffff">
            AUDIT
          </text>
        </svg>
      );

    case "energy-copyright":
    default:
      return (
        <svg viewBox="0 0 320 116" width="100%" height="116" aria-hidden="true" className="concept-svg">
          <rect x="0" y="0" width="320" height="116" fill="#f3ebf0" />
          {/* Server rack bars + energy meter */}
          <rect x="30" y="20" width="110" height="76" fill="#22121d" />
          {[32, 48, 64, 80].map((y) => (
            <g key={y}>
              <line x1="42" y1={y} x2="112" y2={y} stroke="#b89ab0" strokeWidth="3" />
              <rect x="120" y={y - 3} width="8" height="6" fill="#e3a857" />
            </g>
          ))}
          <text x="166" y="42" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#5e2249">
            COMPUTE COST
          </text>
          <rect x="166" y="50" width="122" height="12" fill="#e0cfd9" />
          <rect x="166" y="50" width="88" height="12" fill="#5e2249" />
          <text x="166" y="80" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#8f5b12">
            CREATOR CREDIT
          </text>
          <rect x="166" y="86" width="122" height="10" fill="#f5ebd5" stroke="#8f5b12" strokeWidth="1" />
        </svg>
      );
  }
};

/** Illustrated Home Hero Graphic showing Human Synthesis + Model Pipeline */
export const HeroArtwork: React.FC = () => (
  <figure className="hero-artwork" style={{ margin: 0 }}>
    <svg
      viewBox="0 0 460 156"
      width="100%"
      role="img"
      aria-label="Schematic illustrating how student reasoning combines with structured prompts, grounded sources, and ethical verification"
    >
      <rect x="0" y="0" width="460" height="156" fill="#101d1e" />
      {/* Blueprint grid */}
      {[38, 76, 114].map((y) => (
        <line key={y} x1="0" y1={y} x2="460" y2={y} stroke="rgba(94,194,183,0.12)" strokeWidth="1" />
      ))}
      {[92, 184, 276, 368].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="156" stroke="rgba(94,194,183,0.12)" strokeWidth="1" />
      ))}

      {/* Stage 1: Mechanics */}
      <rect x="18" y="28" width="118" height="84" fill="#152b47" stroke="#6ea8fe" strokeWidth="1.5" />
      <text x="28" y="47" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#6ea8fe">
        01 // MECHANICS
      </text>
      <text x="28" y="67" fontFamily="Newsreader, Georgia, serif" fontSize="14" fill="#f2f4f1">
        Tokens &amp; Fit
      </text>
      <rect x="28" y="79" width="96" height="6" fill="#294c82" />
      <rect x="28" y="79" width="68" height="6" fill="#6ea8fe" />
      <rect x="28" y="91" width="96" height="6" fill="#294c82" />
      <rect x="28" y="91" width="42" height="6" fill="#6ea8fe" />

      {/* Connector 1 */}
      <line x1="136" y1="70" x2="164" y2="70" stroke="#5ec2b7" strokeWidth="1.75" />
      <polygon points="164,65 171,70 164,75" fill="#5ec2b7" />

      {/* Stage 2: Workflows */}
      <rect x="172" y="28" width="118" height="84" fill="#12362a" stroke="#63c7a0" strokeWidth="1.5" />
      <text x="182" y="47" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#63c7a0">
        02 // WORKFLOWS
      </text>
      <text x="182" y="67" fontFamily="Newsreader, Georgia, serif" fontSize="14" fill="#f2f4f1">
        RTCF + RAG
      </text>
      <text x="182" y="86" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#c3e5d7">
        [ROLE] [TASK]
      </text>
      <text x="182" y="99" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#c3e5d7">
        [CONTEXT] [CITE]
      </text>

      {/* Connector 2 */}
      <line x1="290" y1="70" x2="318" y2="70" stroke="#e3a857" strokeWidth="1.75" />
      <polygon points="318,65 325,70 318,75" fill="#e3a857" />

      {/* Stage 3: Ethics */}
      <rect x="326" y="28" width="116" height="84" fill="#3a1830" stroke="#e3a857" strokeWidth="1.5" />
      <text x="336" y="47" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#e3a857">
        03 // ETHICS
      </text>
      <text x="336" y="67" fontFamily="Newsreader, Georgia, serif" fontSize="14" fill="#f2f4f1">
        Human Audit
      </text>
      <rect x="336" y="80" width="26" height="16" fill="#18533f" />
      <rect x="368" y="80" width="26" height="16" fill="#9a6412" />
      <rect x="400" y="80" width="26" height="16" fill="#a63d2f" />

      {/* Bottom caption line */}
      <text x="18" y="138" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#adc2c1">
        SCHOLARSTACK SYSTEM MAP &bull; INTERACTIVE CLIENT-SIDE LABS + MASTERY VERIFICATION
      </text>
    </svg>
  </figure>
);

/** Custom Geometric Achievement Medal SVGs for ProfilePage */
export const BadgeMedal: React.FC<{ badgeId: BadgeId; unlocked: boolean }> = ({
  badgeId,
  unlocked
}) => {
  const palette: Record<BadgeId, { primary: string; secondary: string; glyph: string }> = {
    foundations: { primary: "#1d3f7a", secondary: "#6ea8fe", glyph: "01" },
    practitioner: { primary: "#18533f", secondary: "#63c7a0", glyph: "02" },
    guardian: { primary: "#5e2249", secondary: "#e3a857", glyph: "03" },
    "sandbox-scientist": { primary: "#0e4d52", secondary: "#5ec2b7", glyph: "T°" },
    "prompt-engineer": { primary: "#1b513e", secondary: "#84d4b4", glyph: "RT" },
    "citation-pro": { primary: "#7c2d5c", secondary: "#f0b868", glyph: "ML" }
  };

  const c = palette[badgeId];
  const fill = unlocked ? c.primary : "#d9e0dd";
  const stroke = unlocked ? c.secondary : "#97a8a3";
  const textCol = unlocked ? "#ffffff" : "#5e706c";

  return (
    <svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true">
      {/* Geometric octagon medal */}
      <polygon
        points="18,4 40,4 54,18 54,40 40,54 18,54 4,40 4,18"
        fill={fill}
        stroke={unlocked ? "#101d1e" : "#97a8a3"}
        strokeWidth="2"
      />
      <polygon
        points="20,9 38,9 49,20 49,38 38,49 20,49 9,38 9,20"
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <text
        x="29"
        y="34"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="14"
        fontWeight="700"
        fill={textCol}
      >
        {c.glyph}
      </text>
    </svg>
  );
};