import React from "react";
import { ETHICS_CARDS, QUIZZES } from "../data/curriculum";
import { EthicsLab } from "../components/simulations/EthicsLab";
import { QuizEngine } from "../components/QuizEngine";

export const EthicsPage: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <span className="mono-label mono-label-accent">Module 03 // Integrity &amp; Governance</span>
        <h1>Academic Integrity, Data Privacy &amp; Bias</h1>
        <p className="page-lead">
          Draw a clean line between legitimate learning assistance and authorship violations, safeguard student data, and document AI tools accurately in MLA style.
        </p>
      </header>

      <section className="almanac-grid" aria-label="Ethics Readings">
        {ETHICS_CARDS.map((card, idx) => (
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
   ``             <strong>Core Principle:</strong> {card.keyTakeaway}
              </div>
              <div className="source-footnote">
                Ref: {card.sourceLabel} ({card.sourceYear})
              </div>
            </div>
          </article>
        ))}
      </section>

      <EthicsLab />

      <QuizEngine
        moduleId="ethics"
        badgeId="guardian"
        title="Module 03 Mastery Check: Responsible AI Use"
        questions={QUIZZES.ethics}
        nextHref="./profile.html"
        nextLabel="Inspect Progress Dossier"
      />
    </>
  );
};