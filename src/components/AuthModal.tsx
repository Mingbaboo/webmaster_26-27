import React, { useEffect, useState } from "react";
import { Eye, EyeOff, Lock, LogOut, User, X } from "lucide-react";
import { useAuth, type UserRole } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

function getPasswordStrength(pw: string): { label: string; score: number } {
  if (!pw) return { label: "", score: 0 };
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  const labels = ["Weak", "Fair", "Good", "Strong", "Very Strong"];
  return { label: labels[score], score };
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

  const strength = getPasswordStrength(password);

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
        setError(res.error ?? "Authentication error.");
        return;
      }

      pushToast(
        mode === "signup" ? "Account created" : "Signed in",
        "Your profile, study preferences, and printable certificate are now personalized.",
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
    pushToast("Signed in as Alex Chen (Demo Student)", "Full account features enabled locally.", "success");
    onClose();
  };

  const handleLogout = () => {
    signOut();
    pushToast("Signed out", "Switched back to anonymous guest session.", "info");
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="mono-label mono-label-accent">Optional Student Profile</span>
            <h2 id="auth-modal-title" style={{ margin: "0.2rem 0 0" }}>
              {user ? "Your ScholarStack Account" : mode === "signin" ? "Sign In to ScholarStack" : "Create a Local Account"}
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
                  <span className="tag">Joined {user.createdAt}</span>
                </div>
              </div>
            </div>

            <p style={{ fontSize: "0.92rem", color: "var(--text-body)" }}>
              Your name automatically appears on your printable AI Literacy Certificate on the{" "}
              <a href="./profile.html" style={{ color: "var(--theme-accent)", fontWeight: 600 }}>
                My Progress
              </a>{" "}
              page. Credentials are hashed with SHA-256 and stored privately in your browser only.
            </p>

            <div className="action-row" style={{ marginTop: "1.25rem" }}>
              <a href="./profile.html" className="btn btn-primary btn-sm">
                <User size={15} aria-hidden="true" /> Open Progress Dossier
              </a>
              <button type="button" className="btn btn-danger-outline btn-sm" onClick={handleLogout}>
                <LogOut size={15} aria-hidden="true" /> Sign Out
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
                Sign In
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
                Create Account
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
                    Display Name (for your Study Certificate)
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="e.g., Jordan Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="field-label">
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="text"
                  inputMode="email"
                  placeholder="student@example.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="field-label">
                  Password
                </label>
                <div className="password-wrap">
                  <input
                    id="auth-password"
                    type={showPw ? "text" : "password"}
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="pw-toggle"
                    aria-label={showPw ? "Hide password" : "Show password"}
                    onClick={() => setShowPw((v) => !v)}
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {mode === "signup" && password.length > 0 && (
                  <div style={{ marginTop: "0.45rem" }}>
                    <div className="strength-bars">
                      {[1, 2, 3, 4].map((lvl) => (
                        <span
                          key={lvl}
                          className={`strength-bar ${strength.score >= lvl ? `lvl-${strength.score}` : ""}`}
                        />
                      ))}
                    </div>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      Strength: <strong>{strength.label}</strong>
                    </span>
                  </div>
                )}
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
                <Lock size={15} aria-hidden="true" />
                {busy
                  ? "Verifying..."
                  : mode === "signin"
                  ? "Sign In"
                  : "Create Local Account"}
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
              One-Click Demo Student Login (Alex Chen)
            </button>

            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: "0.9rem 0 0", textAlign: "center" }}>
              Accounts are 100% optional—every module, lab, and quiz stays open without signing in. Passwords are SHA-256 hashed locally; no external server collects your data.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};