import {
  COMPANION_STORAGE_KEY,
  GUIDE_SLUG,
  STORAGE_KEY,
  THEME_STORAGE_KEY,
} from '../data/guideMeta';
import type {
  CompanionState,
  EditionMode,
  GuideMode,
  GuidePreferences,
  GuideStateV2,
  MoonPhaseId,
  NavTabId,
  TaleId,
  ThemeMode,
} from '../types/guide';

export const MAX_IMPORT_BYTES = 512 * 1024;
export const MAX_NOTES_LENGTH = 20_000;
export const MAX_NOTES_UTF8_BYTES = 20_000;
export const MAX_CHECKED_KEYS = 2_000;

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const SAFE_ID_RE = /^[a-z0-9][a-z0-9._:-]{0,119}$/i;
// eslint-disable-next-line no-control-regex
const UNSAFE_CTRL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;

const VALID_THEMES = new Set<ThemeMode>(['dark', 'light']);
const VALID_EDITIONS = new Set<EditionMode>(['remake-3d', 'psp-2d', 'wiiware-2d']);
const VALID_GUIDE_MODES = new Set<GuideMode>(['completionist', 'story']);
const VALID_TABS = new Set<NavTabId>([
  'hub',
  'walkthrough',
  'missables',
  'moon-tails',
  'bands',
  'endgame',
  'codex',
  'achievements',
  'notes',
]);
const VALID_TALES = new Set<TaleId | 'all'>([
  'all',
  'ceodore',
  'rydia',
  'yang',
  'palom',
  'edge',
  'porom',
  'edward',
  'kain',
  'lunarians',
  'crystals',
]);
const VALID_MOONS = new Set<MoonPhaseId>(['new', 'waxing', 'full', 'waning']);

export function sanitizeCompanionText(
  value: string,
  maxLen = MAX_NOTES_LENGTH,
  maxUtf8Bytes = MAX_NOTES_UTF8_BYTES,
): string {
  let clean = value.replace(UNSAFE_CTRL_RE, '').slice(0, maxLen);
  const enc = new TextEncoder();
  while (enc.encode(clean).length > maxUtf8Bytes && clean.length > 0) {
    clean = clean.slice(0, -Math.max(1, Math.ceil((enc.encode(clean).length - maxUtf8Bytes) / 3)));
  }
  return clean;
}

export function createDefaultPreferences(): GuidePreferences {
  return {
    theme: 'dark',
    spoilerSafe: true,
    editionMode: 'remake-3d',
    guideMode: 'completionist',
  };
}

export function createDefaultState(): GuideStateV2 {
  return {
    schemaVersion: 2,
    checked: {},
    preferences: createDefaultPreferences(),
    notes: '',
    lastVisitedStopId: undefined,
    updatedAt: 0,
  };
}

