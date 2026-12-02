import React, { useState } from "react";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { InteractiveHeroToy } from "../components/InteractiveHeroToy";
import { StickyScrollyGuide } from "../components/StickyScrollyGuide";
import { EditorialGallery } from "../components/EditorialGallery";
import { FlashcardDeck } from "../components/FlashcardDeck";
import { AnimatedNumber, Reveal } from "../components/Reveal";
import type { ModuleId } from "../types/schema";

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
    discipline: "How It Works • Math & Mechanics",
    title: "Inside Neural Nets, Vision & Language Models",
    description:
      "Train a single neuron with live calculus, run real 3×3 computer-vision edge filters on your own photos, watch attention arcs connect words, and tune Softmax temperature.",
    deliverable: "4 Live Labs + 3 Visual Lectures + Quiz",
    href: "./concepts.html"
  },
  {
    num: "02",
    id: "tools",
    swatchClass: "swatch-tools",
    discipline: "Using It Smartly • Prompting & Study",
    title: "Turn AI Into a Socratic Tutor (Not a Crutch)",
    description:
      "Watch lazy prompts race engineered RTCF prompts side by side, score your own prompts out of 100, and filter 15 student-vetted study tools.",
    deliverable: "Live Prompt Replay + Rubric Parser + 15 Tools",
    href: "./tools.html"
  },
  {
    num: "03",
    id: "ethics",
    swatchClass: "swatch-ethics",
    discipline: "Thinking Critically • Integrity & Bias",
    title: "Catch Hallucinations, Audit Bias & Cite Cleanly",
    description:
      "Take a red pen to fabricated AI essays, drag a dataset slider to see how 93% accuracy still hides bias, practice classroom rules, and generate MLA citations.",
    deliverable: "Red-Pen Audit + Bias Lab + TED Talk + MLA",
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
    statement: "If a chatbot gives you a formatted academic citation with a DOI link, that paper definitely exists.",
    answer: "Myth",
    studentSplitPct: 68,
    explanation:
      "LLMs stitch realistic author names, journal titles, and DOI strings together from probability patterns. Always look up every citation independently."
  },
  {
    id: "m2",
    statement: "Lowering Temperature makes a language model more predictable and less random.",
    answer: "Fact",
    studentSplitPct: 74,
    explanation:
      "Dividing logits by a smaller temperature T sharpens the softmax curve so the top-ranked token dominates."
  },
  {
    id: "m3",
    statement: "Doubling the size of a skewed historical dataset automatically fixes algorithmic bias.",
    answer: "Myth",
    studentSplitPct: 61,
    explanation:
      "More biased data simply amplifies the same skew. Fixing fairness requires subgroup audits, balanced curation, and human oversight."
  }
];

export const HomePage: React.FC = () => {
  const { state, level, loadJudgeDemo } = useProgress();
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
      {/* Open Editorial Hero + Playable Tokenizer Toy */}
      <section className="open-hero" aria-labelledby="hero-heading">
        <div>
          <span className="kicker">
            {user ? `Welcome back, ${user.name}` : "Interactive AI Field Guide • High School Edition"}
          </span>
          <h1 id="hero-heading" className="open-hero-title">
            Stop guessing how AI works.{" "}
            <span className="highlight-sweep">Break it open</span> and see the math.
          </h1>
          <p className="open-hero-copy">
            Most guides give you vague rules and buzzwords. ScholarStack lets you poke real tokenizers, train neurons with gradient descent, filter your own photos with vision kernels, and spot hidden hallucinations—free, browser-only, and built for grades 9&ndash;12.
          </p>

          <div className="action-row">
            <a href="./concepts.html" className="btn btn-primary">
              Start Module 01 <ArrowRight size={16} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn-secondary" onClick={handleQuickTour}>
              Quick Tour: Load Sample Progress
            </button>
          </div>

          <div className="hero-micro-stats">
            <span>
              <strong>Level <AnimatedNumber value={level} /></strong> ({state.xp} XP)
            </span>
            <span>
              <strong>{state.completedModules.length}/3</strong> Modules Mastered
            </span>
            <span>
              <strong>9</strong> Interactive Browser Labs
            </span>
          </div>
        </div>

        <InteractiveHeroToy />
      </section>

      {/* The Pudding-Style Sticky Scrollytelling Walkthrough */}
      <StickyScrollyGuide />

      {/* 3 Subject-Colored Learning Modules */}
      <div className="section-bar">
        <h2>Jump Into a Module</h2>
        <span className="mono-label">Zero Login Walls &bull; Progress Saved Locally</span>
      </div>

      <section className="index-list" aria-label="Learning Modules">
        {MODULES.map((mod, idx) => {
          const done = state.completedModules.includes(mod.id);
          return (
            <Reveal key={mod.id} delayMs={idx * 65}>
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
                    Inside
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "var(--text-body)", marginBottom: "0.55rem" }}>
                    {mod.deliverable}
                  </div>
                  <span className={`tag ${done ? "tag-green" : ""}`}>
                    {done ? "Mastered" : "Open"}
                  </span>
                </div>
                <div>
                  <a href={mod.href} className="btn btn-secondary btn-sm">
                    Explore <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Real-World AI Visual Gallery Band */}
      <EditorialGallery />

      {/* 3D Flip Flashcards + Quick Myth-Buster */}
      <Reveal>
        <FlashcardDeck />
      </Reveal>

      <Reveal delayMs={50}>
        <section className="myth-card" style={{ marginTop: "2.5rem" }} aria-labelledby="myth-heading">
          <div className="lab-header" style={{ marginBottom: "1rem", paddingBottom: "0.75rem" }}>
            <div>
              <span className="kicker">
                <HelpCircle size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
                Quick Gut Check ({mythIdx + 1} of {MYTH_ITEMS.length})
              </span>
              <h2 id="myth-heading" style={{ margin: "0.2rem 0 0", fontSize: "1.45rem" }}>
                Myth or Fact?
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

          <p style={{ fontSize: "1.14rem", fontWeight: 600, margin: "0 0 1rem", color: "var(--text-ink)" }}>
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
                {mythPick === myth.answer ? `Right — ${myth.answer}! ` : `Actually a ${myth.answer}. `}
              </strong>
              {myth.explanation}{" "}
              <span style={{ opacity: 0.85 }}>
                ({myth.studentSplitPct}% of high schoolers get this right.)
              </span>
            </div>
          )}
        </section>
      </Reveal>
    </>
  );
};