import React, { useEffect, useState } from "react";
import { Mail, Search, SlidersHorizontal, User } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { AuthModal } from "./AuthModal";
import { ContactModal } from "./ContactModal";
import { CommandPalette } from "./CommandPalette";
import type { ModuleId, PageId } from "../types/schema";

interface LayoutProps {
  currentPage: PageId;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageId; href: string; label: string }[] = [
  { id: "home", href: "./index.html", label: "Overview" },
  { id: "concepts", href: "./concepts.html", label: "1. AI Concepts" },
  { id: "tools", href: "./tools.html", label: "2. Tools & Prompts" },
  { id: "ethics", href: "./ethics.html", label: "3. Ethical AI" },
  { id: "profile", href: "./profile.html", label: "My Progress" },
  { id: "references", href: "./references.html", label: "References" }
];

const MODULE_ORDER: ModuleId[] = ["concepts", "tools", "ethics"];

export const Layout: React.FC<LayoutProps> = ({ currentPage, children }) => {
  const { state, level, loadJudgeDemo } = useProgress();
  const { user, prefs, updatePrefs } = useAuth();
  const { pushToast } = useToast();

  const [scrollPct, setScrollPct] = useState<number>(0);
  const [authOpen, setAuthOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [a11yOpen, setA11yOpen] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");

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

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      pushToast("Invalid email", "Enter a valid email address to subscribe to study updates.", "warn");
      return;
    }
    pushToast(
      "Subscribed to ScholarStack Digest",
      `Monthly AI literacy guides queued for ${newsletterEmail.trim()}.`,
      "success"
    );
    setNewsletterEmail("");
  };

  return (
    <div className="app-shell" data-theme={currentPage}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header no-print">
        <div className="masthead-meta">
          <div className="masthead-meta-inner">
            <span>High School AI Literacy Portal &bull; Grades 9&ndash;12</span>
            <div className="header-meter-wrap">
              <span>
                Level {level} &bull; {state.xp} XP &bull; {completedCount}/3 Modules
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
            <span className="brand-mark" aria-hidden="true">
              S
            </span>
            <span className="brand-wordmark">ScholarStack</span>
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

          <div className="nav-utilities">
            <button
              type="button"
              className="util-btn"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick search (Command K)"
              title="Quick Search (⌘K)"
            >
              <Search size={15} aria-hidden="true" />
              <span className="util-kbd">⌘K</span>
            </button>

            <div style={{ position: "relative" }}>
              <button
                type="button"
                className="util-btn"
                aria-expanded={a11yOpen}
                aria-label="Display & Accessibility Settings"
                title="Display & Accessibility"
                onClick={() => setA11yOpen((v) => !v)}
              >
                <SlidersHorizontal size={15} aria-hidden="true" />
              </button>

              {a11yOpen && (
                <div className="a11y-popover" role="region" aria-label="Accessibility preferences">
                  <strong style={{ display: "block", marginBottom: "0.6rem", fontSize: "0.88rem" }}>
                    Reading &amp; Display
                  </strong>
                  <label className="a11y-toggle">
                    <input
                      type="checkbox"
                      checked={prefs.largeText}
                      onChange={(e) => updatePrefs({ largeText: e.target.checked })}
                    />
                    <span>Larger text (112%)</span>
                  </label>
                  <label className="a11y-toggle">
                    <input
                      type="checkbox"
                      checked={prefs.highContrast}
                      onChange={(e) => updatePrefs({ highContrast: e.target.checked })}
                    />
                    <span>High-contrast borders</span>
                  </label>
                  <label className="a11y-toggle">
                    <input
                      type="checkbox"
                      checked={prefs.reduceMotion}
                      onChange={(e) => updatePrefs({ reduceMotion: e.target.checked })}
                    />
                    <span>Reduce motion</span>
                  </label>
                </div>
              )}
            </div>

            <button
              type="button"
              className="util-btn util-account"
              onClick={() => setAuthOpen(true)}
            >
              {user ? (
                <>
                  <span className="mini-avatar" style={{ background: user.avatarColor }}>
                    {user.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span>{user.name.split(" ")[0]}</span>
                </>
              ) : (
                <>
                  <User size={15} aria-hidden="true" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </div>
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

      <footer className="site-footer no-print">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.65rem" }}>
              <span className="brand-mark" aria-hidden="true">
                S
              </span>
              <strong style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "#ffffff" }}>
                ScholarStack
              </strong>
            </div>
            <p style={{ margin: "0 0 1rem", maxWidth: "34ch", lineHeight: 1.55 }}>
              An open, local-first AI literacy portal built for high school students and educators. Zero paywalls, zero ad trackers, full interactive math.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setContactOpen(true)}
            >
              <Mail size={14} aria-hidden="true" /> Contact &amp; Suggest a Tool
            </button>
          </div>

          <div>
            <h3 className="footer-heading">Curriculum</h3>
            <ul className="footer-links">
              <li><a href="./concepts.html">Module 1: AI Concepts &amp; Labs</a></li>
              <li><a href="./tools.html">Module 2: Prompting &amp; Tools</a></li>
              <li><a href="./ethics.html">Module 3: Ethics &amp; Citations</a></li>
              <li><a href="./profile.html">Progress &amp; Study Certificate</a></li>
              <li><a href="./references.html">References &amp; Accessibility</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Stay Updated</h3>
            <p style={{ margin: "0 0 0.75rem", fontSize: "0.86rem" }}>
              Get curated study workflow guides and newly audited student tools once a month.
            </p>
            <form onSubmit={handleNewsletter} className="newsletter-form">
              <label htmlFor="footer-email" className="skip-link">
                Email address for digest
              </label>
              <input
                id="footer-email"
                type="text"
                inputMode="email"
                placeholder="you@school.edu"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Subscribe
              </button>
            </form>
            <div style={{ marginTop: "0.85rem", fontSize: "0.78rem", opacity: 0.8 }}>
              Shortcut: Press <strong>⌘K</strong> (or <strong>Ctrl+K</strong>) to search anywhere.
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>ScholarStack &bull; High School AI Literacy Portal</span>
          <span>WCAG 2.2 AA Focused &bull; Client-Side Storage &bull; Zero External Tracking</span>
        </div>
      </footer>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onLoadDemo={() => {
          loadJudgeDemo();
          pushToast("Demo progress loaded", "Level 3 (270 XP) & 4 medals unlocked.", "xp");
        }}
      />
    </div>
  );
};