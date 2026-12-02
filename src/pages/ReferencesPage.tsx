import React from "react";
import { ArrowUpRight } from "lucide-react";
import { FRAMEWORK_MAPPINGS, MLA_SOURCES } from "../data/curriculum";
import { VIDEO_LESSONS } from "../data/mediaAndLabs";

export const ReferencesPage: React.FC = () => {
  const videoSources = Object.values(VIDEO_LESSONS).map((v) => ({
    id: v.id,
    citation: v.mlaCitation,
    url: v.watchUrl
  }));

  const allSources = [...MLA_SOURCES, ...videoSources];

  return (
    <>
      <header className="page-header">
        <span className="mono-label mono-label-accent">Documentation &amp; Bibliography</span>
        <h1>References, Architecture &amp; Standards</h1>
        <p className="page-lead">
          Design system rationale, client-side engineering stack, WCAG 2.2 AA accessibility compliance, curriculum framework alignment, and MLA 9th edition works cited.
        </p>
      </header>

      <section className="grid-2">
        <article className="flat-card">
          <div>
            <span className="mono-label mono-label-accent">Design &amp; Engineering</span>
            <h2>Editorial Architecture &amp; Interactive Stack</h2>
            <p>
              ScholarStack is built from scratch as a multi-page <strong>React 18 + TypeScript</strong> web application bundled with <strong>Vite</strong>. Each learning module carries a distinct, WCAG-verified subject palette—<strong>Lagoon Teal</strong> (Overview), <strong>Cobalt</strong> (Module 01 Mechanics), <strong>Emerald</strong> (Module 02 Workflows), and <strong>Plum</strong> (Module 03 Ethics)—grounded on warm coastal parchment with custom SVG diagrams, HTML5 <code>&lt;canvas&gt;</code> computer vision processing, and interactive vector geometry.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Open-Source Dependencies:</strong> React (MIT), Vite (MIT), TypeScript (Apache-2.0), and Lucide React (ISC). All 5 curated video lectures use privacy-enhanced click-to-load embeds paired with offline takeaways.
            </p>
          </div>
        </article>

        <article className="flat-card">
          <div>
            <span className="mono-label mono-label-accent">Inclusive Standards</span>
            <h2>WCAG 2.2 AA Accessibility</h2>
            <p>
              Every route includes semantic HTML5 landmarks, a keyboard-first skip link, live display controls (112% text scaling, high-contrast borders, and reduced-motion override), ARIA live regions across all labs and quizzes, and focus-accessible inline glossary definitions.
            </p>
            <p style={{ marginBottom: 0 }}>
              Color never communicates meaning alone: every policy tier, cosine similarity bar, attention weight, and mastery medal pairs color with explicit text labels and numeric metrics. Layouts reflow cleanly down to 320px viewports.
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
                fontSize: "0.95rem"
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