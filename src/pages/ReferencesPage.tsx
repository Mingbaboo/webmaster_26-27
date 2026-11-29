import React from "react";
import { ArrowUpRight } from "lucide-react";
import { FRAMEWORK_MAPPINGS, MLA_SOURCES } from "../data/curriculum";

export const ReferencesPage: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <span className="mono-label mono-label-accent">Documentation &amp; Bibliography</span>
        <h1>References, Editorial Architecture &amp; Standards</h1>
        <p className="page-lead">
          Design rationale, client-side engineering stack, WCAG 2.2 AA accessibility compliance, curriculum framework mapping, and MLA 9th edition works cited.
        </p>
      </header>

      <section className="grid-2">
        <article className="flat-card">
          <div>
            <span className="mono-label">Design &amp; Engineering</span>
            <h2>Editorial System &amp; Technical Stack</h2>
            <p>
              ScholarStack is built as a custom multi-page <strong>React 18 + TypeScript</strong> application compiled via <strong>Vite</strong>. Rather than adopting generic template frameworks or decorative gradients, the visual hierarchy follows an academic monograph grid: warm archival paper (<code>#F6F3EC</code>), carbon ink typography (<strong>Newsreader</strong> serif paired with <strong>IBM Plex Sans</strong> and <strong>IBM Plex Mono</strong>), crisp hairline dividers, and deep forest green / vermilion semantic accents.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Open-Source Dependencies:</strong> React (MIT), Vite (MIT), TypeScript (Apache-2.0), and Lucide React (ISC). All mathematical charts and simulations are rendered locally via custom TypeScript and inline SVG.
            </p>
          </div>
        </article>

        <article className="flat-card">
          <div>
            <span className="mono-label">Inclusive Standards</span>
            <h2>WCAG 2.2 AA Accessibility</h2>
            <p>
              Every route includes semantic HTML5 landmarks, a keyboard-first skip link, high-contrast <code>2px</code> vermilion focus outlines, ARIA live status regions for interactive labs and quizzes, and text contrast ratios exceeding 7:1 across primary content.
            </p>
            <p style={{ marginBottom: 0 }}>
              Color never communicates meaning alone: every traffic-light policy tier, quiz grade, and mastery badge pairs color with explicit text labels and structural borders. Responsive grids reflow cleanly down to 320px viewports at 200% zoom.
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
        <span className="mono-label">{MLA_SOURCES.length} Verified Sources</span>
      </div>

      <div className="flat-card">
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.95rem" }}>
          {MLA_SOURCES.map((src) => (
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
                style={{ color: "var(--accent-forest)", fontWeight: 600 }}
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