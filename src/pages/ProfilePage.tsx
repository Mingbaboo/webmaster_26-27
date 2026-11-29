import React from "react";
import { RotateCcw } from "lucide-react";
import { BADGE_CATALOG, TOOL_DIRECTORY } from "../data/curriculum";
import { useProgress } from "../context/ProgressContext";

const ProgressRing: React.FC<{ value: number; max: number; label: string }> = ({
  value,
  max,
  label
}) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(1, max > 0 ? value / max : 0);
  const offset = circumference * (1 - ratio);

  return (
    <div style={{ textAlign: "center" }}>
      <svg width="108" height="108" viewBox="0 0 108 108" role="img" aria-label={`${label}: ${value} of ${max}`}>
        <circle cx="54" cy="54" r={radius} fill="none" stroke="#D4CEC0" strokeWidth="7" />
        <circle
          cx="54"
          cy="54"
          r={radius}
          fill="none"
          stroke="#1B4332"
          strokeWidth="7"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 54 54)"
        />
        <text
          x="54"
          y="53"
          textAnchor="middle"
          fontFamily="Newsreader, Georgia, serif"
          fontSize="20"
          fontWeight="600"
          fill="#161614"
        >
          {value}/{max}
        </text>
        <text
          x="54"
          y="70"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fill="#5A574F"
        >
          {Math.round(ratio * 100)}%
        </text>
      </svg>
      <div className="mono-label" style={{ marginTop: "0.35rem" }}>
        {label}
      </div>
    </div>
  );
};

export const ProfilePage: React.FC = () => {
  const { state, level, levelProgressPct, loadJudgeDemo, resetProgress } = useProgress();
  const badges = Object.values(BADGE_CATALOG);
  const savedTools = TOOL_DIRECTORY.filter((t) => state.savedToolIds.includes(t.id));

  return (
    <>
      <header className="page-header">
        <span className="mono-label mono-label-accent">Student Transcript // Local Browser Record</span>
        <h1>Progress Dossier &amp; Earned Credentials</h1>
        <p className="page-lead">
          Track module mastery, interactive lab milestones, and bookmarked study tools stored strictly inside local browser storage.
        </p>
      </header>

      <section className="lab-panel" style={{ marginTop: 0 }} aria-label="Progress Summary">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "1.5rem",
            alignItems: "center"
          }}
        >
          <ProgressRing value={state.completedModules.length} max={3} label="Modules" />
          <ProgressRing value={state.badges.length} max={badges.length} label="Credentials" />
          <ProgressRing value={state.completedLabs.length} max={3} label="Labs Completed" />

          <div>
            <span className="mono-label">Current Standing</span>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2.1rem", margin: "0.2rem 0 0.35rem" }}>
              Level {level}
            </h2>
            <p style={{ margin: "0 0 0.65rem", fontSize: "0.92rem", color: "var(--text-body)" }}>
              <strong>{state.xp} XP</strong> &mdash; {100 - levelProgressPct} XP until Level {level + 1}
            </p>
            <div className="progress-track" style={{ width: "100%", height: "7px" }}>
              <div className="progress-fill" style={{ width: `${levelProgressPct}%` }} />
            </div>
            <div className="action-row" style={{ marginTop: "1rem" }}>
              <button type="button" className="btn btn-forest btn-sm" onClick={loadJudgeDemo}>
                Load Sample Record
              </button>
              <button type="button" className="btn btn-danger-outline btn-sm" onClick={resetProgress}>
                <RotateCcw size={13} aria-hidden="true" /> Reset
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="section-bar">
        <h2>Credentials &amp; Badges</h2>
        <span className="mono-label">
          {state.badges.length} of {badges.length} Unlocked
        </span>
      </div>

      <section className="grid-3" aria-label="Badges">
        {badges.map((badge) => {
          const unlocked = state.badges.includes(badge.id);
          return (
            <article key={badge.id} className="flat-card" style={{ opacity: unlocked ? 1 : 0.65 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className={`tag ${unlocked ? "tag-green" : ""}`}>
                    {unlocked ? "Earned" : "Locked"}
                  </span>
                  <span className="mono-label">+{badge.xpBonus} XP</span>
                </div>
                <h3>{badge.title}</h3>
                <p>{badge.description}</p>
              </div>
              <div className="source-footnote">{badge.category}</div>
            </article>
          );
        })}
      </section>

      <div className="section-bar">
        <h2>Saved Study Stack</h2>
        <span className="mono-label">{savedTools.length} Bookmarked</span>
      </div>

      {savedTools.length === 0 ? (
        <div className="flat-card">
          <p style={{ margin: 0 }}>
            No tools saved yet. Bookmark resources inside <a href="./tools.html">Module 02: Tools &amp; Prompts</a> to assemble your study stack.
          </p>
        </div>
      ) : (
        <div className="grid-3">
          {savedTools.map((tool) => (
            <article key={tool.id} className="flat-card">
              <div>
                <span className="tag">{tool.category}</span>
                <h3>{tool.name}</h3>
                <p style={{ marginBottom: 0 }}>{tool.bestFor}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
};