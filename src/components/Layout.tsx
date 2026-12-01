import React, { useEffect, useState } from "react";
import { useProgress } from "../context/ProgressContext";
import type { ModuleId, PageId } from "../types/schema";

interface LayoutProps {
  currentPage: PageId;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageId; href: string; label: string }[] = [
  { id: "home", href: "./index.html", label: "Overview" },
  { id: "concepts", href: "./concepts.html", label: "01. AI Concepts" },
  { id: "tools", href: "./tools.html", label: "02. Tools & Prompts" },
  { id: "ethics", href: "./ethics.html", label: "03. Ethical AI" },
  { id: "profile", href: "./profile.html", label: "Progress" },
  { id: "references", href: "./references.html", label: "References" }
];

const MODULE_ORDER: ModuleId[] = ["concepts", "tools", "ethics"];

export const Layout: React.FC<LayoutProps> = ({ currentPage, children }) => {
  const { state, level } = useProgress();
  const [scrollPct, setScrollPct] = useState<number>(0);
  const completedCount = state.completedModules.length;

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app-shell" data-theme={currentPage}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="masthead-meta">
          <div className="masthead-meta-inner">
            <span>High School AI Literacy Field Guide &mdash; Grades 9&ndash;12</span>
            <div className="header-meter-wrap">
              <span>
                LVL {level} &bull; {state.xp} XP &bull; {completedCount}/3 MASTERED
              </span>
              <div className="segment-meter" aria-hidden="true">
                {MODULE_ORDER.map((mod) => (
                  <span
                    key={mod}
                    className={`segment-cell ${state.completedModules.includes(mod) ? "filled" : ""}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="nav-bar">
          <a href="./index.html" className="brand-link">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-wordmark">ScholarStack</span>
            <span className="brand-sub">AI Literacy Index</span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="nav-link"
                    aria-current={currentPage === item.id ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="reading-ruler-track" aria-hidden="true">
          <div className="reading-ruler-fill" style={{ width: `${scrollPct}%` }} />
        </div>
      </header>

      <main id="main-content" className="main-content">
        {!state.storageAvailable && (
          <div className="banner banner-warn" role="status">
            Browser storage is disabled in this window. Progress remains active in memory for this session.
          </div>
        )}
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>SCHOLARSTACK // HIGH SCHOOL AI LITERACY PORTAL</span>
          <span>LOCAL-FIRST ARCHITECTURE &bull; WCAG 2.2 AA &bull; ZERO ACCOUNTS OR TRACKING</span>
        </div>
      </footer>
    </div>
  );
};