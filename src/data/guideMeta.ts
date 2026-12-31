import type { EditionMode, MoonPhaseId, NavTabId, SyncStatus, TaleId } from '../types/guide';

export const GUIDE_SLUG = 'ff4-tay';
export const GUIDE_TITLE = 'Final Fantasy IV: The After Years';
export const GUIDE_SUBTITLE = 'True Moon 100% Companion — 3D Remake & 2D Complete Collection';

export const STORAGE_KEY = 'ff4tayGuide.state.v2';
export const THEME_STORAGE_KEY = 'ff4tayGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff4-tay';

export const SYNC_STATUS_LABELS: Record<SyncStatus, string> = {
  'local-only': 'Saved on this device',
  idle: 'Ready to sync',
  syncing: 'Syncing progress…',
  synced: 'Saved to your cloud account',
  conflict: 'Choose which progress to keep',
  error: 'Not synced',
};

export const TALE_META: {
  id: TaleId;
  order: number;
  label: string;
  shortLabel: string;
  lead: string;
  spoilerLead?: string;
  bestiary3dCount: number;
  hasLustfulLaliHo: boolean;
  wiiwareNote?: string;
}[] = [
  {
    id: 'ceodore',
    order: 1,
    label: "1. Ceodore's Tale",
    shortLabel: 'Ceodore',
    lead: 'Ceodore & Hooded Man',
    spoilerLead: 'Ceodore & Kain',
    bestiary3dCount: 54,
    hasLustfulLaliHo: true,
    wiiwareNote: 'Merged with Kain in WiiWare (no separate Ceodore bonus dungeon).',
  },
  {
    id: 'rydia',
    order: 2,
    label: "2. Rydia's Tale",
    shortLabel: 'Rydia',
    lead: 'Rydia, Luca, Calca & Brina',
    bestiary3dCount: 48,
    hasLustfulLaliHo: false,
  },
  {
    id: 'yang',
    order: 3,
    label: "3. Yang's Tale",
    shortLabel: 'Yang',
    lead: 'Yang & Ursula',
    bestiary3dCount: 40,
    hasLustfulLaliHo: true,
  },
  {
    id: 'palom',
    order: 4,
    label: "4. Palom's Tale",
    shortLabel: 'Palom',
    lead: 'Palom & Leonora',
    bestiary3dCount: 46,
    hasLustfulLaliHo: true,
  },
  {
    id: 'edge',
    order: 5,
    label: "5. Edge's Tale",
    shortLabel: 'Edge',
    lead: 'Edge & the Eblan Four',
    bestiary3dCount: 57,
    hasLustfulLaliHo: true,
  },
  {
    id: 'porom',
    order: 6,
    label: "6. Porom's Tale",
    shortLabel: 'Porom',
    lead: 'Porom',
    bestiary3dCount: 50,
    hasLustfulLaliHo: false,
  },
  {
    id: 'edward',
    order: 7,
    label: "7. Edward's Tale",
    shortLabel: 'Edward',
    lead: 'Edward & Harley',
    bestiary3dCount: 30,
    hasLustfulLaliHo: true,
  },
  {
    id: 'kain',
    order: 8,
    label: "8. Kain's Tale",
    shortLabel: 'Kain',
    lead: 'Hooded Man & Ceodore',
    spoilerLead: 'Kain & Ceodore',
    bestiary3dCount: 54,
    hasLustfulLaliHo: true,
    wiiwareNote: 'Blended with Ceodore in WiiWare.',
  },
  {
    id: 'lunarians',
    order: 9,
    label: "9. The Lunarians' Tale",
    shortLabel: 'Lunarians',
    lead: 'Man in Black & Fusoya',
    spoilerLead: 'Golbez & Fusoya',
    bestiary3dCount: 51,
    hasLustfulLaliHo: true,
  },
  {
    id: 'crystals',
    order: 10,
    label: '10. The Crystals',
    shortLabel: 'The Crystals',
    lead: 'The party comes together',
    bestiary3dCount: 191,
    hasLustfulLaliHo: true,
  },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    depthsFloors: string;
    bestiaryTotal: string;
    superbossSummary: string;
    challengeDungeons: string;
  }
> = {
  'remake-3d': {
    label: '3D Remake (PC / Mobile)',
    shortLabel: '3D Remake',
    platforms: 'Steam / iOS / Android / Apple Arcade',
    depthsFloors: '13 Floors (B4 Bahamut)',
    bestiaryTotal: '621 Entries (10 Tales)',
    superbossSummary: '4 Lunar Eidolons (Dragon, Leviathan, Odin, Bahamut)',
    challengeDungeons: 'Removed — items moved to True Moon / Earth shops & drops',
  },
  'psp-2d': {
    label: '2D PSP Complete Collection',
    shortLabel: '2D PSP',
    platforms: 'PSP / Vita (FFIV Complete Collection)',
    depthsFloors: '29 Floors (B20 Bahamut)',
    bestiaryTotal: '363 Numbered Entries',
    superbossSummary: 'Retro FFI–VI Depths Bosses + PSP-Exclusive Lost Babil',
    challengeDungeons: '10 Challenge Dungeons (9 Tales + Lunarians bonus)',
  },
  'wiiware-2d': {
    label: '2D WiiWare (2009)',
    shortLabel: '2D WiiWare',
    platforms: 'WiiWare Episodic Original',
    depthsFloors: '29 Floors (B20 Bahamut)',
    bestiaryTotal: 'No in-game Bestiary menu',
    superbossSummary: 'Retro FFI–VI Depths Bosses (Omega, Nova Dragon, Ultima Weapon)',
    challengeDungeons: 'Merged Ceodore/Kain (no separate Ceodore dungeon); per-Tale level caps',
  },
};

export const MOON_PHASE_ORDER: MoonPhaseId[] = ['new', 'waxing', 'full', 'waning'];

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'hub',
    label: 'Lunar Hub',
    shortLabel: 'Hub',
    description: '100% progress tracker, game version switcher & survival checklist',
  },
  {
    id: 'walkthrough',
    label: '10-Tale Walkthrough',
    shortLabel: 'Walkthrough',
    description: 'Side-by-side guide across all 10 Tales with inline Bestiary, Shops & Bosses',
  },
  {
    id: 'missables',
    label: 'Missables & Ending',
    shortLabel: 'Missables',
    description: 'Permanent cutoffs, True Ending survival rules & how to save every Eidolon',
  },
  {
    id: 'moon-tails',
    label: 'Moon Phases & Tails',
    shortLabel: 'Moon & Tails',
    description: 'Age of the Moon dial, rare spawns, 11 Tails, 21 Small Tails & Adamantite',
  },
  {
    id: 'bands',
    label: 'Roster & Bands',
    shortLabel: 'Bands',
    description: '22 playable heroes, 10-Tale convergence & top 28 boss-melting Bands',
  },
  {
    id: 'endgame',
    label: 'Endgame',
    shortLabel: 'Endgame',
    description: '3D 13F Lunar Eidolons vs 2D 29F Retro Bosses, Lost Babil & Challenge Dungeons',
  },
  {
    id: 'codex',
    label: 'Bestiary & Armory',
    shortLabel: 'Codex',
    description: 'Searchable Bestiary, best equipment, Adamantite & shops',
  },
  {
    id: 'achievements',
    label: '50 Achievements',
    shortLabel: 'Trophies',
    description: 'All 50 Steam / iOS / Android achievements + PSP RetroAchievements notes',
  },
  {
    id: 'notes',
    label: 'Notes & Backup',
    shortLabel: 'Notes',
    description: 'Personal notes, backup file save/load & cloud account sync',
  },
];
