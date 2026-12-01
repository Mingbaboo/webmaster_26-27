import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Command, Search, X } from "lucide-react";
import { CONCEPTS_CARDS, ETHICS_CARDS, TOOL_DIRECTORY, TOOLS_CARDS } from "../data/curriculum";

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Page" | "Interactive Lab" | "Concept" | "Vetted Tool" | "Action";
  href?: string;
  onRun?: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
  onOpenContact: () => void;
  onLoadDemo: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onOpenAuth,
  onOpenContact,
  onLoadDemo
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const pages: PaletteItem[] = [
      { id: "p-home", title: "Overview & Curriculum Index", subtitle: "Home dashboard, system map, myth-buster", category: "Page", href: "./index.html" },
      { id: "p-m1", title: "Module 1: AI Concepts & Mechanics", subtitle: "Readings, Neural Net, Attention & Softmax Labs", category: "Page", href: "./concepts.html" },
      { id: "p-m2", title: "Module 2: Practical Tools & Prompting", subtitle: "RTCF Prompt Scorer, RAG, 15-Tool Directory", category: "Page", href: "./tools.html" },
      { id: "p-m3", title: "Module 3: Ethical AI & Integrity", subtitle: "Policy Dilemmas, Bias Lecture, MLA Builder", category: "Page", href: "./ethics.html" },
      { id: "p-prof", title: "My Progress & Printable Certificate", subtitle: "XP, medals, 7-day activity, saved stack", category: "Page", href: "./profile.html" },
      { id: "p-ref", title: "References & Standards", subtitle: "UNESCO, US DOL, WCAG 2.2 AA, MLA Works Cited", category: "Page", href: "./references.html" }
    ];

    const labs: PaletteItem[] = [
      { id: "l-nn", title: "Neural Network & Gradient Descent Sandbox", subtitle: "Adjust weights, bias & run backpropagation live", category: "Interactive Lab", href: "./concepts.html#neural-lab" },
      { id: "l-attn", title: "Transformer Self-Attention Visualizer", subtitle: "Click words to see live context arcs", category: "Interactive Lab", href: "./concepts.html#attention" },
      { id: "l-soft", title: "Softmax Temperature & Overfitting Lab", subtitle: "Real-time token probabilities & fit curves", category: "Interactive Lab", href: "./concepts.html#lab" },
      { id: "l-rtcf", title: "RTCF Prompt Upgrader & RAG Comparator", subtitle: "Live 100-point study prompt parser", category: "Interactive Lab", href: "./tools.html#lab" },
      { id: "l-eth", title: "Classroom Policy Simulator & MLA Builder", subtitle: "4 ethical dilemmas + instant MLA 9th citation", category: "Interactive Lab", href: "./ethics.html#lab" }
    ];

    const concepts: PaletteItem[] = [
      ...CONCEPTS_CARDS.map((c) => ({ id: `c-${c.id}`, title: c.title, subtitle: c.keyTakeaway, category: "Concept" as const, href: "./concepts.html#readings" })),
      ...TOOLS_CARDS.map((c) => ({ id: `c-${c.id}`, title: c.title, subtitle: c.keyTakeaway, category: "Concept" as const, href: "./tools.html#readings" })),
      ...ETHICS_CARDS.map((c) => ({ id: `c-${c.id}`, title: c.title, subtitle: c.keyTakeaway, category: "Concept" as const, href: "./ethics.html#readings" }))
    ];

    const tools: PaletteItem[] = TOOL_DIRECTORY.map((t) => ({
      id: `t-${t.id}`,
      title: t.name,
      subtitle: `${t.category} — ${t.bestFor}`,
      category: "Vetted Tool",
      href: "./tools.html#directory"
    }));

    const actions: PaletteItem[] = [
      { id: "a-auth", title: "Sign In / Manage Local Student Profile", subtitle: "Personalize certificate & demo login", category: "Action", onRun: onOpenAuth },
      { id: "a-contact", title: "Contact Us / Suggest a Tool", subtitle: "Open support & feedback form", category: "Action", onRun: onOpenContact },
      { id: "a-demo", title: "Load Reviewer Sample Progress", subtitle: "Populate Level 3, 270 XP & 4 unlocked medals", category: "Action", onRun: onLoadDemo }
    ];

    return [...pages, ...labs, ...actions, ...concepts, ...tools];
  }, [onOpenAuth, onOpenContact, onLoadDemo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Quick site search" onClick={onClose}>
      <div className="palette-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="palette-search-row">
          <Search size={19} color="var(--theme-accent)" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Search modules, labs, AI terms, tools, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-close-btn" aria-label="Close search" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="palette-results">
          {filtered.length === 0 ? (
            <div style={{ padding: "1.5rem", textAlign: "center", color: "var(--text-muted)" }}>
              No matches for &ldquo;{query}&rdquo;. Try searching &ldquo;neural&rdquo;, &ldquo;citation&rdquo;, or &ldquo;Desmos&rdquo;.
            </div>
          ) : (
            filtered.map((item) =>
              item.href ? (
                <a key={item.id} href={item.href} className="palette-item" onClick={onClose}>
                  <div>
                    <div className="palette-item-title">{item.title}</div>
                    <div className="palette-item-sub">{item.subtitle}</div>
                  </div>
                  <div className="palette-item-right">
                    <span className="tag tag-theme">{item.category}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  className="palette-item"
                  onClick={() => {
                    onClose();
                    item.onRun?.();
                  }}
                >
                  <div>
                    <div className="palette-item-title">{item.title}</div>
                    <div className="palette-item-sub">{item.subtitle}</div>
                  </div>
                  <div className="palette-item-right">
                    <span className="tag tag-green">{item.category}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                </button>
              )
            )
          )}
        </div>

        <div className="palette-footer">
          <span>
            <Command size={12} aria-hidden="true" style={{ verticalAlign: "-1px" }} /> K to toggle anywhere
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};