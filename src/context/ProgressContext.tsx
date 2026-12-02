import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import type { BadgeId, GradeTrack, ModuleId, SubjectTrack } from "../types/schema";

/** Canonical list of the 11 interactive browser labs (kept separate from inline micro-checks) */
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
  "ethics-lab"
] as const;

export interface ProgressState {
  xp: number;
  completedModules: ModuleId[];
  completedLabs: string[];
  badges: BadgeId[];
  savedToolIds: string[];
  activeDates: string[]; // Local YYYY-MM-DD dates when real activity occurred
  track: {
    grade: GradeTrack;
    subject: SubjectTrack;
  };
  storageAvailable: boolean;
}

interface ScopedProgress {
  scope: string;
  data: ProgressState;
}

interface ProgressContextValue {
  state: ProgressState;
  level: number;
  levelProgressPct: number;
  completedCoreLabsCount: number;
  totalCoreLabsCount: number;
  completeModule: (moduleId: ModuleId, badgeId: BadgeId, xpReward: number) => boolean;
  completeLab: (labId: string, badgeId: BadgeId, xpReward: number) => boolean;
  toggleSavedTool: (toolId: string) => void;
  setTrack: (grade: GradeTrack, subject: SubjectTrack) => void;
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
      track: parsed.track ?? empty.track,
      storageAvailable: true
    };
  } catch {
    return empty;
  }
}

function recordToday(dates: string[]): string[] {
  const today = toLocalIsoDate();
  return dates.includes(today) ? dates : [...dates, today];
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const activeScope = user?.id ?? "guest";

  const [scoped, setScoped] = useState<ScopedProgress>(() => ({
    scope: activeScope,
    data: loadForScope(activeScope)
  }));

  // Reload isolated state whenever user switches profile or signs out
  useEffect(() => {
    setScoped({
      scope: activeScope,
      data: loadForScope(activeScope)
    });
  }, [activeScope]);

  // Persist strictly to the state's own scope (prevents cross-user bleed)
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
        return { ...prev, activeDates: recordToday(prev.activeDates) };
      }
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedModules: [...prev.completedModules, moduleId],
        badges: prev.badges.includes(badgeId) ? prev.badges : [...prev.badges, badgeId],
        activeDates: recordToday(prev.activeDates)
      };
    });
    return !alreadyDone;
  };

  const completeLab = (labId: string, badgeId: BadgeId, xpReward: number): boolean => {
    const alreadyDone = state.completedLabs.includes(labId);
    updateState((prev) => {
      if (prev.completedLabs.includes(labId)) {
        return { ...prev, activeDates: recordToday(prev.activeDates) };
      }
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedLabs: [...prev.completedLabs, labId],
        badges: prev.badges.includes(badgeId) ? prev.badges : [...prev.badges, badgeId],
        activeDates: recordToday(prev.activeDates)
      };
    });
    return !alreadyDone;
  };

  const toggleSavedTool = (toolId: string) => {
    updateState((prev) => {
      const exists = prev.savedToolIds.includes(toolId);
      return {
        ...prev,
        savedToolIds: exists
          ? prev.savedToolIds.filter((id) => id !== toolId)
          : [...prev.savedToolIds, toolId],
        activeDates: recordToday(prev.activeDates)
      };
    });
  };

  const setTrack = (grade: GradeTrack, subject: SubjectTrack) => {
    updateState((prev) => ({ ...prev, track: { grade, subject } }));
  };

  const loadJudgeDemo = () => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(today.getDate() - 2);

    updateState((prev) => ({
      ...prev,
      xp: 270,
      completedModules: ["concepts", "tools"],
      completedLabs: ["hero-tokenizer", "neural-sandbox", "temperature-lab", "prompt-upgrader"],
      badges: ["foundations", "practitioner", "sandbox-scientist", "prompt-engineer"],
      savedToolIds: ["desmos", "notebooklm", "khanmigo"],
      activeDates: [
        toLocalIsoDate(twoDaysAgo),
        toLocalIsoDate(yesterday),
        toLocalIsoDate(today)
      ]
    }));
  };

  const resetProgress = () => {
    updateState((prev) => createEmptyState(prev.storageAvailable));
  };

  const level = Math.floor(state.xp / 100) + 1;
  const levelProgressPct = state.xp % 100;
  const completedCoreLabsCount = state.completedLabs.filter((id) =>
    (CORE_LAB_IDS as readonly string[]).includes(id)
  ).length;

  return (
    <ProgressContext.Provider
      value={{
        state,
        level,
        levelProgressPct,
        completedCoreLabsCount,
        totalCoreLabsCount: CORE_LAB_IDS.length,
        completeModule,
        completeLab,
        toggleSavedTool,
        setTrack,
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