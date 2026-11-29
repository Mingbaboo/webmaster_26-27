import React from "react";
import { Award, BarChart3, Lock, RotateCcw, Unlock, Zap } from "lucide-react";
import { BADGE_CATALOG, TOOL_DIRECTORY } from "../data/curriculum";
import { useProgress } from "../context/ProgressContext";

const ProgressRing: React.FC<{ value: number; max: number; label: string }> = ({
  value,
  max,
  label
}) => {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(1, max > 0 ? value / max : 0);
  const offset = circumference * (1 - ratio);

  return (
    <div style={{ textAlign: "center" }}>
      <svg width="112" height="112" viewBox="0 0 112 112" role="img" aria-label={`${label}: ${value} of ${max}`}>
        <circle cx="56" cy="56" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 56 56)"
        />
        <text
          x="56"
          y="54"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#0f172a"
        >
          {value}/{max}
        </text>
        <text x="56" y="72" textAnchor="middle" fontSize="11" fill="#475569">
          {Math.round(ratio * 100)}%
        </text>
      </svg>
      <div style={{ fontWeight: 700, fontSize: "0.9rem", marginTop: "0.35rem" }}>{label}</div>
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
        <span className="eyebrow">Student Dashboard &bull; Local Persistence</span>
        <h1>My Progress, XP &amp; Achievements</h1>
        <p className="page-lead">
          All completion metrics, unlocked badges, and bookmarked study tools stay privately in your browser&apos;s local storage.
        </p>
      </header>

      <section className="lab-panel" style={{ marginTop: 0 }} aria-label="Progress Overview">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "1.5rem",
            alignItems: "center"
          }}
        >
          <ProgressRing value={state.completedModules.length} max={3} label="Modules Mastered" />
          <ProgressRing value={state.badges.length} max={badges.length} label="Badges Earned" />
          <ProgressRing value={state.completedLabs.length} max={3} label="Labs Explored" />

          <div>
            <span className="card-tag">Current Rank</span>
            <h2 style={{ margin: "0 0 0.4rem", fontSize: "1.8rem" }}>Level {level}</h2>
            <p style={{ margin: "0 0 0.6rem", color: "var(--text-secondary)" }}>
              <strong>{state.xp} Total XP</strong> ({100 - levelProgressPct} XP to Level {level + 1})
            </p>
            <div className="progress-track" style={{ maxWidth: "100%" }}>
              <div className="progress-fill" style={{ width: `${levelProgressPct}%` }} />
            </div>
            <div className="action-row" style={{ marginTop: "1rem" }}>
              <button type="button" className="btn btn-teal btn-sm" onClick={loadJudgeDemo}>
                <Zap size={14} aria-hidden="true" /> Load Demo Progress
              </button>
              <button type="button" className="btn btn-danger-outline btn-sm" onClick={resetProgress}>
                <RotateCcw size={14} aria-hidden="true" /> Reset All Data
              </button>
            </div>
          </div>
        </div>
      </section>

      <h2 className="section-title">
        <Award size={22} aria-hidden="true" /> Achievement Badges
      </h2>
      <section className="grid-3" aria-label="Achievement Badges">
        {badges.map((badge) => {
          const unlocked = state.badges.includes(badge.id);
          return (
            <article
              key={badge.id}
              className="card"
              style={{ opacity: unlocked ? 1 : 0.72 }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                  <span className={`pill ${unlocked ? "pill-green" : ""}`}>
                    {unlocked ? <Unlock size={13} aria-hidden="true" /> : <Lock size={13} aria-hidden="true" />}
                    {unlocked ? "Unlocked" : "Locked"}
                  </span>
                  <span className="card-tag" style={{ margin: 0 }}>
                    +{badge.xpBonus} XP
                  </span>
                </div>
                <h3>{badge.title}</h3>
                <p>{badge.description}</p>
              </div>
              <div className="source-meta">{badge.category}</div>
            </article>
          );
        })}
      </section>

      <h2 className="section-title">
        <BarChart3 size={22} aria-hidden="true" /> Saved Study Tools ({savedTools.length})
      </h2>
      {savedTools.length === 0 ? (
        <div className="card">
          <p style={{ margin: 0 }}>
            No tools bookmarked yet. Visit <a href="./tools.html">Module 2: Practical Tools</a> to save resources to your personal stack.
          </p>
        </div>
      ) : (
        <div className="grid-3">
          {savedTools.map((tool) => (
            <article key={tool.id} className="card">
              <div>
                <span className="pill pill-blue" style={{ marginBottom: "0.5rem" }}>
                  {tool.category}
                </span>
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