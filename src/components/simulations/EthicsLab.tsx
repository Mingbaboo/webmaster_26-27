import React, { useState } from "react";
import { Check, Copy, ShieldCheck } from "lucide-react";
import { ETHICS_SCENARIOS } from "../../data/curriculum";
import { useProgress } from "../../context/ProgressContext";
import type { PolicyZone } from "../../types/schema";

const ZONE_META: Record<PolicyZone, { label: string; pillClass: string; desc: string }> = {
  green: {
    label: "Green — Safe Learning Support",
    pillClass: "pill-green",
    desc: "Active recall, concept clarification, and ungraded feedback where you keep authorship."
  },
  yellow: {
    label: "Yellow — Teacher Permission & Disclosure",
    pillClass: "pill-amber",
    desc: "Permitted only when allowed on the syllabus (e.g., brainstorming, debugging) with clear attribution."
  },
  red: {
    label: "Red — Integrity Violation",
    pillClass: "pill-red",
    desc: "Substituting AI output for graded thinking, bypassing explicit rules, or leaking private data."
  }
};

export const EthicsLab: React.FC = () => {
  const { completeLab } = useProgress();
  const [activeTab, setActiveTab] = useState<"scenarios" | "citation">("scenarios");
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [pickedZone, setPickedZone] = useState<PolicyZone | null>(null);
  const [xpNotice, setXpNotice] = useState<string>("");

  // MLA Citation Generator state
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
        setXpNotice("Lab Achievement unlocked: Integrity & Citation Pro (+35 XP)!");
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
      setXpNotice("Lab Achievement unlocked: Integrity & Citation Pro (+35 XP)!");
    }
  };

  return (
    <section className="lab-panel" aria-labelledby="lab3-title">
      <div className="lab-header">
        <div>
          <span className="card-tag">Interactive Ethics Studio</span>
          <h2 id="lab3-title" style={{ margin: 0 }}>
            Classroom Policy Simulator &amp; MLA Citation Builder
          </h2>
        </div>
        <div className="tab-row">
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activeTab === "scenarios"}
            onClick={() => setActiveTab("scenarios")}
          >
            <ShieldCheck size={14} aria-hidden="true" /> 4-Case Dilemma Game
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-pressed={activeTab === "citation"}
            onClick={() => setActiveTab("citation")}
          >
            MLA 9th Ed. Citation Generator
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
          <div className="grid-3" style={{ marginBottom: "1.25rem" }}>
            {(["green", "yellow", "red"] as PolicyZone[]).map((z) => (
              <div key={z} className="card" style={{ padding: "1rem" }}>
                <span className={`pill ${ZONE_META[z].pillClass}`} style={{ alignSelf: "flex-start" }}>
                  {ZONE_META[z].label}
                </span>
                <p style={{ margin: "0.55rem 0 0", fontSize: "0.86rem" }}>{ZONE_META[z].desc}</p>
              </div>
            ))}
          </div>

          <div className="tab-row" style={{ marginBottom: "1rem" }}>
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
                Case {idx + 1}: {sc.subject}
              </button>
            ))}
          </div>

          <div className="card" style={{ background: "var(--bg-elevated)" }}>
            <span className="card-tag">{scenario.subject} Scenario</span>
            <h3>{scenario.title}</h3>
            <p style={{ color: "var(--text-primary)", fontSize: "1rem" }}>{scenario.situation}</p>

            <div className="action-row">
              {(["green", "yellow", "red"] as PolicyZone[]).map((zone) => (
                <button
                  key={zone}
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleZonePick(zone)}
                >
                  Classify as {zone.toUpperCase()}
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
                    ? `Spot on (${scenario.correctZone.toUpperCase()}): `
                    : `Better classified as ${scenario.correctZone.toUpperCase()}: `}
                </strong>
                {scenario.rationale}
                <div style={{ marginTop: "0.45rem" }}>
                  <strong>Best Practice:</strong> {scenario.safeAlternative}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div>
          <p style={{ marginTop: 0, color: "var(--text-secondary)" }}>
            Follows MLA Style Center generative AI formatting (updated 2025): prompt description in quotes, tool name, version, publisher, date, and URL.
          </p>

          <div className="grid-2" style={{ marginBottom: "1rem" }}>
            <div>
              <label htmlFor="mla-prompt" className="field-label">
                Prompt Summary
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
                Publisher / Organization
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
                Date Generated (MLA format)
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

          <div className="code-output" style={{ marginBottom: "0.9rem" }}>
            {mlaCitation}
          </div>

          <button type="button" className="btn btn-primary" onClick={handleCopyCitation}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>{copied ? "Copied MLA Citation!" : "Copy MLA Citation"}</span>
          </button>
        </div>
      )}
    </section>
  );
};