import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { ETHICS_SCENARIOS } from "../../data/curriculum";
import { useProgress } from "../../context/ProgressContext";
import type { PolicyZone } from "../../types/schema";

const ZONE_META: Record<PolicyZone, { label: string; tagClass: string; desc: string }> = {
  green: {
    label: "Green — Safe Support",
    tagClass: "tag-green",
    desc: "Active recall, concept clarification, and ungraded feedback where authorship remains yours."
  },
  yellow: {
    label: "Yellow — Conditional",
    tagClass: "tag-amber",
    desc: "Allowed only when explicitly permitted by the syllabus (e.g., debugging or brainstorming) with disclosure."
  },
  red: {
    label: "Red — Prohibited",
    tagClass: "tag-red",
    desc: "Substituting AI output for graded synthesis, bypassing explicit bans, or exposing private student data."
  }
};

export const EthicsLab: React.FC = () => {
  const { completeLab } = useProgress();
  const [activeTab, setActiveTab] = useState<"scenarios" | "citation">("scenarios");
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [pickedZone, setPickedZone] = useState<PolicyZone | null>(null);
  const [xpNotice, setXpNotice] = useState<string>("");

  const [promptDesc, setPromptDesc] = useState<string>(
    "Explain the difference between overfitting and underfitting with two high school examples"
  );
  const [toolName, setToolName] = useState<string>("Gemini");
  const [versionText, setVersionText] = useState<string>("2.5 version");
  const [companyName, setCompanyName] = useState<string>("Google");
  const [accessDate, setAccessDate] = useState<string>("28 Nov. 2026");
  const [toolUrl, setToolUrl] = useState<string>("https://gemini.google.com");
  const [copied, setCopied] = useState<boolean>(false);

  const scenario = ETHICS_SCENARIOS[scenarioIdx];

  const handleZonePick = (zone: PolicyZone) => {
    setPickedZone(zone);
    if (zone === scenario.correctZone) {
      const first = completeLab("ethics-lab", "citation-pro", 35);
      if (first) {
        setXpNotice("Lab Badge Unlocked: Integrity & Citation Pro (+35 XP).");
      }
    }
  };

  const mlaCitation = `"${promptDesc.trim()}" prompt. ${toolName.trim()}, ${versionText.trim()}, ${companyName.trim()}, ${accessDate.trim()}, ${toolUrl.trim()}.`;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(mlaCitation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
    const first = completeLab("ethics-lab", "citation-pro", 35);
    if (first) {
      setXpNotice("Lab Badge Unlocked: Integrity & Citation Pro (+35 XP).");
    }
  };

  return (
    <section className="lab-panel" aria-labelledby="lab3-title">
      <div className="lab-header">
        <div>
          <span className="mono-label">Interactive Instrument 03 // Policy &amp; Attribution</span>
          <h2 id="lab3-title">Classroom Dilemma Simulator &amp; MLA Citation Builder</h2>
        </div>
        <div className="tab-row">
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activeTab === "scenarios"}
            onClick={() => setActiveTab("scenarios")}
          >
            4-Case Simulator
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activeTab === "citation"}
            onClick={() => setActiveTab("citation")}
          >
            MLA 9th Ed. Builder
          </button>
        </div>
      </div>

      {xpNotice && (
        <div className="banner banner-success" role="status" aria-live="polite">
          {xpNotice}
        </div>
      )}

      {activeTab === "scenarios" ? (
        <div>
          <div className="grid-3" style={{ marginBottom: "1.4rem" }}>
            {(["green", "yellow", "red"] as PolicyZone[]).map((z) => (
              <div key={z} className="flat-card" style={{ padding: "1rem" }}>
                <span className={`tag ${ZONE_META[z].tagClass}`} style={{ alignSelf: "flex-start" }}>
                  {ZONE_META[z].label}
                </span>
                <p style={{ margin: "0.6rem 0 0", fontSize: "0.86rem" }}>{ZONE_META[z].desc}</p>
              </div>
            ))}
          </div>

          <div className="tab-row" style={{ display: "inline-flex", marginBottom: "1rem" }}>
            {ETHICS_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                className="tab-btn"
                aria-pressed={idx === scenarioIdx}
                onClick={() => {
                  setScenarioIdx(idx);
                  setPickedZone(null);
                }}
              >
                Case 0{idx + 1}: {sc.subject}
              </button>
            ))}
          </div>

          <div className="flat-card" style={{ background: "var(--bg-paper)" }}>
            <span className="mono-label">{scenario.subject} Policy Case</span>
            <h3>{scenario.title}</h3>
            <p style={{ color: "var(--text-ink)", fontSize: "0.98rem" }}>{scenario.situation}</p>

            <div className="action-row">
              {(["green", "yellow", "red"] as PolicyZone[]).map((zone) => (
                <button
                  key={zone}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleZonePick(zone)}
                >
                  Classify: {zone.toUpperCase()}
                </button>
              ))}
            </div>

            {pickedZone && (
              <div
                className={`quiz-feedback ${pickedZone === scenario.correctZone ? "ok" : "bad"}`}
                style={{ marginTop: "1rem" }}
                role="status"
                aria-live="polite"
              >
                <strong>
                  {pickedZone === scenario.correctZone
                    ? `Correct (${scenario.correctZone.toUpperCase()}): `
                    : `Recommended Zone — ${scenario.correctZone.toUpperCase()}: `}
                </strong>
                {scenario.rationale}
                <div style={{ marginTop: "0.4rem" }}>
                  <strong>Alternative Action:</strong> {scenario.safeAlternative}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div>
          <p style={{ marginTop: 0, color: "var(--text-body)", fontSize: "0.94rem" }}>
            Constructs an MLA Works Cited entry following the updated MLA Style Center generative AI template: prompt summary in quotes, tool name, version, publisher, date, and URL.
          </p>

          <div className="grid-2" style={{ marginBottom: "1rem" }}>
            <div>
              <label htmlFor="mla-prompt" className="field-label">
                Prompt Description
              </label>
              <input
                id="mla-prompt"
                type="text"
                value={promptDesc}
                onChange={(e) => setPromptDesc(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="mla-tool" className="field-label">
                AI Tool Name
              </label>
              <input
                id="mla-tool"
                type="text"
                value={toolName}
                onChange={(e) => setToolName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="mla-version" className="field-label">
                Model / Version
              </label>
              <input
                id="mla-version"
                type="text"
                value={versionText}
                onChange={(e) => setVersionText(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="mla-company" className="field-label">
                Publisher
              </label>
              <input
                id="mla-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="mla-date" className="field-label">
                Date Generated
              </label>
              <input
                id="mla-date"
                type="text"
                value={accessDate}
                onChange={(e) => setAccessDate(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="mla-url" className="field-label">
                Tool URL
              </label>
              <input
                id="mla-url"
                type="text"
                value={toolUrl}
                onChange={(e) => setToolUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="code-output" style={{ marginBottom: "1rem" }}>
            {mlaCitation}
          </div>

          <button type="button" className="btn btn-primary" onClick={handleCopyCitation}>
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span>{copied ? "Copied to Clipboard" : "Copy MLA Citation"}</span>
          </button>
        </div>
      )}
    </section>
  );
};