import React, { useEffect, useState } from "react";
import { Eye, EyeOff, LogOut, User, X } from "lucide-react";
import { useAuth, type UserRole } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose }) => {
  const { user, signIn, signUp, signInDemo, signOut } = useAuth();
  const { pushToast } = useToast();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("Student");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res =
        mode === "signup"
          ? await signUp({ name, email, password, role })
          : await signIn(email, password);

      if (!res.ok) {
        setError(res.error ?? "Could not switch local profile.");
        return;
      }

      pushToast(
        mode === "signup" ? "Local profile created" : "Profile loaded",
        "Your progress and certificate are now scoped to this profile.",
        "success"
      );
      setPassword("");
      onClose();
    } finally {
      setBusy(false);
    }
  };

  const handleDemo = () => {
    signInDemo();
    pushToast("Switched to Alex Chen (Demo Profile)", "Isolated demo progress active.", "success");
    onClose();
  };

  const handleLogout = () => {
    signOut();
    pushToast("Switched to Guest Mode", "Previous profile progress stays saved separately.", "info");
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="mono-label mono-label-accent">Local Browser Profile</span>
            <h2 id="auth-modal-title" style={{ margin: "0.2rem 0 0" }}>
              {user
                ? "Active Local Profile"
                : mode === "signin"
                ? "Switch Local Profile"
                : "Create Local Profile"}
            </h2>
          </div>
          <button type="button" className="icon-close-btn" aria-label="Close modal" onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {user ? (
          <div>
            <div className="account-summary-card">
              <div className="avatar-circle" style={{ background: user.avatarColor }}>
                {user.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <strong style={{ fontSize: "1.1rem", display: "block" }}>{user.name}</strong>
                <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{user.email}</span>
                <div style={{ marginTop: "0.4rem", display: "flex", gap: "0.5rem" }}>
                  <span className="tag tag-theme">{user.role}</span>
                  <span className="tag">Created {user.createdAt}</span>
                </div>
              </div>
            </div>

            <p style={{ fontSize: "0.92rem", color: "var(--text-body)" }}>
              Your XP, labs, and saved tools are isolated to this profile on this browser, and your name appears on the printable certificate in{" "}
              <a href="./profile.html" style={{ color: "var(--theme-accent)", fontWeight: 600 }}>
                My Progress
              </a>
              .
            </p>

            <div className="action-row" style={{ marginTop: "1.25rem" }}>
              <a href="./profile.html" className="btn btn-primary btn-sm">
                <User size={15} aria-hidden="true" /> Open Progress Dossier
              </a>
              <button type="button" className="btn btn-danger-outline btn-sm" onClick={handleLogout}>
                <LogOut size={15} aria-hidden="true" /> Switch to Guest
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="tab-row" style={{ marginBottom: "1.25rem", width: "100%" }}>
              <button
                type="button"
                className="tab-btn"
                style={{ flex: 1 }}
                aria-pressed={mode === "signin"}
                onClick={() => {
                  setMode("signin");
                  setError("");
                }}
              >
                Open Existing
              </button>
              <button
                type="button"
                className="tab-btn"
                style={{ flex: 1 }}
                aria-pressed={mode === "signup"}
                onClick={() => {
                  setMode("signup");
                  setError("");
                }}
              >
                New Profile
              </button>
            </div>

            {error && (
              <div className="quiz-feedback bad" style={{ marginBottom: "1rem", marginTop: 0 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.9rem" }}>
              {mode === "signup" && (
                <div>
                  <label htmlFor="auth-name" className="field-label">
                    Display Name (shown on Study Certificate)
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g., Jordan Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="field-label">
                  Profile Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  placeholder="student@example.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="field-label">
                  Local Passcode (do not reuse a real password)
                </label>
                <div className="password-wrap">
                  <input
                    id="auth-password"
                    type={showPw ? "text" : "password"}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    placeholder="4+ characters for this browser only"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="pw-toggle"
                    aria-label={showPw ? "Hide passcode" : "Show passcode"}
                    onClick={() => setShowPw((v) => !v)}
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {mode === "signup" && (
                <div>
                  <label htmlFor="auth-role" className="field-label">
                    Role
                  </label>
                  <select
                    id="auth-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                  >
                    <option value="Student">High School Student (Grades 9–12)</option>
                    <option value="Educator">Teacher / Curriculum Advisor</option>
                    <option value="Reviewer">Guest / Reviewer</option>
                  </select>
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={busy}>
                <User size={15} aria-hidden="true" />
                {busy ? "Loading..." : mode === "signin" ? "Load Profile" : "Save Local Profile"}
              </button>
            </form>

            <div className="modal-divider">
              <span>or explore instantly</span>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: "100%" }}
              onClick={handleDemo}
            >
              One-Click Demo Profile (Alex Chen)
            </button>

            <p
              style={{
                fontSize: "0.8rem",
                color: "var(--text-muted)",
                margin: "0.9rem 0 0",
                textAlign: "center"
              }}
            >
              These are local-only browser profiles (not encrypted server accounts) used to keep progress separate on shared computers. Never reuse a real password here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};