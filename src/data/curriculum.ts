import type {
  BadgeDefinition,
  BadgeId,
  ConceptCardData,
  EthicsScenario,
  FrameworkMappingRow,
  MlaSourceItem,
  ModuleId,
  QuizQuestion,
  TokenPromptPreset,
  ToolEntry
} from "../types/schema";

export const BADGE_CATALOG: Record<BadgeId, BadgeDefinition> = {
  foundations: {
    id: "foundations",
    title: "AI Foundations",
    description: "Scored 80% or higher on the Module 1 AI Concepts mastery check.",
    xpBonus: 100,
    category: "Module Mastery"
  },
  practitioner: {
    id: "practitioner",
    title: "Workflow Strategist",
    description: "Scored 80% or higher on the Module 2 Tools & Prompting check.",
    xpBonus: 100,
    category: "Module Mastery"
  },
  guardian: {
    id: "guardian",
    title: "Ethical Scholar",
    description: "Scored 80% or higher on the Module 3 Ethical AI mastery check.",
    xpBonus: 100,
    category: "Module Mastery"
  },
  "sandbox-scientist": {
    id: "sandbox-scientist",
    title: "Token & Fit Scientist",
    description: "Experimented with Softmax temperature sampling or model fit curves in Lab 1.",
    xpBonus: 35,
    category: "Lab Achievement"
  },
  "prompt-engineer": {
    id: "prompt-engineer",
    title: "RTCF Prompt Architect",
    description: "Engineered a high-scoring structured study prompt in Lab 2.",
    xpBonus: 35,
    category: "Lab Achievement"
  },
  "citation-pro": {
    id: "citation-pro",
    title: "Integrity & Citation Pro",
    description: "Solved classroom policy dilemmas or built an MLA citation in Lab 3.",
    xpBonus: 35,
    category: "Lab Achievement"
  }
};

export const CONCEPTS_CARDS: ConceptCardData[] = [
  {
    id: "hierarchy",
    tag: "Core Hierarchy",
    title: "AI, Machine Learning, Deep Learning & GenAI",
    summary:
      "Artificial Intelligence is the broad umbrella covering any computer system performing tasks associated with human reasoning—including hand-coded rule engines. Machine Learning (ML) is the subset that learns statistical patterns directly from data instead of explicit if-then rules. Deep Learning scales ML using multi-layer neural networks, and Generative AI builds on deep learning architectures like transformers to synthesize new text, code, or media.",
    keyTakeaway: "Every generative model is AI, but rule-based AI systems are not machine learning.",
    sourceLabel: "Stanford CRAFT & Google ML Crash Course",
    sourceYear: "2025"
  },
  {
    id: "learning-modes",
    tag: "Training & Generalization",
    title: "How Models Learn—and Why Overfitting Happens",
    summary:
      "Supervised models train on labeled examples to classify categories or predict numbers, while unsupervised models discover hidden clusters without labels. Engineers split datasets into training, validation, and test sets to measure real-world performance honestly. If a model grows overly complex relative to its dataset, it memorizes noise rather than underlying trends—a failure called overfitting that produces high training scores but poor accuracy on unseen inputs.",
    keyTakeaway: "Always evaluate generalization on unseen test data, never on training data alone.",
    sourceLabel: "Google Machine Learning Crash Course",
    sourceYear: "2025"
  },
  {
    id: "llm-mechanics",
    tag: "Transformer Architecture",
    title: "Tokens, Embeddings, Attention & Hallucinations",
    summary:
      "Large Language Models do not read words like humans or consult a built-in fact encyclopedia. They break text into sub-word chunks called tokens, map each token into a numerical vector (embedding), and use self-attention to weigh which earlier tokens matter most. At every step, the model outputs raw scores (logits) converted via softmax into next-token probabilities. Because it optimizes for plausible continuations rather than verified truth, it can fabricate citations confidently—a phenomenon called hallucination.",
    keyTakeaway: "Fluency measures statistical likelihood, not factual accuracy.",
    sourceLabel: "Vaswani et al. (Attention Is All You Need) & UNESCO",
    sourceYear: "2024"
  }
];

