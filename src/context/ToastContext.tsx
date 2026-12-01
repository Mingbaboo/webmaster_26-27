import React, { createContext, useCallback, useContext, useState } from "react";
import { AlertCircle, CheckCircle2, Info, Sparkles, X } from "lucide-react";

export type ToastKind = "success" | "info" | "xp" | "warn";

interface ToastItem {
  id: string;
  title: string;
  detail?: string;
  kind: ToastKind;
}

interface ToastContextValue {
  pushToast: (title: string, detail?: string, kind?: ToastKind) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, detail?: string, kind: ToastKind = "info") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, detail, kind }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const renderIcon = (kind: ToastKind) => {
    switch (kind) {
      case "success":
        return <CheckCircle2 size={18} aria-hidden="true" />;
      case "xp":
        return <Sparkles size={18} aria-hidden="true" />;
      case "warn":
        return <AlertCircle size={18} aria-hidden="true" />;
      default:
        return <Info size={18} aria-hidden="true" />;
    }
  };

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div className="toast-viewport" aria-live="polite" aria-atomic="false">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-card toast-${t.kind}`} role="status">
            <span className="toast-icon">{renderIcon(t.kind)}</span>
            <div className="toast-body">
              <strong>{t.title}</strong>
              {t.detail && <p>{t.detail}</p>}
            </div>
            <button
              type="button"
              className="toast-close"
              aria-label="Dismiss notification"
              onClick={() => dismiss(t.id)}
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}