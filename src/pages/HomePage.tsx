import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import type { GradeTrack, ModuleId, SubjectTrack } from "../types/schema";

const MODULES: {
  num: string;
  id: ModuleId;
  discipline: string;
  title: string;
  description: string;
  deliverable: string;
  href: string;
}[] = [
  {
    num: "01",
    id: "concepts",
    discipline: "Foundations & Mechanics",
    title: "How AI & Language Models Actually Work",
    description:
      "Separate rule-based AI from statistical machine learning, adjust live Softmax next-token temperature math, and inspect overfitting curves.",
    deliverable: "3 Readings + Softmax & Fit Lab + 5-Q Quiz",
    href: "./concepts.html"
  },
  {
    num: "02",
    id: "tools",
    discipline: "Applied Study Workflows",
    title: "Structured Prompting & Vetted Student Tools",
    description:
      "Test your own prompts against an automated RTCF diagnostic rubric, contrast RAG grounding with memory guesses, and filter 15 student tools.",
    deliverable: "3 Readings + Prompt Parser + 15-Tool Directory",
    href: "./tools.html"
  },
  {
    num: "03",
    id: "ethics",
    discipline: "Integrity & Governance",
    title: "Ethical AI, Privacy & Academic Attribution",
    description:
      "Evaluate four realistic high school integrity cases across a Green/Yellow/Red policy matrix and format MLA 9th edition AI citations.",
    deliverable: "3 Readings + Policy Simulator + MLA Builder",
    href: "./ethics.html"
  }
];

export const HomePage: React.FC = () => {
  const { state, level, loadJudgeDemo, setTrack } = useProgress();
  const [notice, setNotice] = useState<string>("");

  const handleQuickTour = () => {
    loadJudgeDemo();
    setNotice(
      "Sample student record loaded (Level 3, 270 XP, Modules 01 & 02 mastered, 4 badges unlocked). Open Progress or Module 03 to explore."
    );
  };

  return (
    <>
      {notice && (
        <div className="banner banner-success" role="status" aria-live="polite">
          {notice}
        </div>
      )}

      <section className="editorial-hero" aria-labelledby="hero-heading">
        <div>
          <span className="mono-label mono-label-accent">Curriculum Portal // Grades 9&ndash;12</span>
          <h1 id="hero-heading" className="hero-headline">
            Read the math behind modern AI. Build study habits that hold up on exam day.
          </h1>
          <p className="hero-lead">
            ScholarStack is an independent high school field guide to artificial intelligence. Instead of hype or vague rules, every section pairs cited theory with interactive client-side simulations and clear academic integrity standards.
          </p>
          <div className="action-row" style={{ marginTop: "1.65rem" }}>
            <a href="./concepts.html" className="btn btn-primary">
              Begin Module 01 <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a href="./profile.html" className="btn btn-secondary">
              Inspect Progress Record
            </a>
          </div>
        </div>

        <aside className="ledger-box" aria-label="Student Progress Ledger">
          <div className="ledger-header">
            <span className="mono-label">Session Dossier</span>
            <span className="tag tag-green">Browser-Only</span>
          </div>

          <div className="ledger-stats">
            <div>
              <span className="ledger-stat-val">{level}</span>
              <span className="mono-label">Level</span>
            </div>
            <div>
              <span className="ledger-stat-val">{state.xp}</span>
              <span className="mono-label">Total XP</span>
            </div>
            <div>
              <span className="ledger-stat-val">{state.badges.length}/6</span>
              <span className="mono-label">Badges</span>
            </div>
          </div>

          <div style={{ display: "grid", gap: "0.75rem", marginBottom: "1rem" }}>
            <div>
              <label htmlFor="home-grade" className="field-label">
                Grade Track
              </label>
              <select
                id="home-grade"
                value={state.track.grade}
                onChange={(e) => {
                  setTrack(e.target.value as GradeTrack, state.track.subject);
                  setNotice("Updated local grade preference.");
                }}
              >
                <option value="all">All Grades (9&ndash;12)</option>
                <option value="9-10">Grades 9&ndash;10 (Foundational)</option>
                <option value="11-12">Grades 11&ndash;12 (AP &amp; Research)</option>
              </select>
            </div>

            <div>
              <label htmlFor="home-subject" className="field-label">
                Focus Area
              </label>
              <select
                id="home-subject"
                value={state.track.subject}
                onChange={(e) => {
                  setTrack(state.track.grade, e.target.value as SubjectTrack);
                  setNotice("Updated local subject focus.");
                }}
              >
                <option value="general">General Study Skills</option>
                <option value="stem">STEM &amp; Programming</option>
                <option value="humanities">Writing &amp; Humanities</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-forest btn-sm"
            style={{ width: "100%" }}
            onClick={handleQuickTour}
          >
            Reviewer Quick Tour: Load Sample Progress
          </button>
        </aside>
      </section>

      <div className="section-bar">
        <h2>Curriculum Index</h2>
        <span className="mono-label">3 Sequential Modules &bull; No Login Required</span>
      </div>

      <section className="index-list" aria-label="Curriculum Modules">
        {MODULES.map((mod) => {
          const done = state.completedModules.includes(mod.id);
          return (
            <article key={mod.id} className="index-row">
              <div className="index-numeral" aria-hidden="true">
                {mod.num}
              </div>
              <div>
                <span className="mono-label">{mod.discipline}</span>
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
              </div>
              <div>
                <div className="mono-label" style={{ marginBottom: "0.35rem" }}>
                  Included
                </div>
                <div style={{ fontSize: "0.86rem", color: "var(--text-body)", marginBottom: "0.5rem" }}>
                  {mod.deliverable}
                </div>
                <span className={`tag ${done ? "tag-green" : ""}`}>
                  {done ? "Mastered" : "Not Started"}
                </span>
              </div>
              <div>
                <a href={mod.href} className="btn btn-secondary btn-sm">
                  Open <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
};