export const TOOLS_CARDS: ConceptCardData[] = [
  {
    id: "rtcf-method",
    tag: "Prompt Engineering",
    title: "The RTCF Framework: Role, Task, Context, Format",
    summary:
      "Vague prompts like 'help me with biology' force a language model to guess your grade level, curriculum, and goal, yielding generic summaries. High-leverage student prompts specify four components: Role (who the AI acts as, such as a Socratic AP Biology tutor), Task (exact cognitive job, like quizzing without giving answers away), Context (your specific topic, rubric, or misconception), and Format (numbered hints, comparison table, or checklist).",
    keyTakeaway: "Specify constraints and ask the model to challenge your reasoning rather than replace it.",
    sourceLabel: "US Dept. of Labor AI Literacy Framework",
    sourceYear: "2026"
  },
  {
    id: "grounding-rag",
    tag: "Verification",
    title: "Grounded (RAG) vs. Ungrounded Responses",
    summary:
      "When you ask an ungrounded chatbot a niche question about a lab report or historical treaty, it relies strictly on compressed weights from pre-training—making subtle date, quote, or equation errors likely. Retrieval-Augmented Generation (RAG) grounds the model by injecting your verified notes, textbook excerpts, or peer-reviewed PDFs into the prompt context first and instructing it to cite exact passages or admit when the source lacks the answer.",
    keyTakeaway: "Supply authoritative sources whenever factual precision matters.",
    sourceLabel: "NIST AI Risk Management Profile",
    sourceYear: "2025"
  },
  {
    id: "subject-workflows",
    tag: "Study Strategy",
    title: "Matching AI Workflows to High School Subjects",
    summary:
      "Effective learners use AI to accelerate active recall rather than bypass cognitive friction. In STEM courses, ask for step-by-step error diagnostics on your own attempted solution instead of final answers. In Humanities, use AI to stress-test your thesis statement for counterarguments or check clarity without letting it rewrite your voice. In Computer Science, ask for explanations of compiler traces and edge-case test inputs while writing core logic yourself.",
    keyTakeaway: "If you could not reproduce the reasoning on a closed-book exam, the workflow failed you.",
    sourceLabel: "UNESCO AI Competency Framework for Students",
    sourceYear: "2024"
  }
];

export const ETHICS_CARDS: ConceptCardData[] = [
  {
    id: "integrity",
    tag: "Academic Integrity",
    title: "Collaboration Boundary & Transparent Attribution",
    summary:
      "Academic integrity hinges on authorship and teacher expectations. Brainstorming study questions, clarifying tough vocabulary, or checking grammar rules typically falls inside safe learning support when permitted. Submitting AI-drafted paragraphs, lab analyses, or problem sets as your original work misrepresents mastery and erodes the skills grades are meant to measure. Whenever a teacher allows AI tools, save your prompt transcript and cite the tool according to MLA guidelines.",
    keyTakeaway: "Verify your syllabus policy first; when in doubt, disclose how you used the tool.",
    sourceLabel: "MLA Style Center — Citing Generative AI",
    sourceYear: "2025"
  },
  {
    id: "bias-privacy",
    tag: "Fairness & Data Safety",
    title: "Algorithmic Bias & Student Data Privacy",
    summary:
      "Because AI systems inherit patterns from massive web archives, they can amplify historical stereotypes in hiring, grading, or image generation—and simply adding more uncurated data does not fix structural bias. Equally critical for teens is data privacy: pasting classmates' names, personal photos, school IDs, or private health details into public consumer chatbots can expose sensitive information or feed future training sets unless enterprise opt-out protections apply.",
    keyTakeaway: "Never paste personally identifiable information (PII) into public AI chat interfaces.",
    sourceLabel: "EU AI Act Risk Overview & UNESCO Ethics Pillar",
    sourceYear: "2025"
  },
  {
    id: "energy-copyright",
    tag: "Society & Sustainability",
    title: "Environmental Footprint & Intellectual Property",
    summary:
      "Training frontier models and serving billions of daily inference queries require substantial electricity and data-center cooling water. Using lightweight search or textbooks for simple lookups reduces unnecessary compute overhead. Simultaneously, generative models trained on copyrighted art, journalism, and code raise unresolved legal and ethical questions around creator compensation and attribution—making human verification and original synthesis indispensable.",
    keyTakeaway: "Use compute intentionally and respect original authors, artists, and researchers.",
    sourceLabel: "International Energy Agency & US Copyright Office",
    sourceYear: "2025"
  }
];

