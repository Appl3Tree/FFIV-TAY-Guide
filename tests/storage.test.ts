import { describe, expect, it, beforeEach } from 'vitest';
import {
  createDefaultState,
  loadCompanionState,
  loadLocalState,
  parseBackupJson,
  sanitizeCompanionText,
  sanitizeGuideState,
  saveCompanionState,
  saveLocalState,
  serializeBackupJson,
} from '../src/lib/storage';

const store = new Map<string, string>();
const mockLocalStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => {
    store.set(k, v);
  },
  removeItem: (k: string) => {
    store.delete(k);
  },
  clear: () => {
    store.clear();
  },
};

Object.defineProperty(globalThis, 'window', {
  value: { localStorage: mockLocalStorage },
  configurable: true,
});

describe('FFIV-TAY storage & backup validation', () => {
  beforeEach(() => {
    store.clear();
  });

  it('persists and reloads v2 guide state with allowed ID filtering', () => {
    const allowed = new Set(['stop-ceodore-1', 'tail-pink']);
    const state = {
      ...createDefaultState(),
      checked: { 'stop-ceodore-1': true, 'tail-pink': true },
      notes: 'Keep Rydia active for Asura, Leviathan, and Bahamut.',
      updatedAt: 1700000000000,
    };
    saveLocalState(state, null);
    const loaded = loadLocalState(null, allowed);
    expect(loaded.checked).toEqual({ 'stop-ceodore-1': true, 'tail-pink': true });
    expect(loaded.notes).toContain('Rydia');
  });

  it('rejects prototype pollution keys and oversized JSON imports', () => {
    const malicious = JSON.stringify({
      app: 'ff-guides-companion',
      guideSlug: 'ff4-tay',
      state: {
        schemaVersion: 2,
        checked: JSON.parse('{"__proto__":{"polluted":true},"constructor":true,"tail-blue":true}'),
        preferences: { theme: 'light', spoilerSafe: false, editionMode: 'psp-2d', guideMode: 'story' },
        notes: 'Clean note',
      },
    });
    const res = parseBackupJson(malicious, new Set(['tail-blue']));
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.state.checked).toEqual({ 'tail-blue': true });
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      expect(res.state.preferences.editionMode).toBe('psp-2d');
    }

    const huge = 'x'.repeat(600 * 1024);
    const overRes = parseBackupJson(huge);
    expect(overRes.ok).toBe(false);
  });

  it('rejects backups belonging to another Final Fantasy guide slug', () => {
    const wrongGuide = JSON.stringify({
      app: 'ff-guides-companion',
      guideSlug: 'fft',
      state: createDefaultState(),
    });
    const res = parseBackupJson(wrongGuide);
    expect(res.ok).toBe(false);
  });

  it('round-trips serialized backups cleanly and sanitizes control/bidi characters', () => {
    const state = {
      ...createDefaultState(),
      checked: { 'tail-rainbow': true },
      notes: 'True Moon\u202E\u0007 Ready',
    };
    const json = serializeBackupJson(state);
    const parsed = parseBackupJson(json, new Set(['tail-rainbow']));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.checked).toEqual({ 'tail-rainbow': true });
      expect(parsed.state.notes).toBe('True Moon Ready');
    }
    expect(sanitizeCompanionText('Baron\u202E\u0007 Keep')).toBe('Baron Keep');
  });

  it('persists companion UI navigation state safely', () => {
    saveCompanionState({
      activeTab: 'moon-tails',
      activeTaleFilter: 'palom',
      activeMoonPreview: 'full',
      showOnlyMissables: true,
    });
    expect(loadCompanionState()).toEqual({
      activeTab: 'moon-tails',
      activeTaleFilter: 'palom',
      activeMoonPreview: 'full',
      showOnlyMissables: true,
    });
    expect(sanitizeGuideState(null)).toBeNull();
  });
});
