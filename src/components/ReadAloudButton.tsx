import React, { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";

export const ReadAloudButton: React.FC = () => {
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [supported, setSupported] = useState<boolean>(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!supported) return null;

  const handleToggle = () => {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    const main = document.getElementById("main-content");
    if (!main) return;

    const nodes = main.querySelectorAll("h1, h2, h3, p, li");
    const chunks: string[] = [];
    nodes.forEach((el) => {
      if (el.closest(".no-print, svg, button, .gloss-popover")) return;
      const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
      if (text.length > 3) chunks.push(text);
    });

    const fullText = chunks.join(". ").slice(0, 4500);
    if (!fullText) return;

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.98;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <button
      type="button"
      className="util-btn"
      aria-pressed={speaking}
      aria-label={speaking ? "Stop reading page aloud" : "Read page aloud"}
      title={speaking ? "Stop Read Aloud" : "Read Page Aloud (Browser Speech)"}
      onClick={handleToggle}
    >
      {speaking ? (
        <>
          <Square size={14} aria-hidden="true" />
          <span className="util-hide-sm">Stop</span>
        </>
      ) : (
        <>
          <Volume2 size={15} aria-hidden="true" />
          <span className="util-hide-sm">Listen</span>
        </>
      )}
    </button>
  );
};