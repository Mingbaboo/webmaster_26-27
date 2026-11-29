import React from "react";
import { CONCEPTS_CARDS, QUIZZES } from "../data/curriculum";
import { TemperatureTokenLab } from "../components/simulations/TemperatureTokenLab";
import { QuizEngine } from "../components/QuizEngine";

export const ConceptsPage: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <span className="eyebrow">Module 01 &bull; Foundational AI Concepts</span>
        <h1>How Modern AI &amp; Language Models Work</h1>
        <p className="page-lead">
          Move past hype by inspecting the building blocks of machine learning, generalization, and transformer token prediction.
        </p>
      </header>

      <section className="grid-3" aria-label="Core AI Concept Cards">
        {CONCEPTS_CARDS.map((card) => (
          <article key={card.id} className="card">
            <div>
              <div className="card-tag">{card.tag}</div>
              <h2>{card.title}</h2>
              <p>{card.summary}</p>
            </div>
            <div>
              <div className="takeaway-box">
                <strong>Key Takeaway:</strong> {card.keyTakeaway}
              </div>
              <div className="source-meta">
                Source: {card.sourceLabel} ({card.sourceYear})
              </div>
            </div>
          </article>
        ))}
      </section>

      <TemperatureTokenLab />

      <QuizEngine
        moduleId="concepts"
        badgeId="foundations"
        title="Module 1 Knowledge Check: AI Foundations"
        questions={QUIZZES.concepts}
        nextHref="./tools.html"
        nextLabel="Continue to Module 2: Tools"
      />
    </>
  );
};