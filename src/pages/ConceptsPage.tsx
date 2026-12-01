import React from "react";
import { CONCEPTS_CARDS, QUIZZES } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";
import { ConceptIllustration } from "../components/ConceptIllustration";
import { AiTimelineStrip } from "../components/simulations/AiTimelineStrip";
import { AttentionVisualizer } from "../components/simulations/AttentionVisualizer";
import { NeuralNetSandbox } from "../components/simulations/NeuralNetSandbox";
import { TemperatureTokenLab } from "../components/simulations/TemperatureTokenLab";
import { VideoTheater } from "../components/VideoTheater";
import { QuizEngine } from "../components/QuizEngine";
import { Reveal } from "../components/Reveal";

export const ConceptsPage: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <span className="mono-label mono-label-accent">Module 01 &bull; Cobalt Track &bull; Foundations &amp; Mechanics</span>
        <h1>How Modern AI &amp; Language Models Work</h1>
        <p className="page-lead">
          Move past buzzwords by inspecting the hierarchy of machine learning, training a live artificial neuron, visualizing self-attention arcs, and testing Softmax temperature math.
        </p>
        <nav className="jump-bar" aria-label="Module 01 Sections">
          <a href="#readings">1. Visual Readings</a>
          <a href="#timeline">2. History Scrubber</a>
          <a href="#neural-lab">3. Neuron Sandbox</a>
          <a href="#attention">4. Attention Visualizer</a>
          <a href="#video">5. Visual Lecture</a>
          <a href="#lab">6. Softmax &amp; Fit</a>
          <a href="#quiz">7. Mastery Check</a>
        </nav>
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
                  <p>{card.summary}</p>
                </div>
                <div>
                  <div className="takeaway-rule">
                    <strong>Core Principle:</strong> {card.keyTakeaway}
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

      <div className="section-band">
        <Reveal>
          <div id="attention" className="anchor-offset">
            <AttentionVisualizer />
          </div>
        </Reveal>
        <Reveal delayMs={40}>
          <div id="video" className="anchor-offset">
            <VideoTheater lesson={VIDEO_LESSONS.transformers} />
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
            title="Module 1 Mastery Check: AI Foundations"
            questions={QUIZZES.concepts}
            nextHref="./tools.html"
            nextLabel="Next: Module 2 — Tools"
          />
        </div>
      </Reveal>
    </>
  );
};