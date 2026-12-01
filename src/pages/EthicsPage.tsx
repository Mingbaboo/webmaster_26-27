import React from "react";
import { ETHICS_CARDS, QUIZZES } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";
import { ConceptIllustration } from "../components/ConceptIllustration";
import { EthicsLab } from "../components/simulations/EthicsLab";
import { VideoTheater } from "../components/VideoTheater";
import { QuizEngine } from "../components/QuizEngine";

export const EthicsPage: React.FC = () => {
  return (
    <>
      <header className="page-header draftsman-grid">
        <span className="mono-label mono-label-accent">Module 03 // Plum Track &bull; Integrity &amp; Governance</span>
        <h1>Academic Integrity, Data Privacy &amp; Bias</h1>
        <p className="page-lead">
          Draw a clean line between legitimate learning assistance and authorship violations, examine real-world algorithmic bias, safeguard student data, and document AI tools accurately in MLA style.
        </p>
        <nav className="jump-bar" aria-label="Module 03 Sections">
          <a href="#readings">01. Visual Readings</a>
          <a href="#video">02. Bias Case Study</a>
          <a href="#lab">03. Policy &amp; MLA Studio</a>
          <a href="#quiz">04. Mastery Check</a>
        </nav>
      </header>

      <section id="readings" className="almanac-grid anchor-offset" aria-label="Ethics Readings">
        {ETHICS_CARDS.map((card, idx) => (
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

      <div className="section-band">
        <div id="video" className="anchor-offset">
          <VideoTheater lesson={VIDEO_LESSONS.bias} />
        </div>
      </div>

      <div id="lab" className="anchor-offset">
        <EthicsLab />
      </div>

      <div id="quiz" className="anchor-offset">
        <QuizEngine
          moduleId="ethics"
          badgeId="guardian"
          title="Module 03 Mastery Check: Responsible AI Use"
          questions={QUIZZES.ethics}
          nextHref="./profile.html"
          nextLabel="Inspect Progress Dossier"
        />
      </div>
    </>
  );
};