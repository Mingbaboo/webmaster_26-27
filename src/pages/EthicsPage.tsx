import React from "react";
import { ETHICS_CARDS, QUIZZES } from "../data/curriculum";
import { EthicsLab } from "../components/simulations/EthicsLab";
import { QuizEngine } from "../components/QuizEngine";

export const EthicsPage: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <span className="eyebrow">Module 03 &bull; Ethical AI &amp; Integrity</span>
        <h1>Navigating Academic Integrity, Bias &amp; Privacy</h1>
        <p className="page-lead">
          Learn where legitimate study support ends and academic dishonesty begins, protect student privacy, and cite AI assistance transparently.
        </p>
      </header>

      <section className="grid-3" aria-label="Ethical AI Concept Cards">
        {ETHICS_CARDS.map((card) => (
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

      <EthicsLab />

      <QuizEngine
        moduleId="ethics"
        badgeId="guardian"
        title="Module 3 Knowledge Check: Responsible AI Use"
        questions={QUIZZES.ethics}
        nextHref="./profile.html"
        nextLabel="View My Progress Dashboard"
      />
    </>
  );
};