import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { HeroArtwork } from "../components/ConceptIllustration";
import type { GradeTrack, ModuleId, SubjectTrack } from "../types/schema";

const MODULES: {
  num: string;
  id: ModuleId;
  swatchClass: string;
  discipline: string;
  title: string;
  description: string;
  deliverable: string;
  href: string;
}[] = [
  {
    num: "01",
    id: "concepts",
    swatchClass: "swatch-concepts",
    discipline: "Cobalt Track • Foundations & Mechanics",
    title: "How AI & Language Models Actually Work",
    description:
      "Explore illustrated concept plates, scrub 75 years of AI milestones, inspect live transformer self-attention arcs, and adjust Softmax temperature.",
    deliverable: "3 Visual Readings + Attention & Softmax Labs + Video",
    href: "./concepts.html"
  },
  {
    num: "02",
    id: "tools",
    swatchClass: "swatch-tools",
    discipline: "Pine Track • Applied Study Workflows",
    title: "Structured Prompting & Vetted Student Tools",
    description:
      "Test your own prompts against an automated RTCF diagnostic rubric, contrast RAG grounding with memory guesses, and filter 15 student tools.",
    deliverable: "3 Visual Readings + Prompt Parser + 15-Tool Directory",
    href: "./tools.html"
  },
  {
    num: "03",
    id: "ethics",
    swatchClass: "swatch-ethics",
    discipline: "Plum Track • Integrity & Governance",
    title: "Ethical AI, Privacy & Academic Attribution",
    description:
      "Evaluate four realistic high school integrity cases across a Green/Yellow/Red policy matrix, study algorithmic bias, and generate MLA citations.",
    deliverable: "3 Visual Readings + Policy Game + Bias Video + MLA",
    href: "./ethics.html"
  }
];

export const HomePage: React.FC = () => {
  const { state, level, loadJudgeDemo, setTrack } = useProgress();
  const [notice, setNotice] = useState<string>("");

  const handleQuickTour = () => {
    loadJudgeDemo();
    setNotice(
      "Sample student record loaded (Level 3, 270 XP, Modules 01 & 02 mastered, 4 medals unlocked). Open Progress or Module 03 to explore."
    );
  };

  return (
    <>
      {notice && (
        <div className="banner banner-success" role="status" aria-live="polite">
          {notice}
        </div>
      )}

      <section className="editorial-hero draftsman-grid" aria-labelledby="hero-heading">
        <div>
          <span className="mono-label mono-label-accent">Curriculum Portal // Grades 9&ndash;12</span>
          <h1 id="hero-heading" className="hero-headline">
            Read the math behind modern AI. Build study habits that hold up on exam day.
          </h1>
          <p className="hero-lead">
            ScholarStack is an interactive high school field guide to artificial intelligence—combining custom visual models, hands-on math sandboxes, curated lessons, and clear academic integrity standards.
          </p>
          <div className="action-row" style={{ marginTop: "1.45rem" }}>
            <a href="./concepts.html" className="btn btn-primary">
              Begin Module 01 <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a href="./profile.html" className="btn btn-secondary">
              Inspect Progress Record
            </a>
          </div>
          <HeroArtwork />
        </div>

        <aside className="ledger-box" aria-label="Student Progress Ledger">
          <div className="ledger-header">
            <span className="mono-label">Session Dossier</span>
            <span className="tag tag-teal">Local-Only</span>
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
              <span className="mono-label">Medals</span>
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
        <span className="mono-label">3 Subject Worlds &bull; Zero Login Walls</span>
      </div>

      <section className="index-list" aria-label="Curriculum Modules">
        {MODULES.map((mod) => {
          const done = state.completedModules.includes(mod.id);
          return (
            <article key={mod.id} className={`index-row ${mod.swatchClass}`}>
              <div className="index-numeral" aria-hidden="true">
                {mod.num}
              </div>
              <div>
                <span className="mono-label">{mod.discipline}</span>
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
              </div>
              <div>
                <div className="mono-label" style={{ marginBottom: "0.3rem" }}>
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

      <section className="ink-band" aria-labelledby="taxonomy-heading">
        <div className="ink-band-grid">
          <div>
            <span className="mono-label" style={{ color: "#7cd4ca" }}>
              FIG. 01 // Conceptual Scope
            </span>
            <h2 id="taxonomy-heading">
              Generative AI is one layer of a much older discipline.
            </h2>
            <p>
              Most misconceptions happen when students treat every software feature as a thinking mind. Understanding how statistical learning nests inside broader AI clarifies what tools can reliably do—and where human verification is mandatory.
            </p>
          </div>

          <figure className="figure-plate" style={{ margin: 0 }}>
            <svg
              viewBox="0 0 520 190"
              width="100%"
              role="img"
              aria-label="Nested taxonomy diagram: Artificial Intelligence contains Machine Learning, which contains Deep Learning, which contains Generative AI"
            >
              <rect x="8" y="8" width="504" height="174" fill="none" stroke="#adc2c1" strokeWidth="1.25" />
              <text x="20" y="27" fill="#f2f4f1" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
                01 ARTIFICIAL INTELLIGENCE (Rule engines, search, planning)
              </text>

              <rect x="24" y="40" width="472" height="128" fill="#172a2c" stroke="#5ec2b7" strokeWidth="1.25" />
              <text x="36" y="60" fill="#7cd4ca" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
                02 MACHINE LEARNING (Supervised &amp; unsupervised pattern fitting)
              </text>

              <rect x="40" y="74" width="440" height="80" fill="#11383b" stroke="#7cd4ca" strokeWidth="1.25" />
              <text x="52" y="94" fill="#d9f2ef" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
                03 DEEP LEARNING (Multi-layer neural networks, CNNs, Transformers)
              </text>

              <rect x="56" y="108" width="408" height="34" fill="#0e4d52" stroke="#f2f4f1" strokeWidth="1.5" />
              <text x="68" y="129" fill="#f2f4f1" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
                04 GENERATIVE AI (Next-token LLMs, Diffusion)
              </text>
            </svg>
            <figcaption className="figure-caption">
              <span>PLATE A: NESTED AI ARCHITECTURE</span>
              <span>EXPLORED IN MODULE 01</span>
            </figcaption>
          </figure>
        </div>

        <div className="ink-principles">
          <div>
            <h3>01 // Test Before Trusting</h3>
            <p>Fluency signals statistical likelihood, never factual proof. Cross-check dates, code, and formulas independently.</p>
          </div>
          <div>
            <h3>02 // Preserve Authorship</h3>
            <p>Use AI to critique outlines, generate practice questions, and explain errors—not to replace graded thinking.</p>
          </div>
          <div>
            <h3>03 // Protect Student Privacy</h3>
            <p>Keep personal identifiers, classmate names, and private school records out of public consumer chat tools.</p>
          </div>
        </div>
      </section>
    </>
  );
};