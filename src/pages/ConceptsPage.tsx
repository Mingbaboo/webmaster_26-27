import React from "react";
import { CONCEPTS_CARDS, QUIZZES } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";
import { useProgress } from "../context/ProgressContext";
import { CourseRailLayout, type RailSection } from "../components/CourseRail";
import { ConceptIllustration } from "../components/ConceptIllustration";
import { GlossaryText } from "../components/GlossaryText";
import { InlineMicroCheck } from "../components/InlineMicroCheck";
import { AiTimelineStrip } from "../components/simulations/AiTimelineStrip";
import { NeuralNetSandbox } from "../components/simulations/NeuralNetSandbox";
import { EmbeddingCompassLab } from "../components/simulations/EmbeddingCompassLab";
import { VisionKernelLab } from "../components/simulations/VisionKernelLab";
import { AttentionVisualizer } from "../components/simulations/AttentionVisualizer";
import { TemperatureTokenLab } from "../components/simulations/TemperatureTokenLab";
import { VideoTheater } from "../components/VideoTheater";
import { QuizEngine } from "../components/QuizEngine";
import { Reveal } from "../components/Reveal";

export const ConceptsPage: React.FC = () => {
  const { state } = useProgress();

  const sections: RailSection[] = [
    { id: "readings", label: "Core Visual Readings", kind: "reading", duration: "4 min read" },
    { id: "timeline", label: "1950–2026 History Scrubber", kind: "reading", duration: "2 min" },
    {
      id: "neural-lab",
      label: "Neuron & Gradient Descent",
      kind: "lab",
      duration: "Interactive Lab",
      completed: state.completedLabs.includes("neural-sandbox")
    },
    {
      id: "embedding-lab",
      label: "2D Embedding Compass",
      kind: "lab",
      duration: "Draggable Vector Lab",
      completed: state.completedLabs.includes("embedding-compass")
    },
    {
      id: "vision-lab",
      label: "Computer Vision Kernels",
      kind: "lab",
      duration: "Canvas Photo Lab",
      completed: state.completedLabs.includes("vision-kernel-lab")
    },
    {
      id: "attention",
      label: "Transformer Attention Arcs",
      kind: "lab",
      duration: "Visualizer",
      completed: state.completedLabs.includes("attention-lab")
    },
    { id: "video", label: "3Blue1Brown Visual Lectures", kind: "video", duration: "3 Videos" },
    {
      id: "lab",
      label: "Softmax & Overfitting Lab",
      kind: "lab",
      duration: "Math Sandbox",
      completed: state.completedLabs.includes("temperature-lab")
    },
    {
      id: "quiz",
      label: "Module 01 Mastery Check",
      kind: "quiz",
      duration: "5 Questions",
      completed: state.completedModules.includes("concepts")
    }
  ];

  return (
    <CourseRailLayout
      moduleLabel="Module 01 • Cobalt Track"
      moduleTitle="How AI & Language Models Work"
      sections={sections}
    >
      <header className="page-header">
        <span className="mono-label mono-label-accent">Module 01 &bull; Foundations &amp; Mechanics</span>
        <h1>How Modern AI &amp; Language Models Work</h1>
        <p className="page-lead">
          Hover or tap dotted terms for instant plain-English definitions, then test live neurons, word-vector geometry, computer-vision filters, and Softmax probabilities.
        </p>
      </header>

      <Reveal>
        <section id="readings" className="almanac-grid anchor-offset" aria-label="Foundational Readings">
          {CONCEPTS_CARDS.map((card, idx) => (
            <article key={card.id} className="almanac-col">
              <ConceptIllustration id={card.id} />
              <div className="almanac-body">
                <div>
                  <span className="mono-label mono-label-accent">
                    0{idx + 1} &mdash; {card.tag}
                  </span>
                  <h2>{card.title}</h2>
                  <p>
                    <GlossaryText text={card.summary} />
                  </p>
                </div>
                <div>
                  <div className="takeaway-rule">
                    <strong>Core Principle:</strong> <GlossaryText text={card.keyTakeaway} />
                  </div>
                  <div className="source-footnote">
                    Ref: {card.sourceLabel} ({card.sourceYear})
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </Reveal>

      <InlineMicroCheck
        checkId="m1-overfit"
        badgeId="foundations"
        question="A student's image classifier gets 99.4% accuracy on training photos from one lab room, but only 61% on new outdoor photos. What happened?"
        options={[
          "Underfitting — the model had too few parameters to learn any pattern.",
          "Overfitting — the model memorized lighting and background noise instead of general shapes.",
          "Temperature was set too low during image training."
        ]}
        correctIndex={1}
        explanation="Classic overfitting: high training accuracy paired with a steep drop on unseen test data means the model memorized room-specific quirks rather than general features."
      />

      <Reveal delayMs={40}>
        <div id="timeline" className="anchor-offset">
          <AiTimelineStrip />
        </div>
      </Reveal>

      <Reveal delayMs={40}>
        <div id="neural-lab" className="anchor-offset">
          <NeuralNetSandbox />
        </div>
      </Reveal>

      <Reveal delayMs={40}>
        <div id="embedding-lab" className="anchor-offset">
          <EmbeddingCompassLab />
        </div>
      </Reveal>

      <Reveal delayMs={40}>
        <div id="vision-lab" className="anchor-offset">
          <VisionKernelLab />
        </div>
      </Reveal>

      <div className="section-band">
        <Reveal>
          <div id="attention" className="anchor-offset">
            <AttentionVisualizer />
          </div>
        </Reveal>
        <Reveal delayMs={40}>
          <div id="video" className="anchor-offset">
            <VideoTheater
              lessons={[
                VIDEO_LESSONS.neuralnet,
                VIDEO_LESSONS.transformers,
                VIDEO_LESSONS.attention
              ]}
            />
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div id="lab" className="anchor-offset">
          <TemperatureTokenLab />
        </div>
      </Reveal>

      <Reveal>
        <div id="quiz" className="anchor-offset">
          <QuizEngine
            moduleId="concepts"
            badgeId="foundations"
            title="Module 01 Mastery Check: AI Foundations"
            questions={QUIZZES.concepts}
            nextHref="./tools.html"
            nextLabel="Next: Module 02 — Tools"
          />
        </div>
      </Reveal>
    </CourseRailLayout>
  );
};