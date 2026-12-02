import React, { useId, useMemo, useState } from "react";

interface GlossaryEntry {
  term: string;
  definition: string;
  tip: string;
}

const GLOSSARY: Record<string, GlossaryEntry> = {
  softmax: {
    term: "Softmax",
    definition: "A math function that turns raw neural network scores (logits) into probabilities that add up to 100%.",
    tip: "Dividing logits by Temperature before Softmax controls how adventurous the next-word pick is."
  },
  overfitting: {
    term: "Overfitting",
    definition: "Memorizing random quirks in training data so training accuracy hits ~99% while unseen test accuracy crashes.",
    tip: "Always judge a model by how it scores on held-out test data it has never seen."
  },
  underfitting: {
    term: "Underfitting",
    definition: "Using a model too simple to capture the real pattern, causing low accuracy on both training and test data.",
    tip: "Like fitting a straight line to a U-shaped parabola."
  },
  "self-attention": {
    term: "Self-Attention",
    definition: "A transformer layer that weighs how strongly each word in a passage relates to every other word.",
    tip: "Allows a model to know whether 'it' refers to the trophy or the suitcase."
  },
  token: {
    term: "Token",
    definition: "A sub-word piece of text (usually 3–4 characters) converted into an integer ID before the model runs.",
    tip: "Models read token IDs, not individual alphabet letters."
  },
  tokens: {
    term: "Tokens",
    definition: "Sub-word text chunks mapped to catalog ID numbers inside a language model's vocabulary.",
    tip: "100 English words roughly equal ~130 tokens."
  },
  embedding: {
    term: "Embedding",
    definition: "A list of coordinates (vector) placing a word in high-dimensional space so similar meanings sit close together.",
    tip: "Turns language into geometry you can measure with cosine similarity."
  },
  temperature: {
    term: "Temperature",
    definition: "A dial scaling logit sharpness before sampling: low T = predictable; high T = creative and noisier.",
    tip: "Keep T low for coding or factual study checks."
  },
  rag: {
    term: "RAG (Retrieval-Augmented Generation)",
    definition: "Attaching verified notes, PDFs, or primary sources directly to a prompt so the model cites real text instead of guessing.",
    tip: "Cuts down hallucinations dramatically during research."
  },
  rtcf: {
    term: "RTCF Framework",
    definition: "Role, Task, Context, Format—four building blocks that turn vague prompts into structured study sessions.",
    tip: "Add a guardrail like 'wait for my answer before giving hints.'"
  },
  hallucination: {
    term: "Hallucination",
    definition: "Fluent, confident AI output that fabricates facts, quotes, dates, or academic citations.",
    tip: "Fluency measures statistical likelihood, never factual verification."
  },
  hallucinations: {
    term: "Hallucinations",
    definition: "Plausible-sounding statements, quotes, or sources invented by a language model during next-token prediction.",
    tip: "Always open and verify cited sources independently."
  },
  "gradient descent": {
    term: "Gradient Descent",
    definition: "Using calculus slopes (derivatives) to nudge weights downhill step by step until prediction error drops.",
    tip: "Try it live in the Neuron Sandbox in Module 01."
  },
  transformer: {
    term: "Transformer",
    definition: "The 2017 neural architecture built on parallel self-attention that powers modern large language models.",
    tip: "Replaced slower word-by-word recurrent networks."
  },
  grounding: {
    term: "Source Grounding",
    definition: "Constraining an AI response to verifiable documents supplied in context rather than unverified pretraining memory.",
    tip: "Ask the model to quote exact passages or say 'Not Specified.'"
  }
};

const SORTED_TERMS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const TERM_REGEX = new RegExp(
  `\\b(${SORTED_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);

const GlossChip: React.FC<{ matched: string; entry: GlossaryEntry }> = ({ matched, entry }) => {
  const [open, setOpen] = useState(false);
  const tipId = useId();

  return (
    <span
      className={`gloss-wrap ${open ? "is-open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="gloss-trigger"
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {matched}
      </button>
      {open && (
        <span id={tipId} className="gloss-popover" role="tooltip">
          <strong>{entry.term}</strong>
          <span>{entry.definition}</span>
          <em>{entry.tip}</em>
        </span>
      )}
    </span>
  );
};

interface GlossaryTextProps {
  text: string;
}

export const GlossaryText: React.FC<GlossaryTextProps> = ({ text }) => {
  const segments = useMemo(() => {
    const seen = new Set<string>();
    const out: React.ReactNode[] = [];
    let lastIndex = 0;

    for (const match of text.matchAll(TERM_REGEX)) {
      const idx = match.index ?? 0;
      const raw = match[0];
      const key = raw.toLowerCase();
      const entry = GLOSSARY[key];

      if (!entry || seen.has(entry.term)) {
        continue;
      }

      seen.add(entry.term);
      if (idx > lastIndex) {
        out.push(text.slice(lastIndex, idx));
      }
      out.push(<GlossChip key={`${key}-${idx}`} matched={raw} entry={entry} />);
      lastIndex = idx + raw.length;
    }

    if (lastIndex < text.length) {
      out.push(text.slice(lastIndex));
    }

    return out;
  }, [text]);

  return <>{segments}</>;
};