export function createDefaultCompanionState(): CompanionState {
  return {
    activeTab: 'hub',
    activeTaleFilter: 'all',
    activeMoonPreview: 'new',
    showOnlyMissables: false,
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function sanitizeGuideState(raw: unknown, allowedIds?: Set<string>): GuideStateV2 | null {
  if (!isPlainRecord(raw)) return null;

  const cleanChecked: Record<string, boolean> = {};
  const rawChecked = raw.checked;
  if (isPlainRecord(rawChecked)) {
    let count = 0;
    for (const [key, val] of Object.entries(rawChecked)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      if (!SAFE_ID_RE.test(key)) continue;
      if (allowedIds && !allowedIds.has(key)) continue;
      if (val === true) {
        cleanChecked[key] = true;
        count += 1;
        if (count >= MAX_CHECKED_KEYS) break;
      }
    }
  }

  const defaults = createDefaultPreferences();
  const rawPrefs = isPlainRecord(raw.preferences) ? raw.preferences : {};
  const theme = VALID_THEMES.has(rawPrefs.theme as ThemeMode)
    ? (rawPrefs.theme as ThemeMode)
    : defaults.theme;
  const spoilerSafe =
    typeof rawPrefs.spoilerSafe === 'boolean' ? rawPrefs.spoilerSafe : defaults.spoilerSafe;
  const editionMode = VALID_EDITIONS.has(rawPrefs.editionMode as EditionMode)
    ? (rawPrefs.editionMode as EditionMode)
    : defaults.editionMode;
  const guideMode = VALID_GUIDE_MODES.has(rawPrefs.guideMode as GuideMode)
    ? (rawPrefs.guideMode as GuideMode)
    : defaults.guideMode;

  const notes = typeof raw.notes === 'string' ? sanitizeCompanionText(raw.notes) : '';
  const rawLastVisited =
    typeof raw.lastVisitedStopId === 'string' && SAFE_ID_RE.test(raw.lastVisitedStopId)
      ? raw.lastVisitedStopId
      : undefined;
  const lastVisitedStopId =
    rawLastVisited && (!allowedIds || allowedIds.has(rawLastVisited))
      ? rawLastVisited
      : undefined;
  const rawTimestamp =
    typeof raw.clientUpdatedAt === 'number' ? raw.clientUpdatedAt : raw.updatedAt;
  const updatedAt =
    typeof rawTimestamp === 'number' && Number.isFinite(rawTimestamp) && rawTimestamp >= 0
      ? Math.floor(rawTimestamp)
      : 0;

  return {
    schemaVersion: 2,
    checked: cleanChecked,
    preferences: { theme, spoilerSafe, editionMode, guideMode },
    notes,
    lastVisitedStopId,
    updatedAt,
  };
}

export function getScopedStorageKey(uid?: string | null): string {
  return uid ? `${STORAGE_KEY}:${uid}` : `${STORAGE_KEY}:guest`;
}

export function loadLocalState(uid?: string | null, allowedIds?: Set<string>): GuideStateV2 {
  try {
    const scopedKey = getScopedStorageKey(uid);
    const raw =
      window.localStorage.getItem(scopedKey) ??
      (!uid ? window.localStorage.getItem(STORAGE_KEY) : null);
    if (!raw) return createDefaultState();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeGuideState(parsed, allowedIds) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export function saveLocalState(state: GuideStateV2, uid?: string | null): void {
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(getScopedStorageKey(uid), serialized);
    if (!uid) {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, state.preferences.theme);
  } catch {
    // Ignore storage quota / private-mode restrictions gracefully
  }
}

export function loadCompanionState(): CompanionState {
  const defaults = createDefaultCompanionState();
  try {
    const raw = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) return defaults;
    return {
      activeTab: VALID_TABS.has(parsed.activeTab as NavTabId)
        ? (parsed.activeTab as NavTabId)
        : defaults.activeTab,
      activeTaleFilter: VALID_TALES.has(parsed.activeTaleFilter as TaleId | 'all')
        ? (parsed.activeTaleFilter as TaleId | 'all')
        : defaults.activeTaleFilter,
      activeMoonPreview: VALID_MOONS.has(parsed.activeMoonPreview as MoonPhaseId)
        ? (parsed.activeMoonPreview as MoonPhaseId)
        : defaults.activeMoonPreview,
      showOnlyMissables:
        typeof parsed.showOnlyMissables === 'boolean'
          ? parsed.showOnlyMissables
          : defaults.showOnlyMissables,
    };
  } catch {
    return defaults;
  }
}

export function saveCompanionState(state: CompanionState): void {
  try {
    window.localStorage.setItem(COMPANION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export interface BackupEnvelope {
  app: string;
  guideSlug: string;
  exportedAt: string;
  state: GuideStateV2;
}

export function serializeBackupJson(state: GuideStateV2): string {
  const payload: BackupEnvelope = {
    app: 'ff-guides-companion',
    guideSlug: GUIDE_SLUG,
    exportedAt: new Date().toISOString(),
    state,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseBackupJson(
  text: string,
  allowedIds?: Set<string>,
): { ok: true; state: GuideStateV2 } | { ok: false; error: string } {
  if (typeof text !== 'string' || text.trim().length === 0) {
    return { ok: false, error: 'Backup file is empty.' };
  }
  const byteLength = new TextEncoder().encode(text).length;
  if (byteLength > MAX_IMPORT_BYTES) {
    return { ok: false, error: 'Backup file exceeds the 512 KiB safety limit.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text, (key, value) => {
      if (FORBIDDEN_KEYS.has(key)) return undefined;
      return value;
    });
  } catch {
    return { ok: false, error: 'File is not valid JSON.' };
  }

  if (!isPlainRecord(parsed)) {
    return { ok: false, error: 'Backup must be a JSON object.' };
  }

  if ('guideSlug' in parsed && typeof parsed.guideSlug === 'string' && parsed.guideSlug !== GUIDE_SLUG) {
    return {
      ok: false,
      error: `This backup belongs to guide "${parsed.guideSlug}", not "${GUIDE_SLUG}".`,
    };
  }

  const candidate = isPlainRecord(parsed.state) ? parsed.state : parsed;
  if (!('checked' in candidate) && !('preferences' in candidate) && !('notes' in candidate)) {
    return { ok: false, error: 'Backup JSON is missing guide progress fields.' };
  }

  const sanitized = sanitizeGuideState(candidate, allowedIds);
  if (!sanitized) {
    return { ok: false, error: 'Backup data did not pass schema validation.' };
  }

  return {
    ok: true,
    state: {
      ...sanitized,
      updatedAt: Date.now(),
    },
  };
}
