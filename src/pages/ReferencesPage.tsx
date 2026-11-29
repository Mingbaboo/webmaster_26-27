import React from "react";
import { ExternalLink } from "lucide-react";
import { FRAMEWORK_MAPPINGS, MLA_SOURCES } from "../data/curriculum";

export const ReferencesPage: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <span className="eyebrow">Documentation &amp; Citations</span>
        <h1>References, Architecture &amp; Accessibility</h1>
        <p className="page-lead">
          Technical stack overview, national and international AI literacy framework alignment, WCAG 2.2 AA accessibility practices, and MLA works cited.
        </p>
      </header>

      <section className="grid-2">
        <article className="card">
          <div>
            <div className="card-tag">Engineering Architecture</div>
            <h2>Technical Stack &amp; Design Methods</h2>
            <p>
              ScholarStack is built from scratch as a multi-page <strong>React 18 + TypeScript</strong> web application bundled with <strong>Vite</strong>. No pre-built website templates or third-party CSS themes were used. All interactive simulations (Softmax probability math, SVG generalization curves, RTCF prompt rubric parser, and MLA citation engine) run deterministically client-side with zero external API keys or backend tracking.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Open-Source Libraries:</strong> React (MIT), Vite (MIT), TypeScript (Apache-2.0), and Lucide React icons (ISC). All educational visuals are custom inline SVGs.
            </p>
          </div>
        </article>

        <article className="card">
          <div>
            <div className="card-tag">Inclusive Design</div>
            <h2>WCAG 2.2 AA Accessibility Statement</h2>
            <p>
              Every page provides semantic HTML5 landmarks, a keyboard-accessible skip link, visible 3px focus indicators, ARIA live status announcements for quiz and lab feedback, and color palettes verified above 4.5:1 text contrast. Color is never used as the sole indicator of meaning&mdash;every policy zone, badge, and quiz result pairs color with explicit text labels and icons.
            </p>
            <p style={{ marginBottom: 0 }}>
              Layout grids adapt cleanly down to 320px viewports at 200% zoom without horizontal overflow.
            </p>
          </div>
        </article>
      </section>

      <h2 className="section-title">Curriculum Alignment to Literacy Frameworks</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ScholarStack Module</th>
              <th>UNESCO AI Competency (2024)</th>
              <th>Progression Level</th>
              <th>U.S. DOL AI Literacy (2026)</th>
              <th>Interactive Portal Artifact</th>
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

      <h2 className="section-title">Works Cited (MLA 9th Edition)</h2>
      <div className="card">
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.9rem" }}>
          {MLA_SOURCES.map((src) => (
            <li
              key={src.id}
              style={{
                paddingLeft: "1.5rem",
                textIndent: "-1.5rem",
                color: "var(--text-secondary)",
                fontSize: "0.94rem"
              }}
            >
              <span>{src.citation} </span>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent-primary)", fontWeight: 600 }}
              >
                Source Link <ExternalLink size={12} aria-hidden="true" style={{ verticalAlign: "middle" }} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};