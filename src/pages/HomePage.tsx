import React, { useState } from "react";
import { ArrowRight, Compass, Sparkles, Zap } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import type { GradeTrack, ModuleId, SubjectTrack } from "../types/schema";

const MODULES: {
  id: ModuleId;
  tag: string;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    id: "concepts",
    tag: "Module 01 • Foundations",
    title: "How AI & Language Models Actually Work",
    description:
      "Unpack the hierarchy from classic AI to transformers, manipulate live Softmax next-token probabilities, and visualize overfitting curves.",
    href: "./concepts.html"
  },
  {
    id: "tools",
    tag: "Module 02 • Practical Workflows",
    title: "Structured Prompting & Vetted Student Tools",
    description:
      "Score your prompts live against the RTCF rubric, compare grounded RAG vs. memory-only answers, and filter 15 student-ready tools.",
    href: "./tools.html"
  },
  {
    id: "ethics",
    tag: "Module 03 • Responsibility",
    title: "Ethical AI, Privacy & Academic Integrity",
    description:
      "Navigate Green/Yellow/Red classroom policies through four realistic high school dilemmas and generate accurate MLA 9th ed. citations.",
    href: "./ethics.html"
  }
];

export const HomePage: React.FC = () => {
  const { state, loadJudgeDemo, setTrack } = useProgress();
  const [banner, setBanner] = useState<string>("");

  const handleQuickTour = () => {
    loadJudgeDemo();
    setBanner(
      "Demo progress loaded: Level 3 (270 XP), Modules 1 & 2 mastered, 4 badges unlocked, and 3 tools saved. Visit My Progress or Module 3 to test remaining workflows."
    );
  };

  return (
    <>
      {banner && (
        <div className="banner banner-info" role="status" aria-live="polite">
          {banner}
        </div>
      )}

      <section className="hero-panel" aria-labelledby="hero-heading">
        <span className="eyebrow">
          <Sparkles size={14} aria-hidden="true" /> Interactive High School AI Literacy Portal
        </span>
        <h1 id="hero-heading">
          Understand the Math Behind AI. Master Ethical Study Workflows.
        </h1>
        <p className="hero-lead">
          ScholarStack gives students in grades 9&ndash;12 hands-on interactive labs, vetted study frameworks, and clear academic integrity guardrails&mdash;with zero logins or tracking.
        </p>
        <div className="action-row">
          <a href="./concepts.html" className="btn btn-primary">
            Start Module 1 <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="./profile.html" className="btn btn-secondary">
            View Progress &amp; Badges
          </a>
          <button type="button" className="btn btn-teal" onClick={handleQuickTour}>
            <Zap size={16} aria-hidden="true" /> Quick Tour: Populate Sample Progress
          </button>
        </div>
      </section>

      <h2 className="section-title">
        <Compass size={22} aria-hidden="true" /> Core Learning Pathway
      </h2>
      <section className="grid-3" aria-label="Learning Modules">
        {MODULES.map((mod) => {
          const done = state.completedModules.includes(mod.id);
          return (
            <article key={mod.id} className="card">
              <div>
                <div className="card-tag">{mod.tag}</div>
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
              </div>
              <div className="card-footer">
                <span className={`pill ${done ? "pill-green" : ""}`}>
                  {done ? "Mastered" : "Not Started"}
                </span>
                <a href={mod.href} className="btn btn-secondary btn-sm">
                  Open Module
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="lab-panel" style={{ marginTop: "2.25rem" }} aria-labelledby="track-title">
        <div className="lab-header" style={{ borderBottom: "none", marginBottom: 0, paddingBottom: 0 }}>
          <div>
            <h2 id="track-title" style={{ margin: "0 0 0.25rem", fontSize: "1.15rem" }}>
              Personalize Your Study Track (Browser-Only)
            </h2>
            <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.92rem" }}>
              Tailors recommendations locally on your device without creating an account.
            </p>
          </div>
          <div className="action-row">
            <select
              aria-label="Select Grade Band"
              value={state.track.grade}
              onChange={(e) => {
                setTrack(e.target.value as GradeTrack, state.track.subject);
                setBanner("Saved grade track locally.");
              }}
              style={{ width: "auto" }}
            >
              <option value="all">All Grades (9&ndash;12)</option>
              <option value="9-10">Grades 9&ndash;10 (Foundational)</option>
              <option value="11-12">Grades 11&ndash;12 (AP &amp; Research)</option>
            </select>

            <select
              aria-label="Select Subject Focus"
              value={state.track.subject}
              onChange={(e) => {
                setTrack(state.track.grade, e.target.value as SubjectTrack);
                setBanner("Saved subject focus locally.");
              }}
              style={{ width: "auto" }}
            >
              <option value="general">General Study Skills</option>
              <option value="stem">STEM &amp; Coding</option>
              <option value="humanities">Writing &amp; Humanities</option>
            </select>
          </div>
        </div>
      </section>
    </>
  );
};