export const TOKEN_PROMPTS: TokenPromptPreset[] = [
  {
    id: "photosynthesis",
    prefix: "During photosynthesis, chloroplasts convert light energy into chemical energy stored in",
    contextNote: "High-certainty factual science continuation (one dominant token).",
    candidates: [
      { token: " glucose", logit: 4.8, note: "Canonical biology answer" },
      { token: " sugars", logit: 3.1, note: "Accurate broader term" },
      { token: " ATP", logit: 2.3, note: "Intermediate energy carrier" },
      { token: " carbohydrates", logit: 1.9, note: "Valid macromolecule class" },
      { token: " moonlight", logit: -0.6, note: "Low-probability hallucination" }
    ]
  },
  {
    id: "story-opening",
    prefix: "The lab lights flickered twice before the autonomous rover silently rolled toward the",
    contextNote: "Creative writing continuation (multiple plausible tokens compete).",
    candidates: [
      { token: " exit", logit: 2.9, note: "Grounded suspense choice" },
      { token: " window", logit: 2.7, note: "Visual cinematic detail" },
      { token: " crater", logit: 2.5, note: "Sci-fi setting pivot" },
      { token: " workbench", logit: 2.1, note: "Realistic robotics lab detail" },
      { token: " nebula", logit: 0.4, note: "Surreal high-temperature leap" }
    ]
  },
  {
    id: "code-bug",
    prefix: "To prevent an off-by-one array index error in a zero-indexed loop, change i <= length to",
    contextNote: "Deterministic programming syntax continuation.",
    candidates: [
      { token: " i < length", logit: 5.2, note: "Exact syntactic fix" },
      { token: " i <= length - 1", logit: 3.8, note: "Equivalent valid fix" },
      { token: " i != length", logit: 1.7, note: "Works when incrementing by 1" },
      { token: " i > 0", logit: -0.4, note: "Incorrect logic bug" },
      { token: " true", logit: -1.8, note: "Infinite loop hazard" }
    ]
  }
];

