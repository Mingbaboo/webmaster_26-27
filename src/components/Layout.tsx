import React from "react";
import {
  Award,
  BookOpen,
  Cpu,
  FileText,
  Layers,
  ShieldCheck,
  Wrench
} from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import type { PageId } from "../types/schema";

interface LayoutProps {
  currentPage: PageId;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageId; href: string; label: string; icon: React.ReactNode }[] = [
  { id: "home", href: "./index.html", label: "Home", icon: <Layers size={16} aria-hidden="true" /> },
  { id: "concepts", href: "./concepts.html", label: "1. AI Concepts", icon: <Cpu size={16} aria-hidden="true" /> },
  { id: "tools", href: "./tools.html", label: "2. Tools", icon: <Wrench size={16} aria-hidden="true" /> },
  { id: "ethics", href: "./ethics.html", label: "3. Ethical AI", icon: <ShieldCheck size={16} aria-hidden="true" /> },
  { id: "profile", href: "./profile.html", label: "My Progress", icon: <Award size={16} aria-hidden="true" /> },
  { id: "references", href: "./references.html", label: "References", icon: <FileText size={16} aria-hidden="true" /> }
];

export const Layout: React.FC<LayoutProps> = ({ currentPage, children }) => {
  const { state, level } = useProgress();
  const completedCount = state.completedModules.length;
  const pct = Math.round((completedCount / 3) * 100);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="nav-bar">
          <a href="./index.html" className="brand-link">
            <span className="brand-icon" aria-hidden="true">
              <BookOpen size={18} />
            </span>
            <span>ScholarStack</span>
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
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="progress-ribbon">
          <div className="progress-ribbon-inner">
            <span>
              <strong>Level {level}</strong> &bull; {state.xp} XP &bull; {state.badges.length} Badges
            </span>
            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <span>{completedCount} of 3 Modules Mastered</span>
          </div>
        </div>
      </header>

      <main id="main-content" className="main-content">
        {!state.storageAvailable && (
          <div className="banner banner-warn" role="status">
            Browser storage is currently blocked in this session. Progress is active in memory until you close this tab.
          </div>
        )}
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>ScholarStack &bull; High School AI Literacy Portal (Grades 9&ndash;12)</span>
          <span>WCAG 2.2 AA Focused &bull; 100% Client-Side &bull; Zero Accounts or Tracking</span>
        </div>
      </footer>
    </div>
  );
};