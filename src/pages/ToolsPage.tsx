import React, { useMemo, useState } from "react";
import { Bookmark, Search } from "lucide-react";
import { QUIZZES, TOOL_DIRECTORY, TOOLS_CARDS } from "../data/curriculum";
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
      <header className="page-header">
        <span className="eyebrow">Module 02 &bull; Practical AI Tools &amp; Techniques</span>
        <h1>Structured Prompting &amp; Vetted Study Tools</h1>
        <p className="page-lead">
          Design high-clarity prompts using RTCF, pair generative models with deterministic verification tools, and bookmark vetted study resources.
        </p>
      </header>

      <section className="grid-3" aria-label="Practical Workflow Concept Cards">
        {TOOLS_CARDS.map((card) => (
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

      <PromptUpgraderLab />

      <section className="lab-panel" aria-labelledby="directory-heading">
        <div className="lab-header">
          <div>
            <span className="card-tag">Curated Directory &bull; {filteredTools.length} Shown</span>
            <h2 id="directory-heading" style={{ margin: 0 }}>
              Vetted High School AI &amp; Study Tool Directory
            </h2>
          </div>
          <div style={{ position: "relative", minWidth: "240px" }}>
            <label htmlFor="tool-search" className="skip-link">
              Search tools
            </label>
            <input
              id="tool-search"
              type="text"
              placeholder="Search by subject or tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="tab-row" style={{ marginBottom: "1.25rem" }}>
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
          <p style={{ color: "var(--text-muted)" }}>
            <Search size={15} aria-hidden="true" /> No tools match that filter. Try clearing your search query.
          </p>
        ) : (
          <div className="grid-3">
            {filteredTools.map((tool) => {
              const saved = state.savedToolIds.includes(tool.id);
              return (
                <article key={tool.id} className="card">
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.4rem" }}>
                      <span className="pill pill-blue">{tool.category}</span>
                      <span className="pill">{tool.costTier}</span>
                    </div>
                    <h3>{tool.name}</h3>
                    <p>
                      <strong>Best for:</strong> {tool.bestFor}
                    </p>
                    <p style={{ fontSize: "0.86rem", color: "var(--status-amber)" }}>
                      <strong>Watch out:</strong> {tool.caution}
                    </p>
                  </div>
                  <div className="card-footer">
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      Checked: {tool.lastChecked}
                    </span>
                    <button
                      type="button"
                      className={`btn btn-sm ${saved ? "btn-teal" : "btn-secondary"}`}
                      onClick={() => toggleSavedTool(tool.id)}
                    >
                      <Bookmark size={14} aria-hidden="true" />
                      {saved ? "Saved" : "Save Tool"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <QuizEngine
        moduleId="tools"
        badgeId="practitioner"
        title="Module 2 Knowledge Check: Practical AI Workflows"
        questions={QUIZZES.tools}
        nextHref="./ethics.html"
        nextLabel="Continue to Module 3: Ethical AI"
      />
    </>
  );
};