export const TOOL_DIRECTORY: ToolEntry[] = [
  {
    id: "khanmigo",
    name: "Khanmigo",
    category: "STEM & Math",
    bestFor: "Socratic step-by-step math and science tutoring that guides instead of handing over answers.",
    caution: "Requires checking complex multi-step algebra against your teacher's notation.",
    costTier: "Freemium",
    ageGuidance: "13+ (or school-managed under 18)",
    lastChecked: "Nov 2026"
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    category: "Research",
    bestFor: "Grounded Q&A, study guides, and inline citations built strictly from your uploaded notes or PDFs.",
    caution: "Output quality depends entirely on the accuracy of the source files you upload.",
    costTier: "Free",
    ageGuidance: "13+ with Google account",
    lastChecked: "Nov 2026"
  },
  {
    id: "perplexity",
    name: "Perplexity",
    category: "Research",
    bestFor: "Live web synthesis with clickable numbered footnotes to trace claims back to primary sources.",
    caution: "Always click through to the linked original study; summaries can flatten nuance.",
    costTier: "Freemium",
    ageGuidance: "13+ (parental guidance under 18)",
    lastChecked: "Nov 2026"
  },
  {
    id: "wolfram-alpha",
    name: "Wolfram|Alpha",
    category: "STEM & Math",
    bestFor: "Symbolic calculus, physics unit conversions, and deterministic computation without LLM guessing.",
    caution: "Use step-by-step derivations to check your own work rather than copying homework.",
    costTier: "Freemium",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "elicit",
    name: "Elicit",
    category: "Research",
    bestFor: "Scanning peer-reviewed academic papers for AP Research or science fair literature reviews.",
    caution: "Read the full methodology section of any paper before citing its findings.",
    costTier: "Freemium",
    ageGuidance: "13+ (recommended for 11–12)",
    lastChecked: "Nov 2026"
  },
  {
    id: "desmos",
    name: "Desmos Graphing Suite",
    category: "STEM & Math",
    bestFor: "Interactive function exploration, regression fitting, and visual calculus intuition.",
    caution: "Deterministic math tool—not generative AI—ideal for verifying AI-generated graphs.",
    costTier: "Free",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "vscode-tutor",
    name: "VS Code + Static Linters",
    category: "Coding",
    bestFor: "Catching TypeScript, Python, and C++ syntax or type bugs deterministically while coding.",
    caution: "Turn off auto-complete suggestions during exam prep so you retain syntax fluency.",
    costTier: "Free",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "replit-explain",
    name: "Python Tutor Visualizer",
    category: "Coding",
    bestFor: "Stepping line-by-line through memory frames, recursion stacks, and pointer references.",
    caution: "Keep test inputs small so execution traces stay readable.",
    costTier: "Free",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "anki-fsrs",
    name: "Anki (FSRS Spaced Repetition)",
    category: "Writing & Study",
    bestFor: "Algorithmic flashcard scheduling optimized around your personal forgetting curve.",
    caution: "Write your own cards in plain words; auto-generated decks rarely stick as well.",
    costTier: "Free",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "hemingway",
    name: "Hemingway Editor",
    category: "Writing & Study",
    bestFor: "Spotting passive voice, dense clauses, and readability bottlenecks in draft essays.",
    caution: "Treat readability flags as suggestions—academic arguments sometimes need nuance.",
    costTier: "Freemium",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "zotero",
    name: "Zotero",
    category: "Research",
    bestFor: "Managing real bibliographic metadata and exporting accurate MLA 9th edition works cited.",
    caution: "Double-check auto-scraped publisher dates and capitalization on web articles.",
    costTier: "Free",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "teachable-machine",
    name: "Google Teachable Machine",
    category: "Visual & Audio",
    bestFor: "Training browser-based image, audio, or pose classifiers with zero code to see bias and overfitting firsthand.",
    caution: "Test with varied lighting and backgrounds to expose dataset shortcuts.",
    costTier: "Free",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "tensorflow-playground",
    name: "TensorFlow Playground",
    category: "Visual & Audio",
    bestFor: "Manipulating neural network layers, learning rates, and regularization live in the browser.",
    caution: "Focus on how validation loss diverges from training loss when adding too many neurons.",
    costTier: "Free",
    ageGuidance: "All high school grades",
    lastChecked: "Nov 2026"
  },
  {
    id: "otter-notes",
    name: "Local Accessibility Captions",
    category: "Writing & Study",
    bestFor: "Live captioning and structured review notes for students with auditory processing needs.",
    caution: "Never record a classroom lecture without explicit teacher and school permission.",
    costTier: "Freemium",
    ageGuidance: "Check district recording policy",
    lastChecked: "Nov 2026"
  },
  {
    id: "socratic-rubric",
    name: "Self-Check Rubric Prompts",
    category: "Writing & Study",
    bestFor: "Pasting your own completed draft + teacher rubric to ask for blind spots before revising yourself.",
    caution: "Do not ask the model to rewrite sentences for you; apply edits in your own voice.",
    costTier: "Free",
    ageGuidance: "13+ (with teacher approval)",
    lastChecked: "Nov 2026"
  }
];

