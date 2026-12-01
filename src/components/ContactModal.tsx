import React, { useEffect, useState } from "react";
import { CheckCircle2, Mail, MessageSquare, Send, X } from "lucide-react";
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
      setError("Please enter a valid email address so we can follow up.");
      return;
    }
    if (message.trim().length < 15) {
      setError("Please include at least 15 characters describing your request or suggestion.");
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
    pushToast(`Message logged (${created.id})`, "Saved in your Support Inbox with confirmation receipt.", "success");
  };

  const mailtoHref = latestTicket
    ? `mailto:hello@scholarstack.edu?subject=${encodeURIComponent(
        `[${latestTicket.id}] ${latestTicket.topic}`
      )}&body=${encodeURIComponent(
        `From: ${latestTicket.name} (${latestTicket.email})\n\n${latestTicket.message}`
      )}`
    : "mailto:hello@scholarstack.edu?subject=ScholarStack%20Inquiry";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" onClick={onClose}>
      <div className="modal-sheet modal-sheet-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="mono-label mono-label-accent">Support &amp; Community Desk</span>
            <h2 id="contact-modal-title" style={{ margin: "0.2rem 0 0" }}>
              Contact ScholarStack
            </h2>
          </div>
          <button type="button" className="icon-close-btn" aria-label="Close contact dialog" onClick={onClose}>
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
            Send Message
          </button>
          <button
            type="button"
            className="tab-btn"
            aria-pressed={tab === "history"}
            onClick={() => setTab("history")}
          >
            <MessageSquare size={14} aria-hidden="true" style={{ marginRight: "6px", verticalAlign: "-2px" }} />
            Sent Receipts ({tickets.length})
          </button>
        </div>

        {tab === "compose" ? (
          latestTicket ? (
            <div className="ticket-confirmation">
              <CheckCircle2 size={36} color="var(--accent-pine)" aria-hidden="true" />
              <h3 style={{ margin: "0.6rem 0 0.25rem", fontFamily: "var(--font-serif)" }}>
                Submission Confirmed &mdash; {latestTicket.id}
              </h3>
              <p style={{ margin: "0 0 1rem", color: "var(--text-body)", fontSize: "0.94rem" }}>
                Thanks, <strong>{latestTicket.name}</strong>. Your inquiry under <strong>{latestTicket.topic}</strong> has been logged with timestamp {latestTicket.createdAt}.
              </p>
              <div className="action-row" style={{ justifyContent: "center" }}>
                <a href={mailtoHref} className="btn btn-primary btn-sm">
                  <Mail size={15} aria-hidden="true" /> Open in Email Client
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setLatestTicket(null)}
                >
                  Send Another Message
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
                    placeholder="First & Last Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="field-label">
                    Reply Email
                  </label>
                  <input
                    id="contact-email"
                    type="text"
                    inputMode="email"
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
                  placeholder="Share a tool recommendation, educator request, or question..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="action-row" style={{ justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  Avg. response window: 1–2 school days
                </span>
                <button type="submit" className="btn btn-primary">
                  <Send size={15} aria-hidden="true" /> Submit Inquiry
                </button>
              </div>
            </form>
          )
        ) : tickets.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: "0.94rem" }}>
            No messages submitted in this browser yet. Switch to <strong>Send Message</strong> to log a question or tool suggestion.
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