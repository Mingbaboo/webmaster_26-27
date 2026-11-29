import React, { createContext, useContext, useEffect, useReducer } from "react";
import type {
  BadgeId,
  GradeTrack,
  ModuleId,
  ProgressState,
  SubjectTrack
} from "../types/schema";

const STORAGE_KEY = "scholarstack_ts_state_v2";

const INITIAL_STATE: ProgressState = {
  version: 2,
  xp: 0,
  completedModules: [],
  completedLabs: [],
  badges: [],
  savedToolIds: [],
  track: {
    grade: "all",
    subject: "general"
  },
  storageAvailable: true
};

type Action =
  | { type: "HYDRATE"; payload: ProgressState }
  | { type: "COMPLETE_MODULE"; moduleId: ModuleId; badgeId: BadgeId; xp: number }
  | { type: "COMPLETE_LAB"; labId: string; badgeId: BadgeId; xp: number }
  | { type: "TOGGLE_SAVED_TOOL"; toolId: string }
  | { type: "SET_TRACK"; grade: GradeTrack; subject: SubjectTrack }
  | { type: "LOAD_JUDGE_DEMO" }
  | { type: "RESET" };

function safeReadStorage(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      track: {
        ...INITIAL_STATE.track,
        ...(parsed.track ?? {})
      },
      storageAvailable: true
    };
  } catch {
    return { ...INITIAL_STATE, storageAvailable: false };
  }
}

function safeWriteStorage(state: ProgressState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function progressReducer(state: ProgressState, action: Action): ProgressState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;

    case "COMPLETE_MODULE": {
      const alreadyDone = state.completedModules.includes(action.moduleId);
      const nextModules = alreadyDone
        ? state.completedModules
        : [...state.completedModules, action.moduleId];
      const nextBadges = state.badges.includes(action.badgeId)
        ? state.badges
        : [...state.badges, action.badgeId];

      return {
        ...state,
        xp: alreadyDone ? state.xp : state.xp + action.xp,
        completedModules: nextModules,
        badges: nextBadges
      };
    }

    case "COMPLETE_LAB": {
      const alreadyDone = state.completedLabs.includes(action.labId);
      const nextLabs = alreadyDone
        ? state.completedLabs
        : [...state.completedLabs, action.labId];
      const nextBadges = state.badges.includes(action.badgeId)
        ? state.badges
        : [...state.badges, action.badgeId];

      return {
        ...state,
        xp: alreadyDone ? state.xp : state.xp + action.xp,
        completedLabs: nextLabs,
        badges: nextBadges
      };
    }

    case "TOGGLE_SAVED_TOOL": {
      const exists = state.savedToolIds.includes(action.toolId);
      return {
        ...state,
        savedToolIds: exists
          ? state.savedToolIds.filter((id) => id !== action.toolId)
          : [...state.savedToolIds, action.toolId]
      };
    }

    case "SET_TRACK":
      return {
        ...state,
        track: { grade: action.grade, subject: action.subject }
      };

    case "LOAD_JUDGE_DEMO":
      return {
        version: 2,
        xp: 270,
        completedModules: ["concepts", "tools"],
        completedLabs: ["temperature-lab", "prompt-upgrader"],
        badges: ["foundations", "practitioner", "sandbox-scientist", "prompt-engineer"],
        savedToolIds: ["notebooklm", "wolfram-alpha", "tensorflow-playground"],
        track: { grade: "11-12", subject: "stem" },
        storageAvailable: state.storageAvailable
      };

    case "RESET":
      return { ...INITIAL_STATE, storageAvailable: state.storageAvailable };

    default:
      return state;
  }
}

interface ProgressContextValue {
  state: ProgressState;
  level: number;
  levelProgressPct: number;
  completeModule: (moduleId: ModuleId, badgeId: BadgeId, xp?: number) => boolean;
  completeLab: (labId: string, badgeId: BadgeId, xp?: number) => boolean;
  toggleSavedTool: (toolId: string) => void;
  setTrack: (grade: GradeTrack, subject: SubjectTrack) => void;
  loadJudgeDemo: () => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(progressReducer, INITIAL_STATE, () => safeReadStorage());

  useEffect(() => {
    safeWriteStorage(state);
  }, [state]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        dispatch({ type: "HYDRATE", payload: safeReadStorage() });
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const level = Math.floor(state.xp / 100) + 1;
  const levelProgressPct = state.xp % 100;

  const completeModule = (moduleId: ModuleId, badgeId: BadgeId, xp = 100): boolean => {
    const isFirstTime = !state.completedModules.includes(moduleId);
    dispatch({ type: "COMPLETE_MODULE", moduleId, badgeId, xp });
    return isFirstTime;
  };

  const completeLab = (labId: string, badgeId: BadgeId, xp = 35): boolean => {
    const isFirstTime = !state.completedLabs.includes(labId);
    dispatch({ type: "COMPLETE_LAB", labId, badgeId, xp });
    return isFirstTime;
  };

  const toggleSavedTool = (toolId: string) => {
    dispatch({ type: "TOGGLE_SAVED_TOOL", toolId });
  };

  const setTrack = (grade: GradeTrack, subject: SubjectTrack) => {
    dispatch({ type: "SET_TRACK", grade, subject });
  };

  const loadJudgeDemo = () => dispatch({ type: "LOAD_JUDGE_DEMO" });
  const resetProgress = () => dispatch({ type: "RESET" });

  return (
    <ProgressContext.Provider
      value={{
        state,
        level,
        levelProgressPct,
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