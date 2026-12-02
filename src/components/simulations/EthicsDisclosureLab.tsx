import React, { useState } from "react";
import { Check, Copy, ExternalLink, FileCheck2, Scale } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";
import { useToast } from "../../context/ToastContext";

const USE_OPTIONS = [
  "Brainstormed initial questions or counterarguments",
  "Checked outline structure against the assignment rubric",
  "Explained a tough concept or practice step before solving independently",
  "Traced a code bug without copying generated code",
  "Reviewed my finished draft for grammar and clarity"
];

export const EthicsDisclosureLab: React.FC = () => {
  const { completeLab } = useProgress();
  const { pushToast } = useToast();

  const [assignment, setAssignment] = useState<string>("AP U.S. History Argumentative Essay");
  const [toolName, setToolName] = useState<string>("ChatGPT / Gemini (Free Tier)");
  const [selectedUses, setSelectedUses] = useState<string[]>([USE_OPTIONS[0], USE_OPTIONS[1]]);
  const [humanVerification, setHumanVerification] = useState<string>(
    "I wrote all final prose myself, verified every historical date and quote against primary sources, and made all final editorial decisions."
  );
  const [copied, setCopied] = useState<boolean>(false);

  const toggleUse = (item: string) => {
    setSelectedUses((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const statement =
    selectedUses.length === 0
      ? `AI-Use Disclosure (${today}): No generative AI tools were used while researching, drafting, or revising this ${assignment}. All work is original.`
      : `AI-Use Disclosure (${today}): For this ${assignment}, I used ${toolName} solely as a study and feedback aid to: ${selectedUses
          .map((s) => s.charAt(0).toLowerCase() + s.slice(1))
          .join("; ")}. ${humanVerification.trim()}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(statement);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      const first = completeLab("disclosure-builder", "citation-pro", 25);
      pushToast(
        "Disclosure statement copied",
        first ? "Earned +25 XP for practicing transparent AI attribution." : "Ready to paste at the bottom of your assignment.",
        first ? "xp" : "success"
      );
    } catch {
      pushToast("Copy manually", "Select the statement text below and press Cmd/Ctrl+C.", "warn");
    }
  };

  return (
    <section className="editorial-section-block" aria-labelledby="disclosure-heading">
      <div className="editorial-section-head">
        <div>
          <span className="kicker">
            <FileCheck2 size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
            Assignment Transparency Tool + Washington OSPI Standards
          </span>
          <h2 id="disclosure-heading">Student AI-Use Disclosure Builder</h2>
          <p className="subline">
            Even when a teacher allows AI brainstorming or grammar checks, clear disclosure protects your academic integrity. Check what you actually used to build a paste-ready statement.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="disclosure-form-box">
          <div className="grid-2" style={{ gap: "0.85rem", marginBottom: "0.9rem" }}>
            <div>
              <label htmlFor="disc-assignment" className="field-label">
                Assignment Name
              </label>
              <input
                id="disc-assignment"
                type="text"
                value={assignment}
                onChange={(e) => setAssignment(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="disc-tool" className="field-label">
                AI Tool Used
              </label>
              <input
                id="disc-tool"
                type="text"
                value={toolName}
                onChange={(e) => setToolName(e.target.value)}
              />
            </div>
          </div>

          <fieldset style={{ border: "none", padding: 0, margin: "0 0 0.9rem" }}>
            <legend className="field-label">How did you use the tool? (Leave all unchecked for None)</legend>
            <div style={{ display: "grid", gap: "0.45rem", marginTop: "0.4rem" }}>
              {USE_OPTIONS.map((opt) => (
                <label key={opt} className="disclosure-check">
                  <input
                    type="checkbox"
                    checked={selectedUses.includes(opt)}
                    onChange={() => toggleUse(opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="disc-verify" className="field-label">
              Human Review &amp; Verification Note
            </label>
            <textarea
              id="disc-verify"
              rows={3}
              value={humanVerification}
              onChange={(e) => setHumanVerification(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: "grid", gap: "1.15rem" }}>
          <div className="disclosure-preview-box">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
              <span className="kicker">Ready-to-Paste Assignment Statement</span>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "Copied!" : "Copy Statement"}
              </button>
            </div>
            <p className="disclosure-output" aria-live="polite">
              {statement}
            </p>
          </div>

          {/* Washington State OSPI K-12 Guidance Callout */}
          <aside className="ospi-callout" aria-labelledby="ospi-heading">
            <span className="kicker">
              <Scale size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
              Washington State K&ndash;12 Guidance (OSPI)
            </span>
            <h3 id="ospi-heading" style={{ margin: "0.3rem 0 0.5rem", fontFamily: "var(--font-serif)", fontSize: "1.22rem" }}>
              The &ldquo;Human&ndash;AI&ndash;Human&rdquo; Standard
            </h3>
            <ul style={{ margin: "0 0 0.8rem", paddingLeft: "1.15rem", fontSize: "0.88rem", display: "grid", gap: "0.38rem" }}>
              <li>
                <strong>Start and end with humans:</strong> Washington OSPI recommends every school AI workflow begin with human inquiry and finish with human review, reflection, and edits.
              </li>
              <li>
                <strong>No sole reliance on AI detectors:</strong> OSPI advises schools not to rely solely on automated &ldquo;AI detection&rdquo; checkers for plagiarism rulings due to false-positive risks.
              </li>
              <li>
                <strong>Transparency in law (WA HB 1170, 2026):</strong> Washington legislation reinforces labeling AI-generated content and informing the public when interacting with AI systems.
              </li>
            </ul>
            <a
              href="https://ospi.k12.wa.us/student-success/resources-subject-area/human-centered-artificial-intelligence-schools"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Read WA OSPI Guidance <ExternalLink size={13} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};