export const ETHICS_SCENARIOS: EthicsScenario[] = [
  {
    id: "apush-outline",
    title: "AP U.S. History DBQ Practice",
    subject: "History",
    situation:
      "Your teacher posted an ungraded practice DBQ prompt. You write your own thesis and body outline first, then ask a chatbot to act as an AP grader and list two historical counterarguments you missed—without writing any essay prose.",
    correctZone: "green",
    rationale:
      "You originated the intellectual work and used AI strictly for formative feedback on ungraded exam prep, strengthening your own analytical skills.",
    safeAlternative: "Keep the conversation log if your class uses an AI reflection sheet."
  },
  {
    id: "lab-analysis",
    title: "Physics Lab Conclusion Rewrite",
    subject: "AP Physics",
    situation:
      "You collected real friction data in lab, but it is 11:30 PM. You paste your raw table into an AI chat and tell it: 'Write a 3-paragraph error analysis and conclusion in formal scientific tone,' then paste its output into your lab report.",
    correctZone: "red",
    rationale:
      "Interpreting experimental error and synthesizing conclusions are core graded learning objectives. Submitting AI-authored analysis as your own violates academic integrity.",
    safeAlternative:
      "Write your own bullet-point error analysis first, then ask the tool to check whether your physics terminology is clear—if your teacher permits editing aid."
  },
  {
    id: "spanish-vocab",
    title: "World Language Grammar Clarification",
    subject: "Spanish 3",
    situation:
      "Before a graded writing assessment at home, your syllabus says 'no online translators or AI drafting.' You are unsure whether to use preterite or imperfect for a specific sentence, so you ask a chatbot to translate your English paragraph into Spanish.",
    correctZone: "red",
    rationale:
      "Translating a graded paragraph bypasses both the explicit syllabus prohibition and the language production skill being evaluated.",
    safeAlternative:
      "Ask for general grammar rules and three unrelated example sentences comparing preterite vs. imperfect, or review your class notes."
  },
  {
    id: "coding-debug",
    title: "CS Project Compiler Bug",
    subject: "Computer Science",
    situation:
      "Your teacher allows 'AI debugging help with disclosure.' Your sorting function throws an index-out-of-bounds error. You paste only the error message and your 10-line loop, ask why it fails without giving the fixed code, fix it yourself, and add a comment crediting the hint.",
    correctZone: "yellow",
    rationale:
      "This sits in the Yellow (Conditional) zone: it is ethical and productive specifically because the teacher permitted debugging help, you preserved authorship of the fix, and you disclosed the assistance.",
    safeAlternative:
      "Always verify you can trace the fixed loop by hand on a whiteboard before submitting."
  }
];

