import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import type { BadgeId, GradeTrack, ModuleId, SubjectTrack } from "../types/schema";

export const CORE_LAB_IDS = [
  "hero-tokenizer",
  "flashcard-drill",
  "neural-sandbox",
  "embedding-compass",
  "vision-kernel-lab",
  "attention-lab",
  "temperature-lab",
  "prompt-upgrader",
  "hallucination-spotter",
  "bias-dataset-lab",
  "ethics-lab",
  "disclosure-builder"
] as const;

export const DAILY_GOAL_XP = 50;

export interface ProgressState {
  xp: number;
  completedModules: ModuleId[];
  completedLabs: string[];
  badges: BadgeId[];
  savedToolIds: string[];
  activeDates: string[];
  dailyXp: Record<string, number>;
  flashcards: Record<string, "known" | "review">;
  track: {
    grade: GradeTrack;
    subject: SubjectTrack;
  };
  storageAvailable: boolean;
}

export interface ExportedProgressBundle {
  schema: "scholarstack-progress-v1";
  exportedAt: string;
  learnerName: string;
  learnerRole: string;
  progress: Omit<ProgressState, "storageAvailable">;
}

interface ScopedProgress {
  scope: string;
  data: ProgressState;
}

interface ProgressContextValue {
  state: ProgressState;
  level: number;
  levelTitle: string;
  levelProgressPct: number;
  currentStreak: number;
  todayXp: number;
  dailyGoalXp: number;
  completedCoreLabsCount: number;
  totalCoreLabsCount: number;
  completeModule: (moduleId: ModuleId, badgeId: BadgeId, xpReward: number) => boolean;
  completeLab: (labId: string, badgeId: BadgeId, xpReward: number) => boolean;
  setFlashcardStatus: (cardId: string, status: "known" | "review") => void;
  toggleSavedTool: (toolId: string) => void;
  setTrack: (grade: GradeTrack, subject: SubjectTrack) => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; error?: string };
  loadJudgeDemo: () => void;
  resetProgress: () => void;
}

const STORAGE_PREFIX = "scholarstack_progress_v2_";

