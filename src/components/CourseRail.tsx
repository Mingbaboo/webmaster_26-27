import React, { useEffect, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  Film,
  FlaskConical,
  ShieldCheck,
  X
} from "lucide-react";

export type LessonKind = "reading" | "lab" | "video" | "quiz";

export interface RailSection {
  id: string;
  label: string;
  kind: LessonKind;
  duration: string;
  completed?: boolean;
}

interface CourseRailLayoutProps {
  moduleLabel: string;
  moduleTitle: string;
  sections: RailSection[];
  children: React.ReactNode;
}

export const CourseRailLayout: React.FC<CourseRailLayoutProps> = ({
  moduleLabel,
  moduleTitle,
  sections,
  children
}) => {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [visitedIds, setVisitedIds] = useState<string[]>(sections[0] ? [sections[0].id] : []);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveId(id);
            setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
          }
        });
      },
      { rootMargin: "-22% 0px -60% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const doneCount = sections.filter(
    (s) => s.completed || visitedIds.includes(s.id)
  ).length;
  const pct = sections.length > 0 ? Math.round((doneCount / sections.length) * 100) : 0;
  const activeSection = sections.find((s) => s.id === activeId) ?? sections[0];

  const iconForKind = (kind: LessonKind) => {
    switch (kind) {
      case "reading":
        return <BookOpen size={14} aria-hidden="true" />;
      case "video":
        return <Film size={14} aria-hidden="true" />;
      case "quiz":
        return <ShieldCheck size={14} aria-hidden="true" />;
      case "lab":
      default:
        return <FlaskConical size={14} aria-hidden="true" />;
    }
  };

  return (
    <div className="course-layout-full">
      {/* Slim Left-Edge Bookmark Tab (High on screen, sits in left margin) */}
      <button
        type="button"
        className={`track-fab no-print ${isOpen ? "is-hidden" : ""}`}
        aria-expanded={isOpen}
        aria-controls="course-track-drawer"
        aria-label={`Open ${moduleLabel} lesson map (${doneCount} of ${sections.length} steps)`}
        title={`${moduleLabel} — ${doneCount}/${sections.length} steps (${activeSection?.label})`}
        onClick={() => setIsOpen(true)}
      >
        <Compass size={16} aria-hidden="true" className="track-tab-icon" />
        <span className="track-tab-label">Track</span>
        <span className="track-tab-pct">{pct}%</span>
      </button>

      {/* Dimmed Backdrop when Drawer is Open */}
      {isOpen && (
        <div
          className="track-drawer-backdrop no-print"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-Out Track Drawer */}
      <aside
        id="course-track-drawer"
        className={`track-drawer no-print ${isOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal={isOpen}
        aria-label="Module track navigation"
        aria-hidden={!isOpen}
      >
        <div className="rail-head">
          <div className="rail-head-top">
            <span className="kicker">
              <Compass size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "4px" }} />
              {moduleLabel}
            </span>
            <button
              type="button"
              className="icon-close-btn"
              aria-label="Close track map"
              onClick={() => setIsOpen(false)}
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
          <h2 className="rail-title">{moduleTitle}</h2>
          <div className="rail-meter-row">
            <span>
              {doneCount} of {sections.length} steps explored
            </span>
            <strong>{pct}%</strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <ol className="rail-list">
          {sections.map((sec) => {
            const isActive = activeId === sec.id;
            const isDone = Boolean(sec.completed);
            const isVisited = visitedIds.includes(sec.id);

            return (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={`rail-link ${isActive ? "active" : ""} ${isDone ? "done" : ""}`}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => {
                    setActiveId(sec.id);
                    setIsOpen(false);
                  }}
                >
                  <span className="rail-status-icon" aria-hidden="true">
                    {isDone ? (
                      <CheckCircle2 size={16} color="var(--accent-pine)" />
                    ) : isVisited ? (
                      <CheckCircle2 size={16} color="var(--theme-accent)" />
                    ) : (
                      <Circle size={15} color="var(--text-muted)" />
                    )}
                  </span>
                  <span className="rail-link-body">
                    <span className="rail-link-label">{sec.label}</span>
                    <span className="rail-link-meta">
                      {iconForKind(sec.kind)}
                      <span>{sec.duration}</span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        <div className="rail-drawer-footer">
          <span>Click any step to jump</span>
          <span>ESC to close</span>
        </div>
      </aside>

      <div className="course-main-full">{children}</div>
    </div>
  );
};