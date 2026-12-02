import React, { useEffect, useState } from "react";
import { Check, CheckCircle2, Copy, Mail, MessageSquare, Send, X } from "lucide-react";
import { useAuth, type ContactTicket } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const { user, tickets, submitTicket } = useAuth();
  const { pushToast } = useToast();

  const [tab, setTab] = useState<"compose" | "history">("compose");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [topic, setTopic] = useState("Suggest an AI Study Tool");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [latestTicket, setLatestTicket] = useState<ContactTicket | null>(null);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || user.name);
      setEmail((prev) => prev || user.email);
    }
  }, [user]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 15) {
      setError("Please include at least 15 characters describing your suggestion or note.");
      return;
    }

    const created = submitTicket({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim()
    });

    setLatestTicket(created);
    setMessage("");
    setCopied(false);
    pushToast(`Local draft saved (${created.id})`, "Demo form only — no external email server is attached.", "info");
  };

  const formattedDraft = latestTicket
    ? `[${latestTicket.id}] ${latestTicket.topic}\nFrom: ${latestTicket.name} (${latestTicket.email})\n\n${latestTicket.message}`
    : "";

  const handleCopyDraft = async () => {
    if (!formattedDraft) return;
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div className="modal-sheet modal-sheet-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="mono-label mono-label-accent">Local Feedback Drafts (Demo Mode)</span>
            <h2 id="contact-modal-title" style={{ margin: "0.2rem 0 0" }}>
              Suggest a Tool or Send Feedback
            </h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Close feedback dialog"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="tab-row" style={{ marginBottom: "1.25rem" }}>
          <button
            type="button"
            className="tab-btn"
            aria-pressed={tab === "compose"}
            onClick={() => {
              setTab("compose");
              setLatestTicket(null);
            }}
          >
            <Mail size={14} aria-hidden="true" style={{ marginRight: "6px", verticalAlign: "-2px" }} />
            Compose Draft
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-pressed={tab === "history"}
            onClick={() => setTab("history")}
          >
            <MessageSquare size={14} aria-hidden="true" style={{ marginRight: "6px", verticalAlign: "-2px" }} />
            Saved Local Drafts ({tickets.length})
          </button>
        </div>

        {tab === "compose" ? (
          latestTicket ? (
            <div className="ticket-confirmation">
              <CheckCircle2 size={36} color="var(--accent-pine)" aria-hidden="true" />
              <h3 style={{ margin: "0.6rem 0 0.25rem", fontFamily: "var(--font-serif)" }}>
                Saved Locally &mdash; {latestTicket.id}
              </h3>
              <p style={{ margin: "0 0 1rem", color: "var(--text-body)", fontSize: "0.94rem" }}>
                Because ScholarStack runs as a static GitHub Pages site with no backend mail server, this message is stored in your browser’s <strong>Saved Local Drafts</strong> tab rather than emailed automatically. Copy it below to share with your teacher or open a GitHub issue.
              </p>
              <div className="action-row" style={{ justifyContent: "center" }}>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleCopyDraft}>
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  {copied ? "Copied Draft" : "Copy Formatted Note"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setLatestTicket(null)}
                >
                  Write Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.9rem" }} noValidate>
              {error && (
                <div className="quiz-feedback bad" style={{ margin: 0 }}>
                  {error}
                </div>
              )}

              <div className="grid-2" style={{ gap: "0.9rem" }}>
                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="First & Last Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="field-label">
                    Contact Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="field-label">
                  Category
                </label>
                <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option>Suggest an AI Study Tool</option>
                  <option>Classroom / Teacher Adoption Question</option>
                  <option>Report a Factual Correction or Bug</option>
                  <option>Accessibility Feedback</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <label htmlFor="contact-msg" className="field-label">
                    Message
                  </label>
                  <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    {message.length} / 600 chars
                  </span>
                </div>
                <textarea
                  id="contact-msg"
                  maxLength={600}
                  placeholder="Share a tool recommendation, educator note, or correction..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="action-row" style={{ justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  Static demo form — saves locally (no backend server)
                </span>
                <button type="submit" className="btn btn-primary">
                  <Send size={15} aria-hidden="true" /> Save Local Draft
                </button>
              </div>
            </form>
          )
        ) : tickets.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: "0.94rem" }}>
            No feedback drafts saved in this browser yet.
          </p>
        ) : (
          <div style={{ display: "grid", gap: "0.85rem", maxHeight: "340px", overflowY: "auto" }}>
            {tickets.map((t) => (
              <div key={t.id} className="flat-card" style={{ padding: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
                  <span className="tag tag-theme">{t.id}</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.createdAt}</span>
                </div>
                <strong style={{ marginTop: "0.45rem", display: "block" }}>{t.topic}</strong>
                <p style={{ margin: "0.3rem 0 0", fontSize: "0.9rem" }}>{t.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};