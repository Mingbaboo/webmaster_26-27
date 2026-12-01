export interface VideoChapter {
  timeLabel: string;
  seconds: number;
  title: string;
}

export interface VideoLesson {
  id: string;
  youtubeId: string;
  title: string;
  creator: string;
  duration: string;
  moduleTag: string;
  summary: string;
  offlineTakeaways: string[];
  chapters: VideoChapter[];
  mlaCitation: string;
  watchUrl: string;
}

export interface TimelineMilestone {
  year: string;
  label: string;
  headline: string;
  era: "Symbolic AI" | "Statistical ML" | "Deep Learning" | "Generative Era";
  detail: string;
  whyItMatters: string;
}

export interface AttentionSentence {
  id: string;
  label: string;
  tokens: string[];
  defaultFocusIndex: number;
  /** weights[focusTokenIdx] = array of weights across all tokens (sum ~ 1.0) */
  weights: Record<number, number[]>;
  explanations: Record<number, string>;
}

export const VIDEO_LESSONS: Record<"transformers" | "bias", VideoLesson> = {
  transformers: {
    id: "vid-transformers",
    youtubeId: "wjZofJX0v4M",
    title: "But what is a GPT? Visual intro to transformers",
    creator: "3Blue1Brown (Grant Sanderson)",
    duration: "27 min (key excerpts indexed)",
    moduleTag: "Module 01 Visual Companion",
    summary:
      "Walks step-by-step through how raw text splits into tokens, enters high-dimensional embedding space, passes through attention blocks, and outputs next-token probabilities.",
    offlineTakeaways: [
      "Tokens map into vectors where geometric directions encode semantic meaning.",
      "Self-attention lets words update their meaning dynamically based on surrounding context.",
      "Final predictions are probability distributions shaped by temperature—never rigid lookup tables."
    ],
    chapters: [
      { timeLabel: "00:00", seconds: 0, title: "What next-token prediction actually does" },
      { timeLabel: "08:15", seconds: 495, title: "Tokens and word embeddings as vectors" },
      { timeLabel: "16:40", seconds: 1000, title: "Why context changes vector meaning (Attention)" },
      { timeLabel: "22:10", seconds: 1330, title: "Softmax & Temperature at the output layer" }
    ],
    mlaCitation:
      'Sanderson, Grant. "But What Is a GPT? Visual Intro to Transformers | Deep Learning, Chapter 5." YouTube, uploaded by 3Blue1Brown, 1 Apr. 2024, www.youtube.com/watch?v=wjZofJX0v4M.',
    watchUrl: "https://www.youtube.com/watch?v=wjZofJX0v4M"
  },
  bias: {
    id: "vid-bias",
    youtubeId: "UG_X_7g63rY",
    title: "How I'm fighting bias in algorithms",
    creator: "Joy Buolamwini (MIT Media Lab / TED)",
    duration: "9 min",
    moduleTag: "Module 03 Case Study",
    summary:
      "Demonstrates how commercial computer-vision models failed to recognize darker-skinned faces due to unrepresentative training sets—and outlines concrete steps for auditing algorithmic fairness.",
    offlineTakeaways: [
      "Training sets mirror historical blind spots; uncurated scale alone cannot fix bias.",
      "High overall accuracy can mask severe error disparities across demographic subgroups.",
      "Accountable AI requires inclusive datasets, subgroup testing, and human oversight."
    ],
    chapters: [
      { timeLabel: "00:00", seconds: 0, title: "When facial detection fails to see a human face" },
      { timeLabel: "02:50", seconds: 170, title: "How training data creates 'the coded gaze'" },
      { timeLabel: "05:30", seconds: 330, title: "Why benchmark audits matter in high-stakes AI" },
      { timeLabel: "07:10", seconds: 430, title: "Three principles for inclusive AI engineering" }
    ],
    mlaCitation:
      'Buolamwini, Joy. "How I\'m Fighting Bias in Algorithms." YouTube, uploaded by TED, 29 Mar. 2017, www.youtube.com/watch?v=UG_X_7g63rY.',
    watchUrl: "https://www.youtube.com/watch?v=UG_X_7g63rY"
  }
};

