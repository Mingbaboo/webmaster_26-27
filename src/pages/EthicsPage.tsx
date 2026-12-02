import React from "react";
import { ETHICS_CARDS, QUIZZES } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";
import { useProgress } from "../context/ProgressContext";
import { CourseRailLayout, type RailSection } from "../components/CourseRail";
import { ConceptIllustration } from "../components/ConceptIllustration";
import { GlossaryText } from "../components/GlossaryText";
import { InlineMicroCheck } from "../components/InlineMicroCheck";
import { HallucinationSpotter } from "../components/simulations/HallucinationSpotter";
import { BiasDatasetLab } from "../components/simulations/BiasDatasetLab";
import { EthicsDisclosureLab } from "../components/simulations/EthicsDisclosureLab";
import { EthicsLab } from "../components/simulations/EthicsLab";
import { VideoTheater } from "../components/VideoTheater";
import { QuizEngine } from "../components/QuizEngine";
import { Reveal } from "../components/Reveal";

export const EthicsPage: React.FC = () => {
  const { state } = useProgress();

  const sections: RailSection[] = [
    { id: "readings", label: "Integrity & Privacy Readings", kind: "reading", duration: "4 min read" },
    {
      id: "hallucination-lab",
      label: "Red-Pen Hallucination Audit",
      kind: "lab",
      duration: "Fact-Check Game",
      completed: state.completedLabs.includes("hallucination-spotter")
    },
    {
      id: "bias-lab",
      label: "Bias & Subgroup Recall Lab",
      kind: "lab",
      duration: "Fairness Math",
      completed: state.completedLabs.includes("bias-dataset-lab")
    },
    { id: "video", label: "Fighting Bias (TED Talk)", kind: "video", duration: "9 min" },
    {
      id: "disclosure-lab",
      label: "AI Disclosure & WA OSPI",
      kind: "lab",
      duration: "Statement Builder",
      completed: state.completedLabs.includes("disclosure-builder")
    },
    {
      id: "lab",
      label: "Policy Cases & MLA Builder",
      kind: "lab",
      duration: "4 Cases + Citations",
      completed: state.completedLabs.includes("ethics-lab")
    },
    {
      id: "quiz",
      label: "Module 03 Mastery Check",
      kind: "quiz",
      duration: "5 Questions",
      completed: state.completedModules.includes("ethics")
    }
  ];

  return (
    <CourseRailLayout
      moduleLabel="Module 03 • Plum Track"
      moduleTitle="Ethical AI, Bias & Citations"
      sections={sections}
    >
      <header className="page-header">
        <span className="mono-label mono-label-accent">Module 03 &bull; Integrity &amp; Governance</span>
        <h1>Academic Integrity, Data Privacy &amp; Bias</h1>
        <p className="page-lead">
          Catch hidden AI fabrications with a red pen, test how skewed training sets break fairness behind high aggregate accuracy, build an assignment disclosure statement aligned with Washington OSPI&rsquo;s Human&ndash;AI&ndash;Human guidance, and cite AI tools cleanly in MLA 9th edition.
        </p>
      </header>

      <Reveal>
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
        checkId="m3-privacy"
        badgeId="guardian"
        question="You want an AI tool to help polish a peer-review summary for your lab group. What should you do before pasting anything into a public chat?"
        options={[
          "Paste full classmate names, student IDs, and grades so the model understands the full context.",
          "Strip out all personal names, student IDs, and private school records first (anonymize the draft).",
          "Put 'confidential' at the top of the prompt so the server automatically deletes it."
        ]}
        correctIndex={1}
        explanation="Always anonymize before pasting. Writing 'confidential' inside a prompt does not change a platform's data retention or training policies."
      />

      <Reveal>
        <div id="hallucination-lab" className="anchor-offset">
          <HallucinationSpotter />
        </div>
      </Reveal>

      <Reveal delayMs={40}>
        <div id="bias-lab" className="anchor-offset">
          <BiasDatasetLab />
        </div>
      </Reveal>

      <div className="section-band">
        <Reveal>
          <div id="video" className="anchor-offset">
            <VideoTheater lesson={VIDEO_LESSONS.bias} />
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div id="disclosure-lab" className="anchor-offset">
          <EthicsDisclosureLab />
        </div>
      </Reveal>

      <Reveal>
        <div id="lab" className="anchor-offset">
          <EthicsLab />
        </div>
      </Reveal>

      <Reveal>
        <div id="quiz" className="anchor-offset">
          <QuizEngine
            moduleId="ethics"
            badgeId="guardian"
            title="Module 03 Mastery Check: Responsible AI Use"
            questions={QUIZZES.ethics}
            nextHref="./profile.html"
            nextLabel="Inspect Progress & Certificate"
          />
        </div>
      </Reveal>
    </CourseRailLayout>
  );
};