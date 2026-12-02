import React, { useMemo, useState } from "react";
import { Bookmark } from "lucide-react";
import { QUIZZES, TOOL_DIRECTORY, TOOLS_CARDS } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";
import { useProgress } from "../context/ProgressContext";
import { useToast } from "../context/ToastContext";
import { CourseRailLayout, type RailSection } from "../components/CourseRail";
import { ConceptIllustration } from "../components/ConceptIllustration";
import { GlossaryText } from "../components/GlossaryText";
import { InlineMicroCheck } from "../components/InlineMicroCheck";
import { PromptDiffTheater } from "../components/simulations/PromptDiffTheater";
import { PromptUpgraderLab } from "../components/simulations/PromptUpgraderLab";
import { VideoTheater } from "../components/VideoTheater";
import { QuizEngine } from "../components/QuizEngine";
import { Reveal } from "../components/Reveal";
import type { ToolCategory } from "../types/schema";

const CATEGORIES: ("All" | ToolCategory)[] = [
  "All",
  "Research",
  "STEM & Math",
  "Coding",
  "Writing & Study",
  "Visual & Audio"
];

export const ToolsPage: React.FC = () => {
  const { state, toggleSavedTool } = useProgress();
  const { pushToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<"All" | ToolCategory>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const sections: RailSection[] = [
    { id: "readings", label: "Prompting & RAG Readings", kind: "reading", duration: "4 min read" },
    { id: "diff-theater", label: "Lazy vs. Socratic Replay", kind: "lab", duration: "Live Typing Diff" },
    {
      id: "lab",
      label: "RTCF Prompt Scorer",
      kind: "lab",
      duration: "100-Pt Parser",
      completed: state.completedLabs.includes("prompt-upgrader")
    },
    { id: "video", label: "How Models Learn (Video)", kind: "video", duration: "21 min" },
    { id: "directory", label: "15 Vetted Student Tools", kind: "reading", duration: "Filterable Index" },
    {
      id: "quiz",
      label: "Module 02 Mastery Check",
      kind: "quiz",
      duration: "5 Questions",
      completed: state.completedModules.includes("tools")
    }
  ];

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOL_DIRECTORY.filter((tool) => {
      const catMatch = selectedCategory === "All" || tool.category === selectedCategory;
      const textMatch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.bestFor.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <CourseRailLayout
      moduleLabel="Module 02 • Emerald Track"
      moduleTitle="Structured Prompting & Tools"
      sections={sections}
    >
      <header className="page-header">
        <span className="mono-label mono-label-accent">Module 02 &bull; Applied Study Workflows</span>
        <h1>Structured Prompting &amp; Vetted Student Tools</h1>
        <p className="page-lead">
          Turn vague questions into disciplined Socratic study sessions with RTCF, ground answers in your own notes via RAG, and build your bookmarked student toolkit.
        </p>
      </header>

      <Reveal>
        <section id="readings" className="almanac-grid anchor-offset" aria-label="Workflow Readings">
          {TOOLS_CARDS.map((card, idx) => (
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
        checkId="m2-rag"
        badgeId="practitioner"
        question="You need to review your teacher's specific AP Chemistry lab rubric without getting generic internet guesses. Which workflow works best?"
        options={[
          "Raise the chatbot's temperature so it thinks more creatively about lab rubrics.",
          "Paste or upload your teacher's exact rubric text and ask the model to quote only from that document (RAG).",
          "Ask the chatbot to guess based on what most high schools grade."
        ]}
        correctIndex={1}
        explanation="Supplying your exact source document grounds the model (RAG), keeping every answer traceable to your teacher's actual instructions."
      />

      <Reveal>
        <div id="diff-theater" className="anchor-offset">
          <PromptDiffTheater />
        </div>
      </Reveal>

      <div className="section-band">
        <Reveal>
          <div id="lab" className="anchor-offset">
            <PromptUpgraderLab />
          </div>
        </Reveal>
        <Reveal delayMs={40}>
          <div id="video" className="anchor-offset">
            <VideoTheater lesson={VIDEO_LESSONS.gradient} />
          </div>
        </Reveal>
      </div>

      <Reveal>
        <section id="directory" className="lab-panel anchor-offset" aria-labelledby="directory-heading">
          <div className="lab-header">
            <div>
              <span className="mono-label mono-label-accent">
                Curated Reference Index &bull; {filteredTools.length} Entries
              </span>
              <h2 id="directory-heading">Vetted High School AI &amp; Study Directory</h2>
            </div>
            <div style={{ minWidth: "250px" }}>
              <label htmlFor="tool-search" className="field-label">
                Filter by Keyword
              </label>
              <input
                id="tool-search"
                type="text"
                placeholder="e.g., calculus, citations, python..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="tab-row" style={{ marginBottom: "1.4rem", display: "inline-flex" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className="tab-btn"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredTools.length === 0 ? (
            <p className="mono-label">
              No tools matched that filter. Clear the search box to view all 15 entries.
            </p>
          ) : (
            <div className="grid-3">
              {filteredTools.map((tool) => {
                const saved = state.savedToolIds.includes(tool.id);
                return (
                  <article key={tool.id} className="flat-card">
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
                        <span className="tag tag-theme">{tool.category}</span>
                        <span className="mono-label">{tool.costTier}</span>
                      </div>
                      <h3>{tool.name}</h3>
                      <p>
                        <strong>Best use:</strong> {tool.bestFor}
                      </p>
                      <p style={{ fontSize: "0.85rem", color: "var(--accent-ochre)" }}>
                        <strong>Caution:</strong> {tool.caution}
                      </p>
                    </div>
                    <div className="card-footer">
                      <span className="mono-label">Audited {tool.lastChecked}</span>
                      <button
                        type="button"
                        className={`btn btn-sm ${saved ? "btn-primary" : "btn-secondary"}`}
                        onClick={() => {
                          toggleSavedTool(tool.id);
                          pushToast(
                            saved ? `Removed ${tool.name}` : `Bookmarked ${tool.name}`,
                            saved ? "Removed from your study stack." : "Saved to My Progress.",
                            "info"
                          );
                        }}
                      >
                        <Bookmark size={13} aria-hidden="true" />
                        {saved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </Reveal>

      <Reveal>
        <div id="quiz" className="anchor-offset">
          <QuizEngine
            moduleId="tools"
            badgeId="practitioner"
            title="Module 02 Mastery Check: Practical Workflows"
            questions={QUIZZES.tools}
            nextHref="./ethics.html"
            nextLabel="Next: Module 03 — Ethical AI"
          />
        </div>
      </Reveal>
    </CourseRailLayout>
  );
};