import React from "react";
import { CONCEPTS_CARDS, QUIZZES } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";
import { ConceptIllustration } from "../components/ConceptIllustration";
import { AiTimelineStrip } from "../components/simulations/AiTimelineStrip";
import { AttentionVisualizer } from "../components/simulations/AttentionVisualizer";
import { TemperatureTokenLab } from "../components/simulations/TemperatureTokenLab";
import { VideoTheater } from "../components/VideoTheater";
import { QuizEngine } from "../components/QuizEngine";

export const ConceptsPage: React.FC = () => {
  return (
    <>
      <header className="page-header draftsman-grid">
        <span className="mono-label mono-label-accent">Module 01 // Cobalt Track &bull; Foundations &amp; Mechanics</span>
        <h1>How Modern AI &amp; Language Models Work</h1>
        <p className="page-lead">
          Move past buzzwords by inspecting the hierarchy of machine learning, scrubbing key historical breakthroughs, visualizing self-attention arcs, and testing Softmax temperature math live.
        </p>
        <nav className="jump-bar" aria-label="Module 01 Sections">
          <a href="#readings">01. Visual Readings</a>
          <a href="#timeline">02. History Scrubber</a>
          <a href="#attention">03. Attention Visualizer</a>
          <a href="#video">04. Visual Lecture</a>
          <a href="#lab">05. Softmax &amp; Fit Lab</a>
          <a href="#quiz">06. Mastery Check</a>
        </nav>
      </header>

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

      <div id="timeline" className="anchor-offset">
        <AiTimelineStrip />
      </div>

      <div className="section-band">
        <div id="attention" className="anchor-offset">
          <AttentionVisualizer />
        </div>
        <div id="video" className="anchor-offset">
          <VideoTheater lesson={VIDEO_LESSONS.transformers} />
        </div>
      </div>

      <div id="lab" className="anchor-offset">
        <TemperatureTokenLab />
      </div>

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
    </>
  );
};