export const AI_TIMELINE: TimelineMilestone[] = [
  {
    year: "1950",
    label: "Turing Test",
    headline: "Alan Turing proposes the Imitation Game",
    era: "Symbolic AI",
    detail:
      'In "Computing Machinery and Intelligence," Turing reframed "Can machines think?" into an observable behavioral test of conversational indistinguishability.',
    whyItMatters: "Set the foundational debate between human-like fluency and true understanding."
  },
  {
    year: "1956",
    label: "Dartmouth",
    headline: 'The term "Artificial Intelligence" is coined',
    era: "Symbolic AI",
    detail:
      "John McCarthy, Marvin Minsky, Claude Shannon, and Nathan Rochester convened the Dartmouth summer workshop, formally founding AI as an academic field.",
    whyItMatters: "Launched decades of symbolic logic, search trees, and early expert systems."
  },
  {
    year: "1966",
    label: "ELIZA",
    headline: "First rule-based conversational script",
    era: "Symbolic AI",
    detail:
      "Joseph Weizenbaum's pattern-matching script mimicked a therapist using hand-written keyword rules with zero machine learning or comprehension.",
    whyItMatters: 'Revealed the "ELIZA effect"—humans easily project empathy onto simple text output.'
  },
  {
    year: "1997",
    label: "Deep Blue",
    headline: "IBM defeats world chess champion Garry Kasparov",
    era: "Symbolic AI",
    detail:
      "Custom silicon evaluated 200 million board positions per second using alpha-beta tree search and expert-crafted heuristics.",
    whyItMatters: "Proved brute-force symbolic search could beat humans in closed-rule games."
  },
  {
    year: "2012",
    label: "AlexNet",
    headline: "GPU-trained deep neural network wins ImageNet",
    era: "Deep Learning",
    detail:
      "A deep convolutional network trained on GPUs slashed image-recognition error rates dramatically, igniting the modern deep-learning boom.",
    whyItMatters: "Showed that layered neural networks + large datasets + GPUs beat hand-coded features."
  },
  {
    year: "2017",
    label: "Transformers",
    headline: '"Attention Is All You Need" introduces self-attention',
    era: "Deep Learning",
    detail:
      "Researchers replaced slow sequential recurrence with parallel multi-head self-attention, letting models connect distant words across long passages.",
    whyItMatters: "Created the direct architectural backbone behind every modern LLM."
  },
  {
    year: "2022–26",
    label: "Frontier LLMs",
    headline: "Multimodal reasoning & classroom integration",
    era: "Generative Era",
    detail:
      "Instruction-tuned transformers, retrieval grounding (RAG), and multimodal models moved from research labs into everyday schools and code editors.",
    whyItMatters: "Made AI literacy—verification, prompting, and ethics—an essential core skill."
  }
];

export const ATTENTION_SENTENCES: AttentionSentence[] = [
  {
    id: "trophy-big",
    label: 'Sentence A: "...because it was too BIG"',
    tokens: ["The", "trophy", "wouldn't", "fit", "in", "the", "suitcase", "because", "it", "was", "too", "big."],
    defaultFocusIndex: 8,
    weights: {
      1: [0.08, 0.34, 0.14, 0.12, 0.02, 0.02, 0.08, 0.03, 0.09, 0.02, 0.02, 0.04],
      6: [0.02, 0.09, 0.06, 0.16, 0.14, 0.11, 0.28, 0.03, 0.05, 0.02, 0.02, 0.02],
      8: [0.02, 0.44, 0.05, 0.06, 0.01, 0.01, 0.09, 0.04, 0.06, 0.03, 0.04, 0.15],
      11: [0.01, 0.31, 0.08, 0.14, 0.01, 0.01, 0.12, 0.04, 0.13, 0.03, 0.08, 0.04]
    },
    explanations: {
      1: '"trophy" attends strongly to "wouldn\'t" and "fit" to establish itself as the object being placed inside.',
      6: '"suitcase" links to "in" and "fit", defining the container role in the clause.',
      8: 'Because the final adjective is "big.", self-attention routes 44% of "it"\'s weight to "trophy" and 15% to "big."—resolving the pronoun without hand-coded grammar rules.',
      11: '"big." pulls context from both "trophy" (31%) and "fit" (14%) to explain why placement failed.'
    }
  },
  {
    id: "trophy-small",
    label: 'Sentence B: "...because it was too SMALL"',
    tokens: ["The", "trophy", "wouldn't", "fit", "in", "the", "suitcase", "because", "it", "was", "too", "small."],
    defaultFocusIndex: 8,
    weights: {
      1: [0.08, 0.34, 0.14, 0.12, 0.02, 0.02, 0.08, 0.03, 0.09, 0.02, 0.02, 0.04],
      6: [0.02, 0.08, 0.06, 0.15, 0.14, 0.1, 0.26, 0.03, 0.1, 0.02, 0.02, 0.02],
      8: [0.01, 0.08, 0.05, 0.06, 0.02, 0.02, 0.47, 0.04, 0.06, 0.03, 0.03, 0.13],
      11: [0.01, 0.09, 0.08, 0.15, 0.02, 0.01, 0.36, 0.04, 0.12, 0.03, 0.06, 0.03]
    },
    explanations: {
      1: '"trophy" still anchors the subject of the first clause, awaiting context from the rest of the sentence.',
      6: '"suitcase" connects tightly to "in", "fit", and the downstream pronoun "it".',
      8: 'Changing a single word from "big." to "small." flips self-attention: 47% of "it"\'s weight now locks onto "suitcase" instead of "trophy".',
      11: '"small." attends heavily to "suitcase" (36%), confirming the container is the limiting constraint.'
    }
  }
];