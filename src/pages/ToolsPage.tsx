import React, { useMemo, useState } from "react";
import { Bookmark } from "lucide-react";
import { QUIZZES, TOOL_DIRECTORY, TOOLS_CARDS } from "../data/curriculum";
import { ConceptIllustration } from "../components/ConceptIllustration";
import { PromptUpgraderLab } from "../components/simulations/PromptUpgraderLab";
import { QuizEngine } from "../components/QuizEngine";
import { useProgress } from "../context/ProgressContext";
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
  const [selectedCategory, setSelectedCategory] = useState<"All" | ToolCategory>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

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
    <>
      <header className="page-header draftsman-grid">
        <span className="mono-label mono-label-accent">Module 02 // Pine Track &bull; Applied Study Workflows</span>
        <h1>Structured Prompting &amp; Vetted Student Tools</h1>
        <p className="page-lead">
          Turn ambiguous queries into disciplined study prompts using RTCF, pair language models with deterministic verification tools, and bookmark vetted high school resources.
        </p>
        <nav className="jump-bar" aria-label="Module 02 Sections">
          <a href="#readings">01. Visual Readings</a>
          <a href="#lab">02. RTCF Prompt Parser</a>
          <a href="#directory">03. Tool Directory (15)</a>
          <a href="#quiz">04. Mastery Check</a>
        </nav>
      </header>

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
        <div id="lab" className="anchor-offset">
          <PromptUpgraderLab />
        </div>
      </div>

      <section id="directory" className="lab-panel anchor-offset" aria-labelledby="directory-heading">
        <div className="lab-header">
          <div>
            <span className="mono-label mono-label-accent">Curated Reference Index &bull; {filteredTools.length} Entries</span>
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
          <p className="mono-label">No tools matched that filter. Clear the search box to view all 15 entries.</p>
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
                      onClick={() => toggleSavedTool(tool.id)}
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
    </>
  );
};