import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.css";
import "./styles/editorial-overhaul.css";
import "./styles/craft-layer.css";
import "./styles/wave2-layer.css";
import "./styles/wave3-layer.css";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { ProgressProvider } from "./context/ProgressContext";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { ConceptsPage } from "./pages/ConceptsPage";
import { ToolsPage } from "./pages/ToolsPage";
import { EthicsPage } from "./pages/EthicsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ReferencesPage } from "./pages/ReferencesPage";
import type { PageId } from "./types/schema";

const rootEl = document.getElementById("root");

if (rootEl) {
  const pageAttr = (rootEl.getAttribute("data-page") ?? "home") as PageId;

  const renderPage = (page: PageId): React.ReactNode => {
    switch (page) {
      case "concepts":
        return <ConceptsPage />;
      case "tools":
        return <ToolsPage />;
      case "ethics":
        return <EthicsPage />;
      case "profile":
        return <ProfilePage />;
      case "references":
        return <ReferencesPage />;
      case "home":
      default:
        return <HomePage />;
    }
  };

  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <ToastProvider>
        <AuthProvider>
          <ProgressProvider>
            <Layout currentPage={pageAttr}>{renderPage(pageAttr)}</Layout>
          </ProgressProvider>
        </AuthProvider>
      </ToastProvider>
    </React.StrictMode>
  );
}