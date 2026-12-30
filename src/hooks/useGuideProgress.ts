import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  fetchCloudState,
  isFirebaseConfigured,
  saveCloudState,
  subscribeAuth,
} from '../lib/firebase';
import {
  createDefaultState,
  loadCompanionState,
  loadLocalState,
  sanitizeCompanionText,
  sanitizeGuideState,
  saveCompanionState,
  saveLocalState,
} from '../lib/storage';
import {
  buildSyncConflict,
  hasMeaningfulProgress,
  mergeStates,
  statesDiffer,
} from '../lib/syncEngine';
import { ALL_TRACKABLE_IDS } from '../data/trackables';
import { THEME_STORAGE_KEY } from '../data/guideMeta';
import type {
  CompanionState,
  EditionMode,
  GuideMode,
  GuideStateV2,
  MoonPhaseId,
  NavTabId,
  SyncConflict,
  SyncStatus,
  TaleId,
  ThemeMode,
} from '../types/guide';

const ALLOWED_IDS = new Set(ALL_TRACKABLE_IDS);

export function useGuideProgress() {
  const [user, setUser] = useState<User | null>(null);
  const [state, setState] = useState<GuideStateV2>(() => loadLocalState(null, ALLOWED_IDS));
  const [companion, setCompanion] = useState<CompanionState>(() => loadCompanionState());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isFirebaseConfigured ? 'idle' : 'local-only',
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);

  const stateRef = useRef(state);
  stateRef.current = state;

  const userRef = useRef<User | null>(user);
  userRef.current = user;

  const syncBlockedRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);

  // Apply theme to <html> and keep THEME_STORAGE_KEY in sync across sign-in/sign-out
  useEffect(() => {
    const root = document.documentElement;
    const theme = state.preferences.theme;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [state.preferences.theme]);

  // Persist companion navigation state
  useEffect(() => {
    saveCompanionState(companion);
  }, [companion]);

  const scheduleCloudPush = useCallback((nextState: GuideStateV2, activeUser: User | null) => {
    if (!isFirebaseConfigured || !activeUser || syncBlockedRef.current) return;
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    setSyncStatus('syncing');
    syncTimerRef.current = window.setTimeout(async () => {
      try {
        await saveCloudState(activeUser.uid, nextState);
        setSyncStatus('synced');
        setSyncError(null);
      } catch {
        setSyncStatus('error');
        setSyncError('Cloud sync paused — progress remains saved locally.');
      }
    }, 650);
  }, []);

  const commitState = useCallback(
    (updater: (prev: GuideStateV2) => GuideStateV2) => {
      const next: GuideStateV2 = {
        ...updater(stateRef.current),
        schemaVersion: 2,
        updatedAt: Date.now(),
      };
      stateRef.current = next;
      setState(next);
      saveLocalState(next, userRef.current?.uid ?? null);
      scheduleCloudPush(next, userRef.current);
    },
    [scheduleCloudPush],
  );

  // Auth subscription & initial cloud reconciliation
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setSyncStatus('local-only');
      return;
    }

    let cancelled = false;
    const unsubscribe = subscribeAuth(async (nextUser) => {
      if (cancelled) return;
      setUser(nextUser);
      userRef.current = nextUser;
      setConflict(null);
      setSyncError(null);

      if (!nextUser) {
        syncBlockedRef.current = false;
        setSyncStatus('idle');
        setState(loadLocalState(null, ALLOWED_IDS));
        return;
      }

      const guestLocal = loadLocalState(null, ALLOWED_IDS);
      const userLocal = loadLocalState(nextUser.uid, ALLOWED_IDS);
      const baseLocal = hasMeaningfulProgress(userLocal) ? userLocal : guestLocal;

      setSyncStatus('syncing');
      try {
        const rawCloud = await fetchCloudState(nextUser.uid);
        if (cancelled) return;

        const cloudState = rawCloud ? sanitizeGuideState(rawCloud, ALLOWED_IDS) : null;
        if (!cloudState) {
          saveLocalState(baseLocal, nextUser.uid);
          setState(baseLocal);
          if (hasMeaningfulProgress(baseLocal)) {
            await saveCloudState(nextUser.uid, baseLocal);
          }
          setSyncStatus('synced');
          return;
        }

        if (!hasMeaningfulProgress(baseLocal)) {
          saveLocalState(cloudState, nextUser.uid);
          setState(cloudState);
          setSyncStatus('synced');
          return;
        }

        if (statesDiffer(baseLocal, cloudState)) {
          syncBlockedRef.current = true;
          setState(baseLocal);
          setConflict(buildSyncConflict(baseLocal, cloudState));
          setSyncStatus('conflict');
          return;
        }

        saveLocalState(cloudState, nextUser.uid);
        setState(cloudState);
        setSyncStatus('synced');
      } catch {
        if (!cancelled) {
          setState(baseLocal);
          setSyncStatus('error');
          setSyncError('Could not reach cloud save — running in local mode.');
        }
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, []);

  const resolveConflict = useCallback(
    async (choice: 'local' | 'cloud' | 'merge') => {
      if (!conflict) return;
      const activeUser = userRef.current;
      let resolved: GuideStateV2;
      if (choice === 'local') {
        resolved = { ...conflict.localState, updatedAt: Date.now() };
      } else if (choice === 'cloud') {
        resolved = { ...conflict.cloudState };
      } else {
        resolved = mergeStates(conflict.localState, conflict.cloudState);
      }

      syncBlockedRef.current = false;
      setConflict(null);
      saveLocalState(resolved, activeUser?.uid ?? null);
      setState(resolved);

      if (activeUser) {
        setSyncStatus('syncing');
        try {
          await saveCloudState(activeUser.uid, resolved);
          setSyncStatus('synced');
          setSyncError(null);
        } catch {
          setSyncStatus('error');
          setSyncError('Resolved locally; cloud push will retry on next edit.');
        }
      }
    },
    [conflict],
  );

  const toggleItem = useCallback(
    (id: string) => {
      if (!ALLOWED_IDS.has(id)) return;
      commitState((prev) => {
        const nextChecked = { ...prev.checked };
        if (nextChecked[id]) {
          delete nextChecked[id];
        } else {
          nextChecked[id] = true;
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [commitState],
  );

  const setItemsChecked = useCallback(
    (ids: string[], value: boolean) => {
      commitState((prev) => {
        const nextChecked = { ...prev.checked };
        for (const id of ids) {
          if (!ALLOWED_IDS.has(id)) continue;
          if (value) {
            nextChecked[id] = true;
          } else {
            delete nextChecked[id];
          }
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [commitState],
  );

  const setTheme = useCallback(
    (theme: ThemeMode) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, theme },
      }));
    },
    [commitState],
  );

  const toggleTheme = useCallback(() => {
    setTheme(stateRef.current.preferences.theme === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  const setSpoilerSafe = useCallback(
    (spoilerSafe: boolean) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, spoilerSafe },
      }));
    },
    [commitState],
  );

  const setEditionMode = useCallback(
    (editionMode: EditionMode) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, editionMode },
      }));
    },
    [commitState],
  );

  const setGuideMode = useCallback(
    (guideMode: GuideMode) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, guideMode },
      }));
    },
    [commitState],
  );

  const setNotes = useCallback(
    (rawNotes: string) => {
      const clean = sanitizeCompanionText(rawNotes);
      commitState((prev) => ({ ...prev, notes: clean }));
    },
    [commitState],
  );

  const setLastVisitedStop = useCallback(
    (stopId: string) => {
      if (stateRef.current.lastVisitedStopId === stopId) return;
      commitState((prev) => ({ ...prev, lastVisitedStopId: stopId }));
    },
    [commitState],
  );

  const replaceState = useCallback(
    (nextState: GuideStateV2) => {
      commitState(() => nextState);
    },
    [commitState],
  );

  const resetProgress = useCallback(() => {
    commitState((prev) => ({
      ...createDefaultState(),
      preferences: { ...prev.preferences },
    }));
  }, [commitState]);

  const setActiveTab = useCallback((activeTab: NavTabId) => {
    setCompanion((prev) => ({ ...prev, activeTab }));
  }, []);

  const setActiveTaleFilter = useCallback((activeTaleFilter: TaleId | 'all') => {
    setCompanion((prev) => ({ ...prev, activeTaleFilter }));
  }, []);

  const setActiveMoonPreview = useCallback((activeMoonPreview: MoonPhaseId) => {
    setCompanion((prev) => ({ ...prev, activeMoonPreview }));
  }, []);

  const setShowOnlyMissables = useCallback((showOnlyMissables: boolean) => {
    setCompanion((prev) => ({ ...prev, showOnlyMissables }));
  }, []);

  return useMemo(
    () => ({
      user,
      state,
      companion,
      syncStatus,
      syncError,
      conflict,
      allowedIds: ALLOWED_IDS,
      toggleItem,
      setItemsChecked,
      setTheme,
      toggleTheme,
      setSpoilerSafe,
      setEditionMode,
      setGuideMode,
      setNotes,
      setLastVisitedStop,
      replaceState,
      resetProgress,
      resolveConflict,
      setActiveTab,
      setActiveTaleFilter,
      setActiveMoonPreview,
      setShowOnlyMissables,
    }),
    [
      user,
      state,
      companion,
      syncStatus,
      syncError,
      conflict,
      toggleItem,
      setItemsChecked,
      setTheme,
      toggleTheme,
      setSpoilerSafe,
      setEditionMode,
      setGuideMode,
      setNotes,
      setLastVisitedStop,
      replaceState,
      resetProgress,
      resolveConflict,
      setActiveTab,
      setActiveTaleFilter,
      setActiveMoonPreview,
      setShowOnlyMissables,
    ],
  );
}
