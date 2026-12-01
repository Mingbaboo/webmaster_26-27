import React, { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { PROMPT_COMPARISONS } from "../../data/mediaAndLabs";

export const PromptDiffTheater: React.FC = () => {
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [typedChars, setTypedChars] = useState<number>(9999);
  const [playing, setPlaying] = useState<boolean>(false);

  const item = PROMPT_COMPARISONS[caseIdx];
  const maxLen = Math.max(item.weakOutput.length, item.strongOutput.length);

  useEffect(() => {
    if (!playing) return;
    if (typedChars >= maxLen) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setTypedChars((c) => c + 5);
    }, 24);
    return () => window.clearTimeout(timer);
  }, [playing, typedChars, maxLen]);

  const handleSwitch = (idx: number) => {
    setCaseIdx(idx);
    setTypedChars(0);
    setPlaying(true);
  };

  const handleReplay = () => {
    setTypedChars(0);
    setPlaying(true);
  };

  return (
    <section className="editorial-section-block" aria-labelledby="diff-theater-title">
      <div className="editorial-section-head">
        <div>
          <span className="kicker">Live Side-by-Side Comparison</span>
          <h2 id="diff-theater-title">Lazy Prompt vs. Socratic Study Prompt</h2>
          <p className="subline">
            Pick a real high school class to watch how changing four lines in your prompt flips an answer-giving shortcut into genuine exam prep.
          </p>
        </div>

        <div className="action-row">
          <div className="tab-row">
            {PROMPT_COMPARISONS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                className="tab-btn"
                aria-pressed={idx === caseIdx}
                onClick={() => handleSwitch(idx)}
              >
                {c.course}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleReplay}>
            <Play size={14} aria-hidden="true" /> Replay Typing
          </button>
        </div>
      </div>

      <div className="grid-2">
        <article className="diff-pane diff-weak">
          <span className="tag tag-red">Shortcut Prompt</span>
          <p className="diff-prompt">&ldquo;{item.weakPrompt}&rdquo;</p>
          <div className="diff-output">
            {item.weakOutput.slice(0, typedChars)}
            {playing && typedChars < item.weakOutput.length ? "▌" : ""}
          </div>
          <p className="diff-verdict">
            <strong>Why it backfires:</strong> {item.weakFlaw}
          </p>
        </article>

        <article className="diff-pane diff-strong">
          <span className="tag tag-green">Engineered RTCF Prompt</span>
          <p className="diff-prompt">&ldquo;{item.strongPrompt}&rdquo;</p>
          <div className="diff-output" style={{ whiteSpace: "pre-wrap" }}>
            {item.strongOutput.slice(0, typedChars)}
            {playing && typedChars < item.strongOutput.length ? "▌" : ""}
          </div>
          <ul className="diff-notes">
            {item.annotations.map((a) => (
              <li key={a.label}>
                <strong>{a.label}:</strong> {a.detail}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};