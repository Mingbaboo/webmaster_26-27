import React, { useState } from "react";
import {
  ArrowRight,
  Clock,
  Compass,
  Download,
  Flame,
  GraduationCap,
  Printer,
  RotateCcw,
  Upload
} from "lucide-react";
import { BADGE_CATALOG, FRAMEWORK_MAPPINGS, TOOL_DIRECTORY } from "../data/curriculum";
import { BadgeMedal } from "../components/ConceptIllustration";
import { AnimatedNumber, Reveal } from "../components/Reveal";
import {
  type ExportedProgressBundle,
  toLocalIsoDate,
  useProgress
} from "../context/ProgressContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const LESSON_PACING = [
  { unit: "Overview & BPE Tokenizer", time: "10 min", deliverable: "Interactive token slicing + 4-step walkthrough", href: "./index.html" },
  { unit: "Module 01: Neurons, Vectors & Vision", time: "35 min", deliverable: "Gradient descent, 2D cosine compass, CNN kernel lab, 5-Q quiz", href: "./concepts.html" },
  { unit: "Module 02: RTCF Prompting & RAG", time: "25 min", deliverable: "Side-by-side prompt diff, 100-pt rubric scorer, 5-Q quiz", href: "./tools.html" },
  { unit: "Module 03: Integrity, Bias & WA OSPI", time: "30 min", deliverable: "Red-pen hallucination audit, fairness lab, AI disclosure & MLA", href: "./ethics.html" }
];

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
    levelTitle,
    levelProgressPct,
    currentStreak,
    todayXp,
    dailyGoalXp,
    completedCoreLabsCount,
    totalCoreLabsCount,
    exportProgressJson,
    importProgressJson,
    loadJudgeDemo,
    resetProgress
  } = useProgress();
  const { user } = useAuth();
  const { pushToast } = useToast();

  const [viewMode, setViewMode] = useState<"student" | "educator">(
    user?.role === "Educator" ? "educator" : "student"
  );
  const [reviewedStudent, setReviewedStudent] = useState<ExportedProgressBundle | null>(null);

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

  // Personalized Recommendation based on Grade/Subject Track + Missing Modules
  const getRecommendation = () => {
    if (!state.completedModules.includes("concepts")) {
      return state.track.subject === "stem"
        ? {
            title: "Train a Neuron & Test 2D Cosine Similarity",
            reason: "Tailored for your STEM track — dive straight into the math labs in Module 01.",
            href: "./concepts.html#neural-lab",
            cta: "Open Module 01 Labs"
          }
        : {
            title: "Start Module 01: How AI Actually Reads & Predicts",
            reason: "Build core intuition with illustrated readings and interactive attention arcs.",
            href: "./concepts.html",
            cta: "Start Module 01"
          };
    }
    if (!state.completedModules.includes("tools")) {
      return {
        title: "Upgrade Your Study Prompts with RTCF & RAG",
        reason:
          state.track.subject === "humanities"
            ? "Great for Writing & Humanities — test rubric feedback without ghostwriting."
            : "Score a real study prompt out of 100 and bookmark your study stack.",
        href: "./tools.html",
        cta: "Open Module 02"
      };
    }
    if (!state.completedModules.includes("ethics")) {
      return {
        title: "Catch Hidden Hallucinations & Build an AI Disclosure",
        reason:
          state.track.grade === "11-12"
            ? "Essential for AP & college-prep papers — audit subgroup bias and cite cleanly in MLA."
            : "Complete the Red-Pen Hallucination Audit and WA OSPI disclosure tool.",
        href: "./ethics.html",
        cta: "Open Module 03"
      };
    }
    return {
      title: "All 3 Modules Mastered — Export or Print Your Certificate",
      reason: "Download a JSON backup of your progress or print your certificate below.",
      href: "#cert-heading",
      cta: "Jump to Certificate"
    };
  };

  const rec = getRecommendation();
  const dailyGoalPct = Math.min(100, Math.round((todayXp / dailyGoalXp) * 100));

  const handleDownloadJson = () => {
    const content = exportProgressJson();
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `scholarstack-progress-${toLocalIsoDate()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast("Progress exported (.json)", "Share with a teacher or import on another computer.", "success");
  };

  const handleImportMyProgress = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importProgressJson(String(reader.result ?? ""));
      if (!res.ok) {
        pushToast("Import failed", res.error ?? "Invalid file.", "warn");
      } else {
        pushToast("Progress restored", "Imported XP, modules, labs, and flashcards.", "success");
      }
    };
    reader.readAsText(file);
  };

  const handleTeacherInspectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? "")) as ExportedProgressBundle;
        if (parsed.schema !== "scholarstack-progress-v1" || !parsed.progress) {
          pushToast("Unrecognized file", "Upload a .json exported from ScholarStack.", "warn");
          return;
        }
        setReviewedStudent(parsed);
        pushToast("Student record loaded", `Reviewing ${parsed.learnerName} without changing your own data.`, "info");
      } catch {
        pushToast("Could not read JSON", "Make sure the file is a valid ScholarStack export.", "warn");
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      <header className="page-header no-print">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem" }}>
          <div>
            <span className="mono-label mono-label-accent">
              {user ? `${user.name} • ${user.role} Profile` : "Guest Browser Session"}
            </span>
            <h1>Progress Dossier &amp; Educator Hub</h1>
          </div>

          <div className="tab-row" role="group" aria-label="Dashboard View">
            <button
              type="button"
              className="tab-btn"
              aria-pressed={viewMode === "student"}
              onClick={() => setViewMode("student")}
            >
              Student Dashboard
            </button>
            <button
              type="button"
              className="tab-btn"
              aria-pressed={viewMode === "educator"}
              onClick={() => setViewMode("educator")}
            >
              <GraduationCap size={14} aria-hidden="true" style={{ marginRight: "5px", verticalAlign: "-2px" }} />
              Educator Toolkit
            </button>
          </div>
        </div>
      </header>

      {viewMode === "educator" ? (
        <section className="educator-panel" aria-labelledby="educator-heading">
          <div className="editorial-section-head">
            <div>
              <span className="kicker">Educator View &bull; Classroom Ready (No Backend Needed)</span>
              <h2 id="educator-heading">Classroom Pacing Guide, Worksheets &amp; Student JSON Reviewer</h2>
              <p className="subline">
                Use these time estimates for a 100-minute AI literacy unit, print the classroom worksheet directly from your browser, or load a student&rsquo;s exported <code>.json</code> file to verify completion.
              </p>
            </div>
            <button type="button" className="btn btn-forest btn-sm no-print" onClick={() => window.print()}>
              <Printer size={14} aria-hidden="true" /> Print Classroom Guide
            </button>
          </div>

          <div className="table-wrap" style={{ marginBottom: "1.5rem" }}>
            <table>
              <thead>
                <tr>
                  <th>Lesson Unit</th>
                  <th>Est. Time</th>
                  <th>Hands-On Deliverable</th>
                </tr>
              </thead>
              <tbody>
                {LESSON_PACING.map((row) => (
                  <tr key={row.unit}>
                    <td>
                      <a href={row.href} style={{ color: "var(--theme-accent)", fontWeight: 700 }}>
                        {row.unit}
                      </a>
                    </td>
                    <td>
                      <Clock size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "4px" }} />
                      {row.time}
                    </td>
                    <td>{row.deliverable}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Teacher Student-JSON Inspector */}
          <div className="flat-card no-print" style={{ marginBottom: "1.5rem" }}>
            <div>
              <span className="kicker">Zero-Backend Grading Helper</span>
              <h3 style={{ marginTop: "0.3rem" }}>Inspect a Student&rsquo;s Exported Progress File</h3>
              <p style={{ marginBottom: "0.85rem" }}>
                Ask students to click <strong>Export JSON</strong> on their Progress tab and submit the file in Canvas/Google Classroom. Drop it here to view their verified XP, completed modules, and labs without overwriting your own session.
              </p>
              <label className="btn btn-primary btn-sm" style={{ cursor: "pointer" }}>
                <Upload size={14} aria-hidden="true" /> Open Student .json File
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleTeacherInspectFile}
                  style={{ display: "none" }}
                />
              </label>

              {reviewedStudent && (
                <div className="student-import-preview" role="status">
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                    <strong>
                      {reviewedStudent.learnerName} ({reviewedStudent.learnerRole})
                    </strong>
                    <span className="mono-label">
                      Exported {new Date(reviewedStudent.exportedAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="hero-micro-stats" style={{ marginTop: "0.65rem", paddingTop: "0.65rem" }}>
                    <span>
                      <strong>{reviewedStudent.progress.xp}</strong> XP
                    </span>
                    <span>
                      <strong>{reviewedStudent.progress.completedModules.length}/3</strong> Modules (
                      {reviewedStudent.progress.completedModules.join(", ") || "none"})
                    </span>
                    <span>
                      <strong>{reviewedStudent.progress.completedLabs.length}</strong> Labs Logged
                    </span>
                    <span>
                      <strong>{reviewedStudent.progress.badges.length}</strong> Medals
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <h3 style={{ fontFamily: "var(--font-serif)", margin: "0 0 0.75rem" }}>
            Printable Classroom Discussion Prompts (WA OSPI Human&ndash;AI&ndash;Human Aligned)
          </h3>
          <ol style={{ margin: "0 0 1.5rem", paddingLeft: "1.25rem", display: "grid", gap: "0.5rem" }}>
            <li>
              <strong>Tokenizer Lab (10 min):</strong> Why does an LLM split &ldquo;strawberry&rdquo; into chunks rather than letters, and what does that reveal about statistical prediction vs. human reading?
            </li>
            <li>
              <strong>Bias &amp; Recall Audit (15 min):</strong> Using the Module 03 slider, explain in 2 sentences how a scholarship screener can report 93% accuracy while rejecting nearly half of qualified underrepresented students.
            </li>
            <li>
              <strong>Disclosure Practice (10 min):</strong> Draft a 3-sentence AI-Use Disclosure for your next essay describing what you asked AI to critique and how you verified every factual claim yourself.
            </li>
          </ol>

          <h3 style={{ fontFamily: "var(--font-serif)", margin: "0 0 0.75rem" }}>
            Standards Crosswalk (UNESCO 2024 &amp; U.S. DOL 2026)
          </h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Module</th>
                  <th>UNESCO Dimension</th>
                  <th>U.S. DOL Competency</th>
                  <th>Student Artifact</th>
                </tr>
              </thead>
              <tbody>
                {FRAMEWORK_MAPPINGS.map((row) => (
                  <tr key={row.module}>
                    <td><strong>{row.module}</strong></td>
                    <td>{row.unescoDimension} ({row.unescoLevel})</td>
                    <td>{row.dolCompetency}</td>
                    <td>{row.portalArtifact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <>
          {/* Personalized Recommended Next Card */}
          <Reveal>
            <section className="recommended-card no-print" aria-label="Recommended next step">
              <div>
                <span className="kicker">
                  <Compass size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
                  Recommended Next &bull; Track: {state.track.grade.toUpperCase()} / {state.track.subject.toUpperCase()}
                </span>
                <h2>{rec.title}</h2>
                <p style={{ margin: 0, color: "var(--text-body)", fontSize: "0.94rem" }}>{rec.reason}</p>
              </div>
              <a href={rec.href} className="btn btn-primary btn-sm">
                {rec.cta} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </section>
          </Reveal>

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
                  <span className="mono-label">Rank: {levelTitle}</span>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2.05rem", margin: "0.2rem 0 0.35rem" }}>
                    Level <AnimatedNumber value={level} />
                  </h2>
                  <p style={{ margin: "0 0 0.65rem", fontSize: "0.94rem", color: "var(--text-body)" }}>
                    <strong>
                      <AnimatedNumber value={state.xp} suffix=" XP" />
                    </strong>{" "}
                    &mdash; {100 - levelProgressPct} XP until Level {level + 1}
                  </p>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${levelProgressPct}%` }} />
                  </div>
                  <div className="action-row" style={{ marginTop: "1.05rem" }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        loadJudgeDemo();
                        pushToast("Sample record loaded", "Demo XP, modules, and tools populated.", "xp");
                      }}
                    >
                      Load Sample
                    </button>
                    <button type="button" className="btn btn-forest btn-sm" onClick={() => window.print()}>
                      <Printer size={14} aria-hidden="true" /> Certificate
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownloadJson}>
                      <Download size={14} aria-hidden="true" /> Export JSON
                    </button>
                    <label className="btn btn-secondary btn-sm" style={{ cursor: "pointer" }}>
                      <Upload size={14} aria-hidden="true" /> Import
                      <input
                        type="file"
                        accept="application/json,.json"
                        onChange={handleImportMyProgress}
                        style={{ display: "none" }}
                      />
                    </label>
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

              {/* Real Streak & Daily Goal Strip */}
              <div className="streak-strip">
                <div style={{ display: "grid", gap: "0.35rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Flame size={18} color="var(--accent-ochre)" aria-hidden="true" />
                    <strong>
                      {currentStreak}-Day Streak
                    </strong>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
                      &bull; Daily Goal: {todayXp}/{dailyGoalXp} XP ({dailyGoalPct}%)
                    </span>
                  </div>
                  <div className="progress-track" style={{ width: "260px", maxWidth: "100%" }}>
                    <div className="progress-fill" style={{ width: `${dailyGoalPct}%` }} />
                  </div>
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
                      Lvl {level} {levelTitle} ({state.xp} XP)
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
                <article
                  key={badge.id}
                  className={`flat-card ${unlocked ? "medal-unlocked-card" : ""}`}
                  style={{ opacity: unlocked ? 1 : 0.72 }}
                >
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
      )}
    </>
  );
};