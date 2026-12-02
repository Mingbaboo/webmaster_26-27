import React from "react";
import { Flame, Printer, RotateCcw } from "lucide-react";
import { BADGE_CATALOG, TOOL_DIRECTORY } from "../data/curriculum";
import { BadgeMedal } from "../components/ConceptIllustration";
import { AnimatedNumber, Reveal } from "../components/Reveal";
import { toLocalIsoDate, useProgress } from "../context/ProgressContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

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
      <svg
        width="112"
        height="112"
        viewBox="0 0 112 112"
        role="img"
        aria-label={`${label}: ${value} of ${max}`}
      >
        <circle cx="56" cy="56" r={radius} fill="none" stroke="#D7E6E4" strokeWidth="8" />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="#0b5d5e"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 56 56)"
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
        <text
          x="56"
          y="55"
          textAnchor="middle"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="21"
          fontWeight="600"
          fill="#0C2325"
        >
          {value}/{max}
        </text>
        <text
          x="56"
          y="73"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="#4B6769"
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
  const {
    state,
    level,
    levelProgressPct,
    completedCoreLabsCount,
    totalCoreLabsCount,
    loadJudgeDemo,
    resetProgress
  } = useProgress();
  const { user } = useAuth();
  const { pushToast } = useToast();

  const badges = Object.values(BADGE_CATALOG);
  const savedTools = TOOL_DIRECTORY.filter((t) => state.savedToolIds.includes(t.id));
  const learnerName = user?.name ?? "ScholarStack Student";
  const todayStr = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const iso = toLocalIsoDate(d);
    const label =
      i === 6 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 1);
    return { iso, label, active: state.activeDates.includes(iso) };
  });
  const activeDaysCount = last7Days.filter((d) => d.active).length;

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <header className="page-header no-print">
        <span className="mono-label mono-label-accent">
          Student Record &bull; {user ? `${user.name} (${user.role})` : "Guest Browser Session"}
        </span>
        <h1>Progress Dossier &amp; Earned Medals</h1>
        <p className="page-lead">
          Track module mastery, interactive lab milestones, saved study tools, and export a printable AI Literacy Certificate.
        </p>
      </header>

      <Reveal>
        <section className="lab-panel no-print" style={{ marginTop: 0 }} aria-label="Progress Summary">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1.5rem",
              alignItems: "center"
            }}
          >
            <ProgressRing value={state.completedModules.length} max={3} label="Modules" />
            <ProgressRing value={state.badges.length} max={badges.length} label="Medals" />
            <ProgressRing
              value={completedCoreLabsCount}
              max={totalCoreLabsCount}
              label="Labs Explored"
            />

            <div>
              <span className="mono-label">Current Standing</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2.15rem", margin: "0.2rem 0 0.35rem" }}>
                Level <AnimatedNumber value={level} />
              </h2>
              <p style={{ margin: "0 0 0.7rem", fontSize: "0.95rem", color: "var(--text-body)" }}>
                <strong>
                  <AnimatedNumber value={state.xp} suffix=" XP" />
                </strong>{" "}
                &mdash; {100 - levelProgressPct} XP until Level {level + 1}
              </p>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${levelProgressPct}%` }} />
              </div>
              <div className="action-row" style={{ marginTop: "1.1rem" }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    loadJudgeDemo();
                    pushToast("Sample record loaded", "Demo XP, modules, and tools populated.", "xp");
                  }}
                >
                  Load Sample Record
                </button>
                <button type="button" className="btn btn-forest btn-sm" onClick={handlePrint}>
                  <Printer size={14} aria-hidden="true" /> Print Certificate
                </button>
                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm"
                  onClick={() => {
                    resetProgress();
                    pushToast("Progress cleared", "Local record reset to 0 XP.", "info");
                  }}
                >
                  <RotateCcw size={14} aria-hidden="true" /> Reset
                </button>
              </div>
            </div>
          </div>

          <div className="streak-strip">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Flame size={18} color="var(--accent-ochre)" aria-hidden="true" />
              <strong>7-Day Study Activity:</strong>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                {activeDaysCount > 0
                  ? `${activeDaysCount} active ${activeDaysCount === 1 ? "day" : "days"} in the last 7 days`
                  : "Complete any lab or quiz to log today"}
              </span>
            </div>
            <div className="streak-days" aria-label="Last 7 calendar days activity">
              {last7Days.map((d) => (
                <span
                  key={d.iso}
                  className={`streak-day ${d.active ? "active" : ""}`}
                  title={d.iso}
                >
                  {d.label}
                </span>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delayMs={50}>
        <section className="certificate-sheet" aria-labelledby="cert-heading">
          <div className="cert-border">
            <span className="mono-label mono-label-accent">ScholarStack Certificate of Completion</span>
            <h2 id="cert-heading" className="cert-name">
              {learnerName}
            </h2>
            <p className="cert-desc">
              Has engaged with the ScholarStack High School AI Literacy Curriculum—demonstrating applied proficiency across foundational AI mechanics, structured prompting, and responsible academic attribution.
            </p>
            <div className="cert-stats">
              <div>
                <span className="mono-label">Standing</span>
                <strong>
                  Level {level} ({state.xp} XP)
                </strong>
              </div>
              <div>
                <span className="mono-label">Modules Mastered</span>
                <strong>{state.completedModules.length} of 3</strong>
              </div>
              <div>
                <span className="mono-label">Medals Earned</span>
                <strong>
                  {state.badges.length} of {badges.length}
                </strong>
              </div>
              <div>
                <span className="mono-label">Issued</span>
                <strong>{todayStr}</strong>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <div className="section-bar no-print">
        <h2>Achievement Medals</h2>
        <span className="mono-label">
          {state.badges.length} of {badges.length} Unlocked
        </span>
      </div>

      <section className="grid-3 no-print" aria-label="Badges">
        {badges.map((badge) => {
          const unlocked = state.badges.includes(badge.id);
          return (
            <article key={badge.id} className="flat-card" style={{ opacity: unlocked ? 1 : 0.72 }}>
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.75rem"
                  }}
                >
                  <BadgeMedal badgeId={badge.id} unlocked={unlocked} />
                  <div style={{ textAlign: "right" }}>
                    <span className={`tag ${unlocked ? "tag-green" : ""}`}>
                      {unlocked ? "Unlocked" : "Locked"}
                    </span>
                    <div className="mono-label" style={{ marginTop: "0.3rem" }}>
                      +{badge.xpBonus} XP
                    </div>
                  </div>
                </div>
                <h3>{badge.title}</h3>
                <p>{badge.description}</p>
              </div>
              <div className="source-footnote">{badge.category}</div>
            </article>
          );
        })}
      </section>

      <div className="section-bar no-print">
        <h2>Saved Study Stack</h2>
        <span className="mono-label">{savedTools.length} Bookmarked</span>
      </div>

      <div className="no-print">
        {savedTools.length === 0 ? (
          <div className="flat-card">
            <p style={{ margin: 0 }}>
              No tools saved yet. Bookmark resources inside{" "}
              <a href="./tools.html">Module 2: Tools &amp; Prompts</a> to assemble your study stack.
            </p>
          </div>
        ) : (
          <div className="grid-3">
            {savedTools.map((tool) => (
              <article key={tool.id} className="flat-card">
                <div>
                  <span className="tag tag-theme">{tool.category}</span>
                  <h3>{tool.name}</h3>
                  <p style={{ marginBottom: 0 }}>{tool.bestFor}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
};