export function toLocalIsoDate(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getLevelTitle(level: number): string {
  if (level <= 1) return "AI Observer";
  if (level === 2) return "Token Explorer";
  if (level === 3) return "Prompt Architect";
  if (level === 4) return "Fairness Auditor";
  return "AI Literacy Fellow";
}

function computeStreak(activeDates: string[]): number {
  if (activeDates.length === 0) return 0;
  const set = new Set(activeDates);
  const cursor = new Date();
  if (!set.has(toLocalIsoDate(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (set.has(toLocalIsoDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function checkStorageAvailable(): boolean {
  try {
    const k = "__ss_test__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

function createEmptyState(storageAvailable: boolean): ProgressState {
  return {
    xp: 0,
    completedModules: [],
    completedLabs: [],
    badges: [],
    savedToolIds: [],
    activeDates: [],
    dailyXp: {},
    flashcards: {},
    track: { grade: "all", subject: "general" },
    storageAvailable
  };
}

function loadForScope(scope: string): ProgressState {
  const available = checkStorageAvailable();
  const empty = createEmptyState(available);
  if (!available) return empty;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${scope}`);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...empty,
      ...parsed,
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      savedToolIds: Array.isArray(parsed.savedToolIds) ? parsed.savedToolIds : [],
      activeDates: Array.isArray(parsed.activeDates) ? parsed.activeDates : [],
      dailyXp: parsed.dailyXp && typeof parsed.dailyXp === "object" ? parsed.dailyXp : {},
      flashcards: parsed.flashcards && typeof parsed.flashcards === "object" ? parsed.flashcards : {},
      track: parsed.track ?? empty.track,
      storageAvailable: true
    };
  } catch {
    return empty;
  }
}

function addActivityToday(prev: ProgressState, xpDelta: number): Pick<ProgressState, "activeDates" | "dailyXp"> {
  const today = toLocalIsoDate();
  const activeDates = prev.activeDates.includes(today)
    ? prev.activeDates
    : [...prev.activeDates, today];
  const dailyXp = {
    ...prev.dailyXp,
    [today]: (prev.dailyXp[today] ?? 0) + xpDelta
  };
  return { activeDates, dailyXp };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const activeScope = user?.id ?? "guest";

  const [scoped, setScoped] = useState<ScopedProgress>(() => ({
    scope: activeScope,
    data: loadForScope(activeScope)
  }));

  useEffect(() => {
    setScoped({
      scope: activeScope,
      data: loadForScope(activeScope)
    });
  }, [activeScope]);

  useEffect(() => {
    if (!scoped.data.storageAvailable) return;
    try {
      window.localStorage.setItem(
        `${STORAGE_PREFIX}${scoped.scope}`,
        JSON.stringify(scoped.data)
      );
    } catch {
      // Ignore quota failures
    }
  }, [scoped]);

  const state = scoped.data;

  const updateState = (updater: (prev: ProgressState) => ProgressState) => {
    setScoped((prev) => ({
      scope: prev.scope,
      data: updater(prev.data)
    }));
  };

  const completeModule = (moduleId: ModuleId, badgeId: BadgeId, xpReward: number): boolean => {
    const alreadyDone = state.completedModules.includes(moduleId);
    updateState((prev) => {
      if (prev.completedModules.includes(moduleId)) {
        return { ...prev, ...addActivityToday(prev, 0) };
      }
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedModules: [...prev.completedModules, moduleId],
        badges: prev.badges.includes(badgeId) ? prev.badges : [...prev.badges, badgeId],
        ...addActivityToday(prev, xpReward)
      };
    });
    return !alreadyDone;
  };

  const completeLab = (labId: string, badgeId: BadgeId, xpReward: number): boolean => {
    const alreadyDone = state.completedLabs.includes(labId);
    updateState((prev) => {
      if (prev.completedLabs.includes(labId)) {
        return { ...prev, ...addActivityToday(prev, 0) };
      }
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedLabs: [...prev.completedLabs, labId],
        badges: prev.badges.includes(badgeId) ? prev.badges : [...prev.badges, badgeId],
        ...addActivityToday(prev, xpReward)
      };
    });
    return !alreadyDone;
  };

  const setFlashcardStatus = (cardId: string, status: "known" | "review") => {
    updateState((prev) => ({
      ...prev,
      flashcards: { ...prev.flashcards, [cardId]: status },
      ...addActivityToday(prev, 0)
    }));
  };

  const toggleSavedTool = (toolId: string) => {
    updateState((prev) => {
      const exists = prev.savedToolIds.includes(toolId);
      return {
        ...prev,
        savedToolIds: exists
          ? prev.savedToolIds.filter((id) => id !== toolId)
          : [...prev.savedToolIds, toolId],
        ...addActivityToday(prev, 0)
      };
    });
  };

  const setTrack = (grade: GradeTrack, subject: SubjectTrack) => {
    updateState((prev) => ({ ...prev, track: { grade, subject } }));
  };

  const exportProgressJson = (): string => {
    const { storageAvailable: _ignore, ...clean } = state;
    const bundle: ExportedProgressBundle = {
      schema: "scholarstack-progress-v1",
      exportedAt: new Date().toISOString(),
      learnerName: user?.name ?? "Guest Student",
      learnerRole: user?.role ?? "Student",
      progress: clean
    };
    return JSON.stringify(bundle, null, 2);
  };

  const importProgressJson = (raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw) as Partial<ExportedProgressBundle>;
      if (parsed.schema !== "scholarstack-progress-v1" || !parsed.progress) {
        return { ok: false, error: "File is not a valid ScholarStack progress export." };
      }
      const p = parsed.progress;
      updateState((prev) => ({
        ...createEmptyState(prev.storageAvailable),
        xp: typeof p.xp === "number" && p.xp >= 0 ? p.xp : 0,
        completedModules: Array.isArray(p.completedModules) ? p.completedModules : [],
        completedLabs: Array.isArray(p.completedLabs) ? p.completedLabs : [],
        badges: Array.isArray(p.badges) ? p.badges : [],
        savedToolIds: Array.isArray(p.savedToolIds) ? p.savedToolIds : [],
        activeDates: Array.isArray(p.activeDates) ? p.activeDates : [],
        dailyXp: p.dailyXp && typeof p.dailyXp === "object" ? p.dailyXp : {},
        flashcards: p.flashcards && typeof p.flashcards === "object" ? p.flashcards : {},
        track: p.track ?? { grade: "all", subject: "general" }
      }));
      return { ok: true };
    } catch {
      return { ok: false, error: "Could not parse JSON file." };
    }
  };

  const loadJudgeDemo = () => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(today.getDate() - 2);
    const t0 = toLocalIsoDate(twoDaysAgo);
    const t1 = toLocalIsoDate(yesterday);
    const t2 = toLocalIsoDate(today);

    updateState((prev) => ({
      ...prev,
      xp: 270,
      completedModules: ["concepts", "tools"],
      completedLabs: ["hero-tokenizer", "neural-sandbox", "temperature-lab", "prompt-upgrader"],
      badges: ["foundations", "practitioner", "sandbox-scientist", "prompt-engineer"],
      savedToolIds: ["desmos", "notebooklm", "khanmigo"],
      activeDates: [t0, t1, t2],
      dailyXp: { [t0]: 80, [t1]: 115, [t2]: 75 },
      flashcards: { "fc-token": "known", "fc-overfit": "known", "fc-rag": "known", "fc-rtcf": "review" }
    }));
  };

  const resetProgress = () => {
    updateState((prev) => createEmptyState(prev.storageAvailable));
  };

  const level = Math.floor(state.xp / 100) + 1;
  const levelProgressPct = state.xp % 100;
  const todayIso = toLocalIsoDate();
  const todayXp = state.dailyXp[todayIso] ?? 0;
  const currentStreak = computeStreak(state.activeDates);
  const completedCoreLabsCount = state.completedLabs.filter((id) =>
    (CORE_LAB_IDS as readonly string[]).includes(id)
  ).length;

  return (
    <ProgressContext.Provider
      value={{
        state,
        level,
        levelTitle: getLevelTitle(level),
        levelProgressPct,
        currentStreak,
        todayXp,
        dailyGoalXp: DAILY_GOAL_XP,
        completedCoreLabsCount,
        totalCoreLabsCount: CORE_LAB_IDS.length,
        completeModule,
        completeLab,
        setFlashcardStatus,
        toggleSavedTool,
        setTrack,
        exportProgressJson,
        importProgressJson,
        loadJudgeDemo,
        resetProgress
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return ctx;
}