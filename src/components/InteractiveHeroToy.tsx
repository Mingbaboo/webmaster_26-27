import React, { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { useProgress } from "../context/ProgressContext";

interface TokenPiece {
  text: string;
  id: number;
  colorIndex: number;
}

const PRESETS = [
  {
    label: "The Strawberry Trap",
    text: "How many r's are in strawberry?",
    insight:
      'Notice "strawberry" splits into chunks like "straw" + "berry"—not individual letters. That is why LLMs can write essays yet stumble when counting letters inside a single word.'
  },
  {
    label: "Calculus Notation",
    text: "Integrate f(x) = x^2 * sin(3x) dx",
    insight:
      "Math symbols, exponents, and parentheses shatter into tiny separate tokens. A single misplaced digit changes the entire sequence of token IDs."
  },
  {
    label: "C++ Loop Bug",
    text: "for(int i=0; i<=n; i++) sum += a[i];",
    insight:
      "Code packs huge logic into punctuation. Models see common patterns like 'for(int i=0;' as familiar sub-word chunks rather than executing a compiler."
  },
  {
    label: "Weird Compound Words",
    text: "unbelievable photosynthesis microarchitecture",
    insight:
      "Long words get sliced into frequent roots and prefixes ('un', 'believ', 'able'). Rare words cost more tokens and give the model less training intuition."
  }
];

/** Deterministic client-side BPE-style subword visualizer */
function tokenizeLikeBpe(input: string): TokenPiece[] {
  if (!input) return [];

  const commonPieces =
    /(straw|berry|photo|synth|esis|micro|archi|tect|ure|un|believ|able|ing|tion|ment|int|for|sum|Integrate|sin|cos|how|How|many|are|the|The|and|that|with|[A-Za-z]{1,5}|[0-9]+|\s+|[^\sA-Za-z0-9])/g;

  const rawMatches = input.match(commonPieces) ?? [];
  return rawMatches.map((piece, idx) => {
    let hash = 2166136261;
    for (let i = 0; i < piece.length; i++) {
      hash ^= piece.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const tokenId = (Math.abs(hash) % 48900) + 1000;
    return {
      text: piece,
      id: tokenId,
      colorIndex: idx % 5
    };
  });
}

export const InteractiveHeroToy: React.FC = () => {
  const { completeLab } = useProgress();
  const [text, setText] = useState<string>(PRESETS[0].text);
  const [activePresetIdx, setActivePresetIdx] = useState<number | null>(0);
  const [showIds, setShowIds] = useState<boolean>(false);

  const tokens = useMemo(() => tokenizeLikeBpe(text), [text]);
  const charsPerToken = tokens.length > 0 ? (text.length / tokens.length).toFixed(1) : "0.0";

  const handlePreset = (idx: number) => {
    setActivePresetIdx(idx);
    setText(PRESETS[idx].text);
    completeLab("hero-tokenizer", "sandbox-scientist", 20);
  };

  return (
    <div className="hero-toy-shell" aria-label="Live AI Sub-Word Tokenizer">
      <div className="hero-toy-top">
        <div className="hero-toy-title">
          <span className="live-dot" aria-hidden="true" />
          <span>Try It Live &mdash; See How an LLM Slices Your Text</span>
        </div>
        <button
          type="button"
          className="toy-id-toggle"
          aria-pressed={showIds}
          onClick={() => setShowIds((v) => !v)}
        >
          {showIds ? "Hide Token IDs" : "Show Token IDs"}
        </button>
      </div>

      <div className="toy-presets" role="group" aria-label="Example prompts">
        {PRESETS.map((p, idx) => (
          <button
            key={p.label}
            type="button"
            className={`toy-preset-btn ${activePresetIdx === idx ? "active" : ""}`}
            onClick={() => handlePreset(idx)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <label htmlFor="hero-token-input" className="skip-link">
        Type any sentence to watch live tokenization
      </label>
      <input
        id="hero-token-input"
        type="text"
        className="toy-input"
        value={text}
        maxLength={120}
        placeholder="Type anything—a formula, lyric, or question..."
        onChange={(e) => {
          setText(e.target.value);
          setActivePresetIdx(null);
        }}
      />

      <div className="toy-token-canvas" aria-live="polite">
        {tokens.length === 0 ? (
          <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Start typing above to slice text into sub-word tokens...
          </span>
        ) : (
          tokens.map((tok, i) => (
            <span key={`${tok.id}-${i}`} className={`bpe-chip bpe-c${tok.colorIndex}`}>
              <span className="bpe-text">
                {tok.text === " " ? "·" : tok.text.replace(/ /g, "·")}
              </span>
              {showIds && <span className="bpe-id">#{tok.id}</span>}
            </span>
          ))
        )}
      </div>

      <div className="toy-stats-bar">
        <span>
          <strong>{tokens.length}</strong> tokens
        </span>
        <span>
          <strong>{text.length}</strong> characters
        </span>
        <span>
          <strong>{charsPerToken}</strong> chars/token
        </span>
      </div>

      <div className="toy-insight">
        <Sparkles size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: "3px" }} />
        <span>
          {activePresetIdx !== null
            ? PRESETS[activePresetIdx].insight
            : "AI never sees raw letters first—it converts every colored chunk into a numeric ID vector before doing any math."}
        </span>
      </div>
    </div>
  );
};