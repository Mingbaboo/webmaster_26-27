export type PageId = "home" | "concepts" | "tools" | "ethics" | "profile" | "references";

export type ModuleId = "concepts" | "tools" | "ethics";

export type BadgeId =
  | "foundations"
  | "practitioner"
  | "guardian"
  | "sandbox-scientist"
  | "prompt-engineer"
  | "citation-pro";

export type GradeTrack = "all" | "9-10" | "11-12";
export type SubjectTrack = "general" | "stem" | "humanities";

export interface BadgeDefinition {
  id: BadgeId;
  title: string;
  description: string;
  xpBonus: number;
  category: "Module Mastery" | "Lab Achievement";
}

export interface ProgressState {
  version: number;
  xp: number;
  completedModules: ModuleId[];
  completedLabs: string[];
  badges: BadgeId[];
  savedToolIds: string[];
  track: {
    grade: GradeTrack;
    subject: SubjectTrack;
  };
  storageAvailable: boolean;
}

export interface ConceptCardData {
  id: string;
  tag: string;
  title: string;
  summary: string;
  keyTakeaway: string;
  sourceLabel: string;
  sourceYear: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface TokenCandidate {
  token: string;
  logit: number;
  note: string;
}

export interface TokenPromptPreset {
  id: string;
  prefix: string;
  contextNote: string;
  candidates: TokenCandidate[];
}

export type ToolCategory = "Research" | "Coding" | "Writing & Study" | "STEM & Math" | "Visual & Audio";

export interface ToolEntry {
  id: string;
  name: string;
  category: ToolCategory;
  bestFor: string;
  caution: string;
  costTier: "Free" | "Freemium";
  ageGuidance: string;
  lastChecked: string;
}

export type PolicyZone = "green" | "yellow" | "red";

export interface EthicsScenario {
  id: string;
  title: string;
  subject: string;
  situation: string;
  correctZone: PolicyZone;
  rationale: string;
  safeAlternative: string;
}

export interface FrameworkMappingRow {
  module: string;
  unescoDimension: string;
  unescoLevel: string;
  dolCompetency: string;
  portalArtifact: string;
}

export interface MlaSourceItem {
  id: string;
  citation: string;
  url: string;
}