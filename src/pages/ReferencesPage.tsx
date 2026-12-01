import React from "react";
import { ArrowUpRight } from "lucide-react";
import { FRAMEWORK_MAPPINGS, MLA_SOURCES } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";

export const ReferencesPage: React.FC = () => {
  const allSources = [
    ...MLA_SOURCES,
    {
      id: VIDEO_LESSONS.transformers.id,
      citation: VIDEO_LESSONS.transformers.mlaCitation,
      url: VIDEO_LESSONS.transformers.watchUrl
    },
    {
      id: VIDEO_LESSONS.bias.id,
      citation: VIDEO_LESSONS.bias.mlaCitation,
      url: VIDEO_LESSONS.bias.watchUrl
    }
  ];

  return (
    <>
      <header className="page-header draftsman-grid">
        <span className="mono-label mono-label-accent">Documentation &amp; Bibliography</span>
        <h1>References, Editorial Architecture &amp; Standards</h1>
        <p className="page-lead">
          Design system rationale, client-side engineering stack, WCAG 2.2 AA accessibility compliance, curriculum framework alignment, and MLA 9th edition works cited.
        </p>
      </header>

      <section className="grid-2">
        <article className="flat-card">
          <div>
            <span className="mono-label mono-label-accent">Design &amp; Engineering</span>
            <h2>Multi-Theme Editorial Architecture &amp; Stack</h2>
            <p>
              ScholarStack is built as a custom multi-page <strong>React 18 + TypeScript</strong> application bundled with <strong>Vite</strong>. Each learning module carries its own WCAG-verified subject palette—<strong>Fjord Teal</strong> (Overview), <strong>Cobalt &amp; Slate</strong> (Module 01 Mechanics), <strong>Deep Pine &amp; Sage</strong> (Module 02 Workflows), and <strong>Deep Plum &amp; Ochre</strong> (Module 03 Ethics)—unified by Newsreader serif, IBM Plex Sans, IBM Plex Mono, and bespoke inline SVG artwork.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Open-Source Dependencies:</strong> React (MIT), Vite (MIT), TypeScript (Apache-2.0), and Lucide React (ISC). Curated video embeds use privacy-enhanced click-to-load facades paired with offline takeaway notes.
            </p>
          </div>
        </article>

        <article className="flat-card">
          <div>
            <span className="mono-label mono-label-accent">Inclusive Standards</span>
            <h2>WCAG 2.2 AA Accessibility</h2>
            <p>
              Every route includes semantic HTML5 landmarks, a keyboard-first skip link, high-contrast <code>2px</code> focus outlines, ARIA live status announcements for interactive labs and quizzes, and <code>prefers-reduced-motion</code> fallbacks for UI transitions and mastery stamp animations.
            </p>
            <p style={{ marginBottom: 0 }}>
              Color never conveys meaning alone: every policy tier, attention weight, quiz result, and medal pairs color with explicit labels and numeric metrics. Layouts reflow cleanly down to 320px viewports at 200% zoom.
            </p>
          </div>
        </article>
      </section>

      <div className="section-bar">
        <h2>Literacy Framework Alignment</h2>
        <span className="mono-label">UNESCO (2024) &amp; U.S. DOL (2026)</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Portal Module</th>
              <th>UNESCO Dimension (2024)</th>
              <th>Progression</th>
              <th>U.S. DOL Competency (2026)</th>
              <th>Portal Artifact</th>
            </tr>
          </thead>
          <tbody>
            {FRAMEWORK_MAPPINGS.map((row) => (
              <tr key={row.module}>
                <td>
                  <strong>{row.module}</strong>
                </td>
                <td>{row.unescoDimension}</td>
                <td>{row.unescoLevel}</td>
                <td>{row.dolCompetency}</td>
                <td>{row.portalArtifact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-bar">
        <h2>Works Cited (MLA 9th Edition)</h2>
        <span className="mono-label">{allSources.length} Verified Sources</span>
      </div>

      <div className="flat-card">
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.95rem" }}>
          {allSources.map((src) => (
            <li
              key={src.id}
              style={{
                paddingLeft: "1.5rem",
                textIndent: "-1.5rem",
                color: "var(--text-body)",
                fontSize: "0.93rem"
              }}
            >
              <span>{src.citation} </span>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--theme-accent)", fontWeight: 600 }}
              >
                Open Source <ArrowUpRight size={13} aria-hidden="true" style={{ verticalAlign: "middle" }} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};