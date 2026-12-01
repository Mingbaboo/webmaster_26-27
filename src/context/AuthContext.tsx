import React, { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "Student" | "Educator" | "Reviewer";

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarColor: string;
  passwordHash: string;
  createdAt: string;
}

export interface ContactTicket {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface AccessibilityPrefs {
  largeText: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
}

interface AuthContextValue {
  user: UserAccount | null;
  tickets: ContactTicket[];
  prefs: AccessibilityPrefs;
  signUp: (params: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
  }) => Promise<{ ok: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signInDemo: () => void;
  signOut: () => void;
  submitTicket: (ticket: Omit<ContactTicket, "id" | "createdAt">) => ContactTicket;
  updatePrefs: (patch: Partial<AccessibilityPrefs>) => void;
}

const ACCOUNTS_KEY = "scholarstack_accounts_v1";
const SESSION_KEY = "scholarstack_session_v1";
const TICKETS_KEY = "scholarstack_tickets_v1";
const PREFS_KEY = "scholarstack_a11y_v1";

const AVATAR_COLORS = ["#007370", "#1a56db", "#047857", "#9d174d", "#b45309"];

async function hashPassword(input: string): Promise<string> {
  try {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(`ss_salt_${input}`);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch {
    // Fallback below if Web Crypto is unavailable
  }
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return `fb_${(hash >>> 0).toString(16)}`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<UserAccount[]>(() =>
    readJson<UserAccount[]>(ACCOUNTS_KEY, [])
  );
  const [sessionId, setSessionId] = useState<string | null>(() =>
    readJson<string | null>(SESSION_KEY, null)
  );
  const [tickets, setTickets] = useState<ContactTicket[]>(() =>
    readJson<ContactTicket[]>(TICKETS_KEY, [])
  );
  const [prefs, setPrefs] = useState<AccessibilityPrefs>(() =>
    readJson<AccessibilityPrefs>(PREFS_KEY, {
      largeText: false,
      highContrast: false,
      reduceMotion: false
    })
  );

  const user = accounts.find((a) => a.id === sessionId) ?? null;

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("a11y-large-text", prefs.largeText);
    html.classList.toggle("a11y-high-contrast", prefs.highContrast);
    html.classList.toggle("a11y-reduce-motion", prefs.reduceMotion);
    writeJson(PREFS_KEY, prefs);
  }, [prefs]);

  const signUp: AuthContextValue["signUp"] = async ({ name, email, password, role }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (cleanName.length < 2) {
      return { ok: false, error: "Display name must be at least 2 characters." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    if (accounts.some((a) => a.email === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists on this browser." };
    }

    const passwordHash = await hashPassword(password);
    const newAccount: UserAccount = {
      id: `usr_${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      role,
      avatarColor: AVATAR_COLORS[accounts.length % AVATAR_COLORS.length],
      passwordHash,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    };

    const nextAccounts = [...accounts, newAccount];
    setAccounts(nextAccounts);
    setSessionId(newAccount.id);
    writeJson(ACCOUNTS_KEY, nextAccounts);
    writeJson(SESSION_KEY, newAccount.id);
    return { ok: true };
  };

  const signIn: AuthContextValue["signIn"] = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const found = accounts.find((a) => a.email === cleanEmail);
    if (!found) {
      return { ok: false, error: "No local account found for that email. Try creating one or Demo Login." };
    }
    const candidateHash = await hashPassword(password);
    if (candidateHash !== found.passwordHash) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }
    setSessionId(found.id);
    writeJson(SESSION_KEY, found.id);
    return { ok: true };
  };

  const signInDemo = () => {
    const demoEmail = "alex.chen@student.demo";
    let demo = accounts.find((a) => a.email === demoEmail);
    let nextAccounts = accounts;
    if (!demo) {
      demo = {
        id: "usr_demo_student",
        name: "Alex Chen",
        email: demoEmail,
        role: "Student",
        avatarColor: "#007370",
        passwordHash: "demo_account",
        createdAt: "Nov 30, 2026"
      };
      nextAccounts = [...accounts, demo];
      setAccounts(nextAccounts);
      writeJson(ACCOUNTS_KEY, nextAccounts);
    }
    setSessionId(demo.id);
    writeJson(SESSION_KEY, demo.id);
  };

  const signOut = () => {
    setSessionId(null);
    writeJson(SESSION_KEY, null);
  };

  const submitTicket: AuthContextValue["submitTicket"] = (payload) => {
    const num = Math.floor(1000 + Math.random() * 9000);
    const created: ContactTicket = {
      ...payload,
      id: `SS-2026-${num}`,
      createdAt: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      })
    };
    const next = [created, ...tickets];
    setTickets(next);
    writeJson(TICKETS_KEY, next);
    return created;
  };

  const updatePrefs = (patch: Partial<AccessibilityPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        tickets,
        prefs,
        signUp,
        signIn,
        signInDemo,
        signOut,
        submitTicket,
        updatePrefs
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}