export const QUIZZES: Record<ModuleId, QuizQuestion[]> = {
  concepts: [
    {
      id: "c1",
      prompt: "Which system is an example of Artificial Intelligence that is NOT Machine Learning?",
      options: [
        "A spam classifier trained on 50,000 labeled emails",
        "A chess engine relying strictly on hand-written evaluation rules and tree search",
        "A 50-layer convolutional neural network detecting road signs",
        "A transformer model trained on web text to answer questions"
      ],
      answerIndex: 1,
      explanation:
        "Rule-based engines count as classic AI, whereas Machine Learning specifically infers patterns from training data."
    },
    {
      id: "c2",
      prompt: "A student model scores 99% accuracy on training data but drops to 68% on unseen test data. What happened?",
      options: [
        "Underfitting — the model is too simple to capture the trend",
        "Overfitting — the model memorized noise in the training set",
        "Tokenization failure — the vocabulary size was too small",
        "High temperature — random sampling distorted the labels"
      ],
      answerIndex: 1,
      explanation:
        "A large gap between high training performance and low validation/test performance is the hallmark of overfitting."
    },
    {
      id: "c3",
      prompt: "What happens to a language model's next-token probability distribution when you lower Temperature from 1.2 to 0.2?",
      options: [
        "Probabilities flatten out, making rare words much more likely",
        "The model switches from unsupervised learning to reinforcement learning",
        "Probability mass concentrates sharply on the highest-scoring token, making outputs more predictable",
        "The model checks an external search engine before generating"
      ],
      answerIndex: 2,
      explanation:
        "Dividing logits by a smaller temperature T amplifies differences between scores before softmax, making the top token dominate."
    },
    {
      id: "c4",
      prompt: "Why can a generative AI chatbot state a completely false historical date with confident, fluent prose?",
      options: [
        "It intentionally tries to trick students during exams",
        "It predicts statistically plausible next tokens rather than consulting a verified truth database",
        "Its training set contained zero historical dates",
        "It always sets temperature to zero during historical queries"
      ],
      answerIndex: 1,
      explanation:
        "LLMs optimize for fluent token sequences learned from patterns—not built-in fact verification—which causes hallucinations."
    },
    {
      id: "c5",
      prompt: "Predicting tomorrow's exact high temperature in degrees Celsius from past weather sensors is an example of:",
      options: [
        "Supervised regression",
        "Supervised classification",
        "Unsupervised clustering",
        "Prompt injection"
      ],
      answerIndex: 0,
      explanation:
        "Because the target output is a continuous numeric value learned from labeled historical records, it is supervised regression."
    }
  ],
  tools: [
    {
      id: "t1",
      prompt: "Which four pillars make up the RTCF structured prompting method?",
      options: [
        "Randomness, Tokens, Citations, Filtering",
        "Role, Task, Context, Format",
        "Research, Training, Coding, Feedback",
        "Rubric, Timing, Clarity, Facts"
      ],
      answerIndex: 1,
      explanation:
        "Specifying Role, Task, Context, and Format removes ambiguity and gives you reproducible, high-value study outputs."
    },
    {
      id: "t2",
      prompt: "When is Retrieval-Augmented Generation (RAG) superior to relying on an ungrounded chatbot's memory?",
      options: [
        "When you want the chatbot to invent a fictional short story",
        "When answers must stay strictly faithful to your specific textbook chapter, lab notes, or recent policy",
        "When you want higher randomness in brainstorming",
        "When you do not have access to any source documents"
      ],
      answerIndex: 1,
      explanation:
        "RAG grounds the model in verified source passages supplied at query time, dramatically cutting fabrication risk."
    },
    {
      id: "t3",
      prompt: "Which prompt best supports active recall when studying for an AP Chemistry exam?",
      options: [
        "Explain all of thermodynamics in three paragraphs.",
        "Give me the final answers to these 10 practice problems.",
        "Act as an AP Chemistry tutor. Ask me one stoichiometry problem at a time, wait for my attempt, and give only a hint if I miss a step.",
        "Summarize chapter 6 quickly."
      ],
      answerIndex: 2,
      explanation:
        "Forcing retrieval practice with step-by-step hints builds genuine retention rather than passive reading."
    },
    {
      id: "t4",
      prompt: "Why is a deterministic tool like Wolfram|Alpha or Desmos often paired with an LLM in STEM workflows?",
      options: [
        "Deterministic engines compute exact symbolic math without token-prediction arithmetic errors",
        "LLMs cannot output numbers at all",
        "Graphing calculators require paid subscriptions",
        "Deterministic tools automatically write essay introductions"
      ],
      answerIndex: 0,
      explanation:
        "Language models predict text rather than executing exact algebra, so verifying calculations with deterministic math engines catches silent errors."
    },
    {
      id: "t5",
      prompt: "What is the most reliable habit to catch subtle hallucinations in an AI-generated study guide?",
      options: [
        "Ask the same chatbot 'Are you sure?'",
        "Regenerate the response at a higher temperature",
        "Cross-check key dates, formulas, and quotes independently against your textbook or primary sources",
        "Copy the bolded sentences only"
      ],
      answerIndex: 2,
      explanation:
        "Chatbots frequently double down or flip arbitrarily when asked 'Are you sure?'; independent source verification is the real safeguard."
    }
  ],
  ethics: [
    {
      id: "e1",
      prompt: "A student pastes a spreadsheet containing classmates' full names, grades, and home addresses into a public chatbot to compute averages. What is the primary ethical violation?",
      options: [
        "Overfitting",
        "Data privacy breach involving personally identifiable information (PII)",
        "Copyright infringement",
        "Low temperature sampling"
      ],
      answerIndex: 1,
      explanation:
        "Sensitive personal records belonging to peers should never be uploaded to consumer AI tools where data may be logged or reused."
    },
    {
      id: "e2",
      prompt: "An automated scholarship screening model trained on 15 years of past awards systematically scores applicants from rural schools lower. What is the strongest fix?",
      options: [
        "Simply double the size of the same historical dataset",
        "Hide the model's outputs from human reviewers",
        "Audit disparate outcomes by group, address biased features/training data, and maintain human oversight",
        "Increase the learning rate during training"
      ],
      answerIndex: 2,
      explanation:
        "More biased data reproduces bias; mitigating algorithmic unfairness requires auditing, dataset/feature intervention, and human accountability."
    },
    {
      id: "e3",
      prompt: "Under MLA generative AI citation guidance, what should you place at the start of the Works Cited entry when citing an AI response?",
      options: [
        "The AI company's CEO as the human author",
        "A concise description of the prompt in quotation marks (since AI is not credited as an author)",
        "Only the homepage URL with no date",
        "Your own name as the author"
      ],
      answerIndex: 1,
      explanation:
        "MLA recommends starting with a description of the prompt rather than listing the AI tool as an author, followed by the tool name, version, publisher, date, and URL."
    },
    {
      id: "e4",
      prompt: "In a Green / Yellow / Red classroom policy framework, what defines a 'Yellow' AI use case?",
      options: [
        "Always allowed without asking",
        "Always banned across all schools",
        "Permitted only under specific teacher conditions—such as brainstorming or debugging—with transparent disclosure",
        "Only allowed on final exams"
      ],
      answerIndex: 2,
      explanation:
        "Yellow tasks depend on assignment goals and require checking teacher rules plus disclosing how the tool assisted."
    },
    {
      id: "e5",
      prompt: "Why do ethics frameworks recommend matching tool size to the task (for example, using a quick lookup or notes before running massive reasoning models)?",
      options: [
        "Large-scale AI inference consumes noticeably more electricity and cooling water than simple deterministic tools",
        "Textbooks are legally required to be used before browsers",
        "Small lookups cannot run on Wi-Fi",
        "Large models cannot read plain English"
      ],
      answerIndex: 0,
      explanation:
        "Choosing proportionate tools saves energy and water while often returning faster, verified answers."
    }
  ]
};

export const FRAMEWORK_MAPPINGS: FrameworkMappingRow[] = [
  {
    module: "Module 1: AI Concepts",
    unescoDimension: "AI Techniques and Applications",
    unescoLevel: "Understand",
    dolCompetency: "Understand AI Principles",
    portalArtifact: "3 Cited Concept Cards + Softmax Token & Overfitting Lab + Mastery Quiz"
  },
  {
    module: "Module 2: Practical Tools",
    unescoDimension: "AI System Design & Human-Centered Mindset",
    unescoLevel: "Apply",
    dolCompetency: "Explore AI Uses & Direct AI Effectively",
    portalArtifact: "RTCF Prompt Scorer + Grounded (RAG) Toggle + 15-Tool Vetted Directory"
  },
  {
    module: "Module 3: Ethical AI",
    unescoDimension: "Ethics of AI",
    unescoLevel: "Apply / Create",
    dolCompetency: "Evaluate AI Outputs & Use AI Responsibly",
    portalArtifact: "Traffic-Light Policy Matrix + 4 Classroom Dilemmas + MLA Citation Generator"
  }
];

export const MLA_SOURCES: MlaSourceItem[] = [
  {
    id: "unesco",
    citation:
      "UNESCO. AI Competency Framework for Students. United Nations Educational, Scientific and Cultural Organization, 2024.",
    url: "https://www.unesco.org/en/articles/ai-competency-framework-students"
  },
  {
    id: "dol",
    citation:
      "United States Department of Labor, Employment and Training Administration. AI Literacy Framework. Feb. 2026.",
    url: "https://www.dol.gov/newsroom/releases/eta/eta20260213"
  },
  {
    id: "google-mlcc",
    citation:
      "Google for Developers. Machine Learning Crash Course: Classification, Overfitting, Embeddings, and Large Language Models. 2025.",
    url: "https://developers.google.com/machine-learning/crash-course"
  },
  {
    id: "craft",
    citation:
      "Stanford Graduate School of Education. CRAFT: Classroom-Ready Resources About AI for Teaching. Stanford University, 2025.",
    url: "https://craft.stanford.edu/"
  },
  {
    id: "mla-ai",
    citation:
      "Modern Language Association. \"How Do I Cite Generative AI in MLA Style?\" MLA Style Center, updated 2025.",
    url: "https://style.mla.org/citing-generative-ai/"
  },
  {
    id: "nist",
    citation:
      "National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0) & Generative AI Profile. U.S. Department of Commerce, 2024.",
    url: "https://www.nist.gov/itl/ai-risk-management-framework"
  },
  {
    id: "wcag",
    citation:
      "World Wide Web Consortium (W3C). Web Content Accessibility Guidelines (WCAG) 2.2. W3C Recommendation, 2023.",
    url: "https://www.w3.org/TR/WCAG22/"
  }
];