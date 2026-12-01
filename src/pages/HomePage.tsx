import React, { useState } from "react";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { HeroArtwork } from "../components/ConceptIllustration";
import { AnimatedNumber, Reveal } from "../components/Reveal";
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
      "Explore illustrated concept cards, train an interactive neuron with gradient descent, inspect live self-attention arcs, and test Softmax temperature.",
    deliverable: "3 Visual Readings + 3 Interactive Labs + Lecture",
    href: "./concepts.html"
  },
  {
    num: "02",
    id: "tools",
    swatchClass: "swatch-tools",
    discipline: "Emerald Track • Applied Study Workflows",
    title: "Structured Prompting & Vetted Student Tools",
    description:
      "Score your prompts live against an automated RTCF diagnostic rubric, contrast RAG grounding with memory guesses, and filter 15 student tools.",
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

interface MythItem {
  id: string;
  statement: string;
  answer: "Myth" | "Fact";
  studentSplitPct: number;
  explanation: string;
}

const MYTH_ITEMS: MythItem[] = [
  {
    id: "m1",
    statement: "If a chatbot includes a formatted academic citation with a DOI number, that paper definitely exists.",
    answer: "Myth",
    studentSplitPct: 68,
    explanation:
      "Language models assemble plausible-looking author names, journal titles, and DOI strings from statistical patterns. Always click or independently look up every citation."
  },
  {
    id: "m2",
    statement: "Lowering a language model's Temperature makes its output more consistent and predictable.",
    answer: "Fact",
    studentSplitPct: 74,
    explanation:
      "Dividing logits by a smaller temperature T sharpens the softmax probability curve so the highest-scoring token dominates sampling."
  },
  {
    id: "m3",
    statement: "Adding twice as much uncurated historical data automatically eliminates algorithmic bias.",
    answer: "Myth",
    studentSplitPct: 61,
    explanation:
      "Scaling biased historical records simply reinforces existing disparities. Mitigating bias requires subgroup audits, balanced curation, and human oversight."
  }
];

export const HomePage: React.FC = () => {
  const { state, level, loadJudgeDemo, setTrack } = useProgress();
  const { user } = useAuth();
  const { pushToast } = useToast();

  const [mythIdx, setMythIdx] = useState<number>(0);
  const [mythPick, setMythPick] = useState<"Myth" | "Fact" | null>(null);

  const myth = MYTH_ITEMS[mythIdx];

  const handleQuickTour = () => {
    loadJudgeDemo();
    pushToast(
      "Sample student record loaded",
      "Level 3 (270 XP), Modules 1 & 2 mastered, and 4 medals unlocked.",
      "xp"
    );
  };

  return (
    <>
      <Reveal>
        <section className="editorial-hero draftsman-grid" aria-labelledby="hero-heading">
          <div>
            <span className="mono-label mono-label-accent">
              {user ? `Welcome back, ${user.name}` : "Interactive Curriculum Portal • Grades 9–12"}
            </span>
            <h1 id="hero-heading" className="hero-headline">
              Understand the math behind AI. Build study habits that hold up on exam day.
            </h1>
            <p className="hero-lead">
              ScholarStack pairs cited AI fundamentals with real-time browser simulations, curated lectures, and clear classroom integrity guardrails—open to every student with zero paywalls.
            </p>
            <div className="action-row" style={{ marginTop: "1.5rem" }}>
              <a href="./concepts.html" className="btn btn-primary">
                Start Module 1 <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="./profile.html" className="btn btn-secondary">
                View Progress &amp; Certificate
              </a>
            </div>
            <HeroArtwork />
          </div>

          <aside className="ledger-box" aria-label="Student Progress Ledger">
            <div className="ledger-header">
              <span className="mono-label">Live Session Record</span>
              <span className="tag tag-teal">{user ? user.role : "Guest Mode"}</span>
            </div>

            <div className="ledger-stats">
              <div>
                <span className="ledger-stat-val">
                  <AnimatedNumber value={level} />
                </span>
                <span className="mono-label">Level</span>
              </div>
              <div>
                <span className="ledger-stat-val">
                  <AnimatedNumber value={state.xp} />
                </span>
                <span className="mono-label">Total XP</span>
              </div>
              <div>
                <span className="ledger-stat-val">
                  <AnimatedNumber value={state.badges.length} suffix="/6" />
                </span>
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
                    pushToast("Track updated", "Grade preference saved to this browser.", "info");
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
                    pushToast("Focus updated", "Subject recommendation saved locally.", "info");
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
              Quick Tour: Populate Sample Progress
            </button>
          </aside>
        </section>
      </Reveal>

      {/* Instant 5-Second Interactive Warmup */}
      <Reveal delayMs={60}>
        <section className="myth-card" aria-labelledby="myth-heading">
          <div className="lab-header" style={{ marginBottom: "1rem", paddingBottom: "0.75rem" }}>
            <div>
              <span className="mono-label mono-label-accent">
                <HelpCircle size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "4px" }} />
                60-Second AI Warmup ({mythIdx + 1} of {MYTH_ITEMS.length})
              </span>
              <h2 id="myth-heading" style={{ margin: "0.2rem 0 0", fontSize: "1.45rem" }}>
                Myth or Fact? Test Your Instincts
              </h2>
            </div>
            <div className="tab-row">
              {MYTH_ITEMS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  className="tab-btn"
                  aria-pressed={idx === mythIdx}
                  onClick={() => {
                    setMythIdx(idx);
                    setMythPick(null);
                  }}
                >
                  #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <p style={{ fontSize: "1.12rem", fontWeight: 600, margin: "0 0 1rem", color: "var(--text-ink)" }}>
            &ldquo;{myth.statement}&rdquo;
          </p>

          <div className="action-row">
            <button
              type="button"
              className={`btn btn-sm ${mythPick === "Fact" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setMythPick("Fact")}
            >
              Fact
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mythPick === "Myth" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setMythPick("Myth")}
            >
              Myth
            </button>
            {mythPick && (
              <button
                type="button"
                className="btn btn-forest btn-sm"
                onClick={() => {
                  setMythIdx((mythIdx + 1) % MYTH_ITEMS.length);
                  setMythPick(null);
                }}
              >
                Next Statement <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          {mythPick && (
            <div
              className={`quiz-feedback ${mythPick === myth.answer ? "ok" : "bad"}`}
              role="status"
              aria-live="polite"
            >
              <CheckCircle2 size={15} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "6px" }} />
              <strong>
                {mythPick === myth.answer ? `Correct — ${myth.answer}! ` : `Actually, this is a ${myth.answer}. `}
              </strong>
              {myth.explanation}{" "}
              <span style={{ opacity: 0.85 }}>
                ({myth.studentSplitPct}% of high schoolers answer this one right.)
              </span>
            </div>
          )}
        </section>
      </Reveal>

      <div className="section-bar">
        <h2>Curriculum Pathway</h2>
        <span className="mono-label">3 Subject Worlds &bull; Open Access</span>
      </div>

      <section className="index-list" aria-label="Curriculum Modules">
        {MODULES.map((mod, idx) => {
          const done = state.completedModules.includes(mod.id);
          return (
            <Reveal key={mod.id} delayMs={idx * 70}>
              <article className={`index-row ${mod.swatchClass}`}>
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
                  <div style={{ fontSize: "0.9rem", color: "var(--text-body)", marginBottom: "0.55rem" }}>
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
            </Reveal>
          );
        })}
      </section>

      <Reveal>
        <section className="ink-band" aria-labelledby="taxonomy-heading">
          <div className="ink-band-grid">
            <div>
              <span className="mono-label" style={{ color: "var(--theme-highlight)" }}>
                Figure 01 &bull; Conceptual Scope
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
                <rect x="8" y="8" width="504" height="174" rx="4" fill="none" stroke="#b9d4d2" strokeWidth="1.25" />
                <text x="20" y="27" fill="#f4f8f7" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
                  01 ARTIFICIAL INTELLIGENCE (Rule engines, search, planning)
                </text>

                <rect x="24" y="40" width="472" height="128" rx="4" fill="#0f3639" stroke="#14b8a6" strokeWidth="1.25" />
                <text x="36" y="60" fill="#5eead4" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
                  02 MACHINE LEARNING (Supervised &amp; unsupervised pattern fitting)
                </text>

                <rect x="40" y="74" width="440" height="80" rx="4" fill="#0d4a4d" stroke="#5eead4" strokeWidth="1.25" />
                <text x="52" y="94" fill="#ccfbf1" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
                  03 DEEP LEARNING (Multi-layer neural networks, CNNs, Transformers)
                </text>

                <rect x="56" y="108" width="408" height="34" rx="4" fill="#007370" stroke="#ffffff" strokeWidth="1.5" />
                <text x="68" y="129" fill="#ffffff" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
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
              <h3>01. Test Before Trusting</h3>
              <p>Fluency signals statistical likelihood, never factual proof. Cross-check dates, code, and formulas independently.</p>
            </div>
            <div>
              <h3>02. Preserve Authorship</h3>
              <p>Use AI to critique outlines, generate practice questions, and explain errors—not to replace graded thinking.</p>
            </div>
            <div>
              <h3>03. Protect Student Privacy</h3>
              <p>Keep personal identifiers, classmate names, and private school records out of public consumer chat tools.</p>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
};