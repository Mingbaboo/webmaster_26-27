import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, RefreshCw, RotateCw, Shuffle } from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { useToast } from "../context/ToastContext";

interface StudyCard {
  id: string;
  module: "Module 01" | "Module 02" | "Module 03";
  term: string;
  definition: string;
  example: string;
}

const DECK: StudyCard[] = [
  {
    id: "fc-token",
    module: "Module 01",
    term: "Token",
    definition: "A sub-word chunk of text (roughly 3–4 characters on average) mapped to an integer ID before a language model processes it.",
    example: '"unbelievable" splits into chunks like "un", "believ", and "able".'
  },
  {
    id: "fc-overfit",
    module: "Module 01",
    term: "Overfitting",
    definition: "When a model memorizes random noise in its training dataset, producing high training scores but failing badly on unseen test examples.",
    example: "Scoring 99% on homework problems you memorized, then getting 62% on the unit exam."
  },
  {
    id: "fc-temp",
    module: "Module 01",
    term: "Temperature (T)",
    definition: "A sampling dial that scales raw logits before Softmax: lower values make outputs sharp and predictable; higher values flatten probabilities for more variety.",
    example: "Use T ≈ 0.2 for debugging code and T ≈ 0.9 for brainstorming creative story openings."
  },
  {
    id: "fc-attention",
    module: "Module 01",
    term: "Self-Attention",
    definition: "The transformer mechanism that lets every token weigh every other token in a passage to resolve ambiguous context dynamically.",
    example: 'Linking "it" to "trophy" vs. "suitcase" depending on whether the sentence ends in "big" or "small".'
  },
  {
    id: "fc-rag",
    module: "Module 02",
    term: "RAG (Retrieval-Augmented Generation)",
    definition: "Grounding an LLM by supplying verified notes, PDFs, or primary sources directly inside the prompt context so answers stay traceable.",
    example: "Uploading your AP Bio lab packet into NotebookLM so every answer cites a real page."
  },
  {
    id: "fc-rtcf",
    module: "Module 02",
    term: "RTCF Prompting",
    definition: "Structuring a study prompt with four pillars—Role, Task, Context, and Format—so the model acts like a disciplined tutor instead of giving vague fluff.",
    example: '"Act as an AP Calc tutor (R), quiz me on chain rule (T) for 11th grade (C), one question at a time (F)."'
  },
  {
    id: "fc-hallucination",
    module: "Module 03",
    term: "Hallucination",
    definition: "Confident, grammatically fluent output that fabricates facts, quotes, dates, or academic citations because the model predicts plausibility rather than verified truth.",
    example: "Inventing a realistic-looking journal DOI or fake historical telegram."
  },
  {
    id: "fc-bias",
    module: "Module 03",
    term: "Subgroup Recall Gap",
    definition: "A fairness failure where an AI system boasts high overall accuracy while systematically missing qualified cases in an underrepresented group.",
    example: "93% aggregate accuracy masking a 58% detection rate on rural or darker-skinned test subsets."
  }
];

export const FlashcardDeck: React.FC = () => {
  const { state, completeLab, setFlashcardStatus } = useProgress();
  const { pushToast } = useToast();

  const [queue, setQueue] = useState<StudyCard[]>(DECK);
  const [index, setIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const card = queue[index] ?? queue[0];
  const cardStatus = state.flashcards[card.id];
  const knownCount = DECK.filter((c) => state.flashcards[c.id] === "known").length;
  const reviewCount = DECK.filter((c) => state.flashcards[c.id] === "review").length;

  const nextCard = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % queue.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + queue.length) % queue.length);
  };

  const handleMarkKnown = () => {
    setFlashcardStatus(card.id, "known");
    const nextKnownCount =
      cardStatus === "known" ? knownCount : knownCount + 1;

    if (nextKnownCount >= 4) {
      const first = completeLab("flashcard-drill", "sandbox-scientist", 25);
      if (first) {
        pushToast("Study Streak (+25 XP)", "Mastered 4+ AI Literacy flashcards!", "xp");
      }
    }
    window.setTimeout(nextCard, 180);
  };

  /** Simple spaced repetition: re-insert missed card 2 positions ahead */
  const handleNeedReview = () => {
    setFlashcardStatus(card.id, "review");
    setQueue((prev) => {
      const next = [...prev];
      const insertAt = Math.min(next.length, index + 3);
      next.splice(insertAt, 0, card);
      return next.slice(0, 16);
    });
    pushToast("Re-queued for spaced review", `"${card.term}" will return in 2 cards.`, "info");
    window.setTimeout(nextCard, 160);
  };

  const handleShuffle = () => {
    const copy = [...DECK];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setQueue(copy);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <section
      className="flashcard-section"
      aria-labelledby="flashcard-heading"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") nextCard();
        if (e.key === "ArrowLeft") prevCard();
      }}
    >
      <div className="editorial-section-head">
        <div>
          <span className="kicker">
            Spaced-Repetition Drill &bull; {knownCount}/{DECK.length} Known
            {reviewCount > 0 ? ` • ${reviewCount} In Review` : ""}
          </span>
          <h2 id="flashcard-heading">2-Minute AI Vocabulary Flashcards</h2>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleShuffle}>
          <Shuffle size={14} aria-hidden="true" /> Shuffle Deck
        </button>
      </div>

      <div className="fc-layout">
        <div
          className={`fc-scene ${flipped ? "is-flipped" : ""}`}
          onClick={() => setFlipped((f) => !f)}
        >
          <div className="fc-card-3d" aria-live="polite">
            <div className="fc-face fc-front" aria-hidden={flipped}>
              <div className="fc-top-row">
                <span className="tag tag-theme">{card.module}</span>
                <span className="fc-counter">
                  Card {index + 1} of {queue.length}
                  {cardStatus === "known" ? " • Known" : cardStatus === "review" ? " • Review" : ""}
                </span>
              </div>
              <div className="fc-term">{card.term}</div>
              <div className="fc-hint">
                <RotateCw size={14} aria-hidden="true" /> Click card or press Flip to reveal definition
              </div>
            </div>

            <div className="fc-face fc-back" aria-hidden={!flipped}>
              <div className="fc-top-row">
                <span className="tag tag-green">{card.term}</span>
                <span className="fc-counter">Definition</span>
              </div>
              <p className="fc-def">{card.definition}</p>
              <div className="fc-example">
                <strong>Real example:</strong> {card.example}
              </div>
            </div>
          </div>
        </div>

        <div className="fc-controls">
          <div className="action-row" style={{ justifyContent: "space-between", width: "100%" }}>
            <div className="action-row">
              <button type="button" className="btn btn-secondary btn-sm" onClick={prevCard} aria-label="Previous flashcard">
                <ChevronLeft size={16} aria-hidden="true" /> Prev
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                aria-pressed={flipped}
                onClick={() => setFlipped((f) => !f)}
              >
                <RotateCw size={14} aria-hidden="true" /> Flip
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={nextCard} aria-label="Next flashcard">
                Next <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="action-row">
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleNeedReview}>
                <RefreshCw size={14} aria-hidden="true" /> Review Again
              </button>
              <button
                type="button"
                className={`btn btn-sm ${cardStatus === "known" ? "btn-forest" : "btn-primary"}`}
                onClick={handleMarkKnown}
              >
                <Check size={15} aria-hidden="true" />
                {cardStatus === "known" ? "Known (Saved)" : "I Know This"}
              </button>
            </div>
          </div>

          <div className="progress-track" style={{ marginTop: "0.9rem" }}>
            <div
              className="progress-fill"
              style={{ width: `${Math.round((knownCount / DECK.length) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};