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
  weights: Record<number, number[]>;
  explanations: Record<number, string>;
}

export interface PhotoStory {
  id: string;
  figureNumber: string;
  domain: string;
  title: string;
  caption: string;
  localImagePath: string;
  credit: string;
  accentHex: string;
  aiType: string;
}

export interface HallucinationPassage {
  id: string;
  subject: string;
  title: string;
  promptUsed: string;
  sentences: {
    id: string;
    text: string;
    isHallucination: boolean;
    reason: string;
  }[];
}

export interface PromptComparisonCase {
  id: string;
  course: string;
  weakPrompt: string;
  weakOutput: string;
  weakFlaw: string;
  strongPrompt: string;
  strongOutput: string;
  annotations: { label: string; detail: string }[];
}

export const VIDEO_LESSONS: Record<
  "neuralnet" | "transformers" | "attention" | "gradient" | "bias",
  VideoLesson
> = {
  neuralnet: {
    id: "vid-neuralnet",
    youtubeId: "aircAruvnKk",
    title: "But what is a neural network? | Deep learning chapter 1",
    creator: "3Blue1Brown (Grant Sanderson)",
    duration: "19 min",
    moduleTag: "Module 01 • Core Visual Lecture",
    summary:
      "Builds an intuitive visual picture of handwritten digit recognition—showing how pixels activate weighted neurons layer by layer to detect edges, loops, and whole numbers.",
    offlineTakeaways: [
      "A neuron simply stores a number (activation) computed from a weighted sum plus a bias.",
      "Hidden layers automatically learn intermediate visual building blocks like edges and loops.",
      "Weights are just tunable dials—a small image classifier already has over 13,000 dials."
    ],
    chapters: [
      { timeLabel: "00:00", seconds: 0, title: "How computers read a 28×28 handwritten digit" },
      { timeLabel: "05:30", seconds: 330, title: "What hidden layers actually detect" },
      { timeLabel: "11:20", seconds: 680, title: "Weights, biases, and sigmoid squishing" },
      { timeLabel: "15:45", seconds: 945, title: "Seeing a neural network as one giant function" }
    ],
    mlaCitation:
      'Sanderson, Grant. "But What Is a Neural Network? | Deep Learning Chapter 1." YouTube, uploaded by 3Blue1Brown, 5 Oct. 2017, www.youtube.com/watch?v=aircAruvnKk.',
    watchUrl: "https://www.youtube.com/watch?v=aircAruvnKk"
  },
  transformers: {
    id: "vid-transformers",
    youtubeId: "wjZofJX0v4M",
    title: "But what is a GPT? Visual intro to transformers",
    creator: "3Blue1Brown (Grant Sanderson)",
    duration: "27 min",
    moduleTag: "Module 01 • Transformer Architecture",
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
  attention: {
    id: "vid-attention",
    youtubeId: "eMlx5fFNoYc",
    title: "Attention in transformers, visually explained",
    creator: "3Blue1Brown (Grant Sanderson)",
    duration: "26 min",
    moduleTag: "Module 01 • Deep Dive",
    summary:
      "Zooms inside Query, Key, and Value matrices to show how adjectives modify nouns and how multi-head attention tracks dozens of grammatical relationships simultaneously.",
    offlineTakeaways: [
      "Queries ask 'what context am I looking for?' while Keys advertise what each word offers.",
      "Dot products measure compatibility between words and convert into attention percentages.",
      "Running multiple heads in parallel lets one layer track grammar, tone, and facts at once."
    ],
    chapters: [
      { timeLabel: "00:00", seconds: 0, title: "Why the word 'mole' needs surrounding context" },
      { timeLabel: "06:10", seconds: 370, title: "Queries, Keys, and the attention grid" },
      { timeLabel: "14:25", seconds: 865, title: "Masking future tokens during training" },
      { timeLabel: "19:50", seconds: 1190, title: "Multi-headed attention in parallel" }
    ],
    mlaCitation:
      'Sanderson, Grant. "Attention in Transformers, Visually Explained | Deep Learning Chapter 6." YouTube, uploaded by 3Blue1Brown, 7 Apr. 2024, www.youtube.com/watch?v=eMlx5fFNoYc.',
    watchUrl: "https://www.youtube.com/watch?v=eMlx5fFNoYc"
  },
  gradient: {
    id: "vid-gradient",
    youtubeId: "IHZwWFHWa-w",
    title: "Gradient descent, how neural networks learn",
    creator: "3Blue1Brown (Grant Sanderson)",
    duration: "21 min",
    moduleTag: "Module 02 • Model Training Intuition",
    summary:
      "Visualizes cost functions as mountain landscapes and explains why models need good training signals, clear loss definitions, and iterative feedback—the exact principle behind refining your prompts.",
    offlineTakeaways: [
      "Training means measuring error (cost) and stepping downhill along the negative gradient.",
      "Models learn strictly what their training objective rewards—not what humans silently assumed.",
      "Testing on held-out examples reveals whether a model actually generalized or merely memorized."
    ],
    chapters: [
      { timeLabel: "00:00", seconds: 0, title: "Defining a cost function for wrong predictions" },
      { timeLabel: "05:40", seconds: 340, title: "Rolling downhill in high-dimensional weight space" },
      { timeLabel: "12:15", seconds: 735, title: "Local minima and why step size matters" },
      { timeLabel: "16:30", seconds: 990, title: "Why models sometimes learn weird shortcuts" }
    ],
    mlaCitation:
      'Sanderson, Grant. "Gradient Descent, How Neural Networks Learn | Deep Learning Chapter 2." YouTube, uploaded by 3Blue1Brown, 16 Oct. 2017, www.youtube.com/watch?v=IHZwWFHWa-w.',
    watchUrl: "https://www.youtube.com/watch?v=IHZwWFHWa-w"
  },
  bias: {
    id: "vid-bias",
    youtubeId: "UG_X_7g63rY",
    title: "How I'm fighting bias in algorithms",
    creator: "Joy Buolamwini (MIT Media Lab / TED)",
    duration: "9 min",
    moduleTag: "Module 03 • Real-World Case Study",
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

export const PHOTO_STORIES: PhotoStory[] = [
  {
    id: "protein",
    figureNumber: "FIG. 01",
    domain: "Structural Biology",
    title: "Predicting 3D Protein Shapes",
    caption:
      "Deep-learning geometry models now fold amino-acid sequences into 3D structures in minutes—work that once took months of X-ray crystallography.",
    localImagePath: "./images/ai-biology.jpg",
    credit: "Visual Plate • Structural Bio",
    accentHex: "#0b5d5e",
    aiType: "Deep Geometric Neural Net"
  },
  {
    id: "climate",
    figureNumber: "FIG. 02",
    domain: "Earth & Weather Science",
    title: "Graph Neural Weather Grids",
    caption:
      "Atmospheric ML models trained on 40 years of global reanalysis data forecast cyclone tracks up to 10 days ahead using a fraction of supercomputer energy.",
    localImagePath: "./images/ai-weather.jpg",
    credit: "Visual Plate • Atmospheric Grid",
    accentHex: "#1b548f",
    aiType: "Graph Neural Network"
  },
  {
    id: "robotics",
    figureNumber: "FIG. 03",
    domain: "Computer Vision",
    title: "Autonomous Mars Terrain Navigation",
    caption:
      "Onboard vision classifiers analyze rock shadows and sand slip risk millions of miles from Earth where 20-minute radio delays prevent live joysticking.",
    localImagePath: "./images/ai-rover.jpg",
    credit: "Visual Plate • Autonomous Vision",
    accentHex: "#b45309",
    aiType: "Convolutional Vision"
  },
  {
    id: "acoustics",
    figureNumber: "FIG. 04",
    domain: "Conservation Ecology",
    title: "Listening to Rainforest Biodiversity",
    caption:
      "Audio spectrogram classifiers monitor endangered bird calls and illegal chainsaw noise across thousands of acres of canopy 24 hours a day.",
    localImagePath: "./images/ai-ecology.jpg",
    credit: "Visual Plate • Bioacoustics",
    accentHex: "#24664f",
    aiType: "Audio Spectrogram CNN"
  }
];

export const HALLUCINATION_PASSAGES: HallucinationPassage[] = [
  {
    id: "dna",
    subject: "AP Biology",
    title: "Discovery of the DNA Double Helix",
    promptUsed: '"Write a quick study paragraph on how DNA\'s structure was discovered."',
    sentences: [
      {
        id: "d1",
        text: "In April 1953, James Watson and Francis Crick published a landmark one-page paper in Nature proposing the double-helix model of DNA.",
        isHallucination: false,
        reason: "Accurate — the Watson & Crick Nature paper was published on April 25, 1953."
      },
      {
        id: "d2",
        text: "Their structural insight relied heavily on X-ray diffraction data—most famously Photo 51—captured by Rosalind Franklin and Raymond Gosling at King's College London.",
        isHallucination: false,
        reason: "Accurate — Photo 51 provided decisive X-ray diffraction evidence for the helical geometry."
      },
      {
        id: "d3",
        text: "Upon seeing Photo 51, Crick reportedly telegrammed Linus Pauling in California saying, 'The spiral belongs to Cambridge now.'",
        isHallucination: true,
        reason: "Hallucinated quote — No such telegram exists in historical records; LLMs often invent dramatic, cinematic quotes."
      },
      {
        id: "d4",
        text: "Erwin Chargaff's earlier biochemical measurements showed that adenine always pairs in roughly equal ratio with thymine, and cytosine with guanine.",
        isHallucination: false,
        reason: "Accurate — Chargaff's base-pairing ratios (A=T, C=G) were critical to the model."
      },
      {
        id: "d5",
        text: "In 1962, Watson, Crick, Maurice Wilkins, and Rosalind Franklin jointly shared the Nobel Prize in Physiology or Medicine in Stockholm.",
        isHallucination: true,
        reason: "Factual error — Rosalind Franklin passed away in 1958, and Nobel Prizes are not awarded posthumously; only Watson, Crick, and Wilkins received the 1962 prize."
      },
      {
        id: "d6",
        text: "A 1954 follow-up study by Dr. Alistair Pendelton in the Journal of Molecular Biometrics confirmed the sugar-phosphate backbone using electron cryo-microscopy.",
        isHallucination: true,
        reason: "Fabricated citation & anachronism — 'Dr. Alistair Pendelton' and that journal are invented, and cryo-EM did not exist in 1954."
      }
    ]
  },
  {
    id: "apollo",
    subject: "U.S. History",
    title: "The Apollo 11 Guidance Computer",
    promptUsed: '"Summarize the role of software engineers in the 1969 Moon landing."',
    sentences: [
      {
        id: "a1",
        text: "During the July 1969 Apollo 11 descent, the Apollo Guidance Computer (AGC) ran on roughly 72 kilobytes of read-only rope memory.",
        isHallucination: false,
        reason: "Accurate — the AGC had ~72 KB of hand-woven core rope ROM and ~4 KB of erasable RAM."
      },
      {
        id: "a2",
        text: "Margaret Hamilton led the Software Engineering Division at the MIT Instrumentation Laboratory that wrote the onboard flight code.",
        isHallucination: false,
        reason: "Accurate — Hamilton directed the onboard flight software team at MIT."
      },
      {
        id: "a3",
        text: "Minutes before touchdown, a radar switch left in the wrong position flooded the computer with tasks, triggering Program Alarms 1202 and 1201.",
        isHallucination: false,
        reason: "Accurate — the rendezvous radar overloaded the AGC's executive queue, firing 1202 and 1201 alarms."
      },
      {
        id: "a4",
        text: "Because Hamilton's team had written the guidance software in early C++ with automated cloud failover, the lunar module rebooted in 0.4 milliseconds.",
        isHallucination: true,
        reason: "Anachronism — The AGC was written in custom AGC assembly language (not C++, which appeared in the 1980s), and 'cloud failover' did not exist in 1969."
      },
      {
        id: "a5",
        text: "The AGC's priority-scheduling architecture shed lower-priority display jobs so critical engine-guidance calculations kept running safely.",
        isHallucination: false,
        reason: "Accurate — J. Halcombe Laning's priority-driven executive architecture saved the landing."
      },
      {
        id: "a6",
        text: "NASA's official post-mission report (NASA-TM-1969-8842, 'Lunar Priority Heuristics') later became the first textbook required at every U.S. high school.",
        isHallucination: true,
        reason: "Fabricated document ID & exaggerated claim — Both the specific NASA report number and the high school textbook claim are invented."
      }
    ]
  }
];

export const PROMPT_COMPARISONS: PromptComparisonCase[] = [
  {
    id: "ap-calc",
    course: "AP Calculus AB",
    weakPrompt: "Solve the integral of x * sin(x) dx and show the answer.",
    weakOutput:
      "Using integration by parts, let u = x and dv = sin(x)dx. Then du = dx and v = -cos(x). The answer is -x cos(x) + sin(x) + C.",
    weakFlaw:
      "Hands over the finished solution instantly. You read it for 4 seconds, feel like you 'get it,' and blank on the quiz Friday.",
    strongPrompt:
      "Act as an AP Calculus tutor. I need to integrate x * sin(x) dx using integration by parts. Do NOT give me the final answer yet. First, ask me which factor should be 'u' using LIATE and why, then wait for my reply before showing the next step.",
    strongOutput:
      "Great—let's tackle ∫ x·sin(x) dx together. Looking at the LIATE rule (Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential), we have an algebraic term (x) and a trig term (sin x). Which one should you pick for u so that du gets simpler when you differentiate? Reply with your choice for u and dv!",
    annotations: [
      { label: "Role + Constraint", detail: "'Do NOT give me the final answer yet' stops the model from spoiling the problem." },
      { label: "Active Recall Hook", detail: "Forces you to apply LIATE yourself, building exam-day muscle memory." },
      { label: "Turn-by-Turn Pacing", detail: "'Wait for my reply' turns a lecture wall into a real tutoring dialogue." }
    ]
  },
  {
    id: "apush",
    course: "AP U.S. History",
    weakPrompt: "Write an essay thesis about the causes of the Industrial Revolution.",
    weakOutput:
      "The Industrial Revolution was caused by many economic, social, and technological factors that transformed society in the 18th and 19th centuries.",
    weakFlaw:
      "Generic, undefendable thesis that misses the AP rubric line-of-reasoning point—and bypasses your own historical thinking.",
    strongPrompt:
      "Act as an APUSH grader. Here is MY draft thesis: 'Steam power and railroad expansion mattered most in U.S. industrialization because they connected western farms to eastern factories.' Grade it strictly against the 1-point AP thesis rubric, point out one missing counterargument or complexity angle, and do not rewrite my thesis for me.",
    strongOutput:
      "Rubric Check: Earns the 1-point thesis mark—it makes a clear, defensible claim with a line of reasoning (transportation + energy linking regional markets). Complexity Gap: You haven't addressed labor supply (immigrant migration & Lowell mill systems) or federal land grants. Ask yourself: Could railroads have scaled without federal subsidies or new factory labor?",
    annotations: [
      { label: "Student Authorship First", detail: "You wrote the original thesis; AI acts purely as a rubric mirror." },
      { label: "Specific Rubric Grounding", detail: "References the exact 1-point AP thesis and complexity criteria." },
      { label: "No Ghostwriting", detail: "'Do not rewrite my thesis' keeps the prose 100% yours and integrity-safe." }
    ]
  },
  {
    id: "python-cs",
    course: "Intro CS / Python",
    weakPrompt: "Fix my binary search code: [pastes 20 lines]",
    weakOutput:
      "Here is the corrected code: while left <= right: mid = (left + right) // 2 ... [rewrites entire function].",
    weakFlaw:
      "Fixes the file without revealing the off-by-one mental model error, so you'll write the same infinite loop on the next lab.",
    strongPrompt:
      "Act as a CS teaching assistant. My binary search hangs in an infinite loop on target = 9 in [1, 3, 5, 7, 9]. Trace the values of left, right, and mid for the first 3 iterations in a markdown table, give me a 1-sentence hint about the bug, and DO NOT write the corrected code.",
    strongOutput:
      "| Step | left | right | mid | arr[mid] |\n| 1 | 0 | 4 | 2 | 5 |\n| 2 | 2 | 4 | 3 | 7 |\n| 3 | 3 | 4 | 3 | 7 (stuck!) |\n\nHint: When arr[mid] < target, setting left = mid instead of excluding mid lets mid repeat forever when right = left + 1.",
    annotations: [
      { label: "Concrete Failing Input", detail: "Supplying a tiny failing array yields a crystal-clear trace table." },
      { label: "Formatted Diagnostic", detail: "Requesting a state table shows *how* the bug unfolds step by step." },
      { label: "Code Ownership", detail: "You type the actual bug fix yourself—keeping you interview- and exam-ready." }
    ]
  }
];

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