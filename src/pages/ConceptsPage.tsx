import React from "react";
import { CONCEPTS_CARDS, QUIZZES } from "../data/curriculum";
import { TemperatureTokenLab } from "../components/simulations/TemperatureTokenLab";
import { QuizEngine } from "../components/QuizEngine";

export const ConceptsPage: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <span className="mono-label mono-label-accent">Module 01 // Foundations &amp; Mechanics</span>
        <h1>How Modern AI &amp; Language Models Work</h1>
        <p className="page-lead">
          Move past buzzwords by examining the hierarchy of machine learning, why complex models overfit noisy training sets, and how transformers compute next-token probabilities.
        </p>
      </header>

      <section className="almanac-grid" aria-label="Foundational Readings">
        {CONCEPTS_CARDS.map((card, idx) => (
          <article key={card.id} className="almanac-col">
            <div>
              <span className="mono-label">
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
          </article>
        ))}
      </section>

      <TemperatureTokenLab />

      <QuizEngine
        moduleId="concepts"
        badgeId="foundations"
        title="Module 01 Mastery Check: AI Foundations"
        questions={QUIZZES.concepts}
        nextHref="./tools.html"
        nextLabel="Next: Module 02 — Tools"
      />
    </>
  );
};