import type { TaleId } from '../types/guide';
import { MISSABLE_CUTOFFS } from './missablesData';
import { WALKTHROUGH_STOPS } from './walkthroughData';

export type TrackableCategory =
  | 'walkthrough'
  | 'missable'
  | 'tail'
  | 'small-tail'
  | 'lali-ho'
  | 'adamantite'
  | 'eidolon'
  | 'superboss'
  | 'achievement';

export interface TrackableItem {
  id: string;
  label: string;
  category: TrackableCategory;
  taleId?: TaleId;
  missable?: boolean;
  edition?: 'both' | '3d-only' | '2d-only' | '2d-psp-only';
}

// ============================================================================
// CANONICAL STATIC REGISTRY FOR LAZY CHUNKS (ZERO IMPORTS FROM LAZY MODULES!)
// Verified 1:1 ID parity with moonTailsData.ts, bandsEndgameData.ts & achievementsData.ts
// ============================================================================

const TAIL_TRACKABLES: TrackableItem[] = [
  { id: 'tail-gray', label: 'Gray Tail → Reach / Rear Ring', category: 'tail', taleId: 'kain', edition: 'both' },
  { id: 'tail-ebony', label: 'Ebony Tail → Provoke / Taunt Ring', category: 'tail', taleId: 'lunarians', edition: 'both' },
  { id: 'tail-pink', label: 'Pink Tail → Pink Armor', category: 'tail', taleId: 'crystals', edition: 'both' },
  { id: 'tail-black', label: 'Black Tail → Twin Stars', category: 'tail', taleId: 'palom', edition: 'both' },
  { id: 'tail-purple', label: 'Purple Tail → Treasure Hunter V2', category: 'tail', taleId: 'edge', edition: 'both' },
  { id: 'tail-white', label: 'White Tail → Rapid Ring V2', category: 'tail', taleId: 'porom', edition: 'both' },
  { id: 'tail-green', label: 'Green Tail → Rare Band (V2)', category: 'tail', taleId: 'rydia', edition: 'both' },
  { id: 'tail-red', label: 'Red Tail → Level Band (V2)', category: 'tail', taleId: 'yang', edition: 'both' },
  { id: 'tail-blue', label: 'Blue Tail → Blue Armor', category: 'tail', taleId: 'ceodore', edition: 'both' },
  { id: 'tail-gold', label: 'Gold Tail → Gil Band V2', category: 'tail', taleId: 'edward', edition: 'both' },
  { id: 'tail-rainbow', label: 'Rainbow Tail → Limit Ring (14 Small Tails)', category: 'tail', taleId: 'crystals', missable: true, edition: 'both' },
];

const SMALL_TAIL_TRACKABLES: TrackableItem[] = [
  { id: 'stail-01', label: 'Small Tail #1 — Town of Baron (NW)', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-02', label: 'Small Tail #2 — Single Tree East of Baron', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-03', label: 'Small Tail #3 — Forest Clearing NW of Baron', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-04', label: 'Small Tail #4 — Forest Clearing South of Kaipo', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-05', label: 'Small Tail #5 — Forest Clearing SE of Kaipo', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-06', label: 'Small Tail #6 — Meteor Site West of Damcyan', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-07', label: 'Small Tail #7 — Forest Clearing SE of Fabul', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-08', label: 'Small Tail #8 — Forest Clearing West of Fabul', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-09', label: 'Small Tail #9 — Southeast Cave SE of Mt. Ordeals', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-10', label: "Small Tail #10 — Single Tree North of Eblan's Island", category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-11', label: "Small Tail #11 — Single Tree East of Eblan's Island", category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-12', label: 'Small Tail #12 — Forest Clearing East of Troia', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-13', label: 'Small Tail #13 — Forest Clearing North of Troia', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-14', label: "Small Tail #14 — Damcyan Castle (Harley's Bookcase)", category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-15', label: 'Small Tail #15 — Fabul East Tower Top Desk', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-16', label: 'Small Tail #16 — Agart Observatory (Post-Titan)', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-17', label: 'Small Tail #17 — Eblan West Tower 2F Pots', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-18', label: 'Small Tail #18 — Troia Behind Armory', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-19', label: 'Small Tail #19 — Lodestone B4 Crystal Room Skeleton', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-20', label: 'Small Tail #20 — Troia Castle Secret Passage (Post-Shiva)', category: 'small-tail', taleId: 'crystals', edition: 'both' },
  { id: 'stail-21', label: 'Small Tail #21 — Cave of Eblan Path to Babil 1 Rock', category: 'small-tail', taleId: 'crystals', edition: 'both' },
];

const LALI_HO_TRACKABLES: TrackableItem[] = [
  { id: 'llh-01', label: "Lustful Lali-Ho #1 — Ceodore (Baron, Cid's House)", category: 'lali-ho', taleId: 'ceodore', edition: 'both' },
  { id: 'llh-02', label: 'Lustful Lali-Ho #2 — Yang (Fabul East Tower)', category: 'lali-ho', taleId: 'yang', edition: 'both' },
  { id: 'llh-03', label: "Lustful Lali-Ho #3 — Palom (Troia Pub — Choose NO!)", category: 'lali-ho', taleId: 'palom', missable: true, edition: 'both' },
  { id: 'llh-04', label: "Lustful Lali-Ho #4 — Edge (Eblan West Tower, Edge's Bed)", category: 'lali-ho', taleId: 'edge', edition: 'both' },
  { id: 'llh-05', label: 'Lustful Lali-Ho #5 — Edward (Damcyan Entrance Flower Bed)', category: 'lali-ho', taleId: 'edward', edition: 'both' },
  { id: 'llh-06', label: 'Lustful Lali-Ho #6 — Kain (Kaipo Upper-Right House)', category: 'lali-ho', taleId: 'kain', missable: true, edition: 'both' },
  { id: 'llh-07', label: 'Lustful Lali-Ho #7 — Lunarians (Chamber of Sleep)', category: 'lali-ho', taleId: 'lunarians', missable: true, edition: 'both' },
  { id: 'llh-08', label: 'Lustful Lali-Ho #8 — Crystals (??? 2nd Floor Bed)', category: 'lali-ho', taleId: 'crystals', edition: 'both' },
];

const ADAMANTITE_TRACKABLES: TrackableItem[] = [
  { id: 'adam-01', label: "Adamantite #1 — Ceodore's Tale (Mist Cave B2)", category: 'adamantite', taleId: 'ceodore', edition: '3d-only' },
  { id: 'adam-02', label: "Adamantite #2 — Rydia's Tale (Agart Mine)", category: 'adamantite', taleId: 'rydia', edition: '3d-only' },
  { id: 'adam-03', label: "Adamantite #3 — Yang's Tale (Impact Crater Floor)", category: 'adamantite', taleId: 'yang', edition: '3d-only' },
  { id: 'adam-04', label: "Adamantite #4 — Palom's Tale (Lodestone Cavern B5)", category: 'adamantite', taleId: 'palom', edition: '3d-only' },
  { id: 'adam-05', label: "Adamantite #5 — Edge's Tale (Tower of Babil B3 Upper)", category: 'adamantite', taleId: 'edge', edition: '3d-only' },
  { id: 'adam-06', label: "Adamantite #6 — Porom's Tale (Mt. Ordeals Summit)", category: 'adamantite', taleId: 'porom', edition: '3d-only' },
  { id: 'adam-07', label: "Adamantite #7 — Edward's Tale (Antlion's Den Outer Ring)", category: 'adamantite', taleId: 'edward', edition: '3d-only' },
  { id: 'adam-08', label: "Adamantite #8 — Kain's Tale (Underground Waterway)", category: 'adamantite', taleId: 'kain', edition: '3d-only' },
  { id: 'adam-09', label: "Adamantite #9 — Kain's Tale Extra (Devil's Road Baron NE)", category: 'adamantite', taleId: 'kain', edition: '3d-only' },
  { id: 'adam-10', label: "Adamantite #10 — Lunarians' Tale (Lunar Subterrane B10)", category: 'adamantite', taleId: 'lunarians', edition: '3d-only' },
];

const EIDOLON_TRACKABLES: TrackableItem[] = [
  { id: 'eid-dragon', label: 'Eidolon: Dragon (Story)', category: 'eidolon', taleId: 'rydia', edition: 'both' },
  { id: 'eid-sylph', label: 'Eidolon: Sylph (Fabul Pan/Ladle → Kaipo; Do Not Kill Sylphs)', category: 'eidolon', taleId: 'crystals', missable: true, edition: 'both' },
  { id: 'eid-ramuh', label: 'Eidolon: Ramuh (Mysidia FIRST — Non-Lethal)', category: 'eidolon', taleId: 'crystals', missable: true, edition: 'both' },
  { id: 'eid-titan', label: 'Eidolon: Titan (Agart — After Mysidia)', category: 'eidolon', taleId: 'crystals', missable: true, edition: 'both' },
  { id: 'eid-ifrit', label: 'Eidolon: Ifrit (Eblan — Story)', category: 'eidolon', taleId: 'crystals', edition: 'both' },
  { id: 'eid-shiva', label: 'Eidolon: Shiva (Lodestone — Fira + Wait)', category: 'eidolon', taleId: 'crystals', missable: true, edition: 'both' },
  { id: 'eid-odin', label: 'Eidolon: Odin (Baron Cutscene — Story)', category: 'eidolon', taleId: 'crystals', edition: 'both' },
  { id: 'eid-asura', label: 'Eidolon: Asura (Subterrane — Rydia Required)', category: 'eidolon', taleId: 'crystals', missable: true, edition: 'both' },
  { id: 'eid-leviathan', label: 'Eidolon: Leviathan (Subterrane — Rydia Required)', category: 'eidolon', taleId: 'crystals', missable: true, edition: 'both' },
  { id: 'eid-bahamut', label: 'Eidolon: Bahamut (Depths — Rydia Required)', category: 'eidolon', taleId: 'crystals', missable: true, edition: 'both' },
  { id: 'eid-chocobo', label: 'Hidden Eidolon: Chocobo (W. Damcyan Forest)', category: 'eidolon', taleId: 'crystals', edition: 'both' },
  { id: 'eid-goblin', label: 'Hidden Eidolon: Goblin (Drop — Sylph Cave B2)', category: 'eidolon', taleId: 'rydia', edition: 'both' },
  { id: 'eid-cockatrice', label: 'Hidden Eidolon: Cockatrice (Drop — Izayoi Tower)', category: 'eidolon', taleId: 'edge', edition: 'both' },
  { id: 'eid-mindflayer', label: 'Hidden Eidolon: Mindflayer (Palom Lodestone B2 NE ONLY!)', category: 'eidolon', taleId: 'palom', missable: true, edition: 'both' },
  { id: 'eid-bomb', label: 'Hidden Eidolon: Bomb (Drop — Subterrane B5 SE)', category: 'eidolon', taleId: 'crystals', edition: 'both' },
];

const SUPERBOSS_TRACKABLES: TrackableItem[] = [
  { id: 'sb-lunar-dragon', label: 'Superboss: Lunar Dragon → Dualcast (3D)', category: 'superboss', taleId: 'crystals', edition: '3d-only' },
  { id: 'sb-lunar-odin', label: 'Superboss: Lunar Odin → Ragnarok (3D)', category: 'superboss', taleId: 'crystals', edition: '3d-only' },
  { id: 'sb-lunar-leviathan', label: "Superboss: Lunar Leviathan → Hero's Shield (3D)", category: 'superboss', taleId: 'crystals', edition: '3d-only' },
  { id: 'sb-lunar-bahamut', label: 'Superboss: Lunar Bahamut → Ultima Weapon (3D)', category: 'superboss', taleId: 'crystals', edition: '3d-only' },
  { id: 'sb-omega', label: 'Superboss: Omega (2D Depths B14)', category: 'superboss', taleId: 'crystals', edition: '2d-only' },
  { id: 'sb-nova-dragon', label: 'Superboss: Nova Dragon (2D Depths B14)', category: 'superboss', taleId: 'crystals', edition: '2d-only' },
  { id: 'sb-deathgaze', label: 'Superboss: Deathgaze (2D Depths B15)', category: 'superboss', taleId: 'crystals', edition: '2d-only' },
  { id: 'sb-ultima-weapon', label: 'Superboss: Ultima Weapon (2D Depths B15)', category: 'superboss', taleId: 'crystals', edition: '2d-only' },
  { id: 'sb-gilgamesh', label: 'Boss: Gilgamesh (2D Depths B14)', category: 'superboss', taleId: 'crystals', edition: '2d-only' },
  { id: 'sb-lost-babil', label: 'Superboss: Lost Babil (2D PSP Exclusive)', category: 'superboss', taleId: 'crystals', edition: '2d-psp-only' },
  { id: 'sb-creator', label: 'Final Boss (Bottommost Depths)', category: 'superboss', taleId: 'crystals', edition: 'both' },
];

const ACHIEVEMENT_TRACKABLES: TrackableItem[] = [
  { id: 'ach-01', label: 'Achievement #1: The Very First Step', category: 'achievement', edition: '3d-only' },
  { id: 'ach-02', label: 'Achievement #2: The Last of the Red Wings', category: 'achievement', edition: '3d-only' },
  { id: 'ach-03', label: 'Achievement #3: The Eidolons Shackled', category: 'achievement', edition: '3d-only' },
  { id: 'ach-04', label: 'Achievement #4: The Master of Fabul', category: 'achievement', edition: '3d-only' },
  { id: 'ach-05', label: "Achievement #5: The Mage's Voyage", category: 'achievement', edition: '3d-only' },
  { id: 'ach-06', label: 'Achievement #6: The Pulse of Babil', category: 'achievement', edition: '3d-only' },
  { id: 'ach-07', label: 'Achievement #7: The Vanished Lunar Whale', category: 'achievement', edition: '3d-only' },
  { id: 'ach-08', label: 'Achievement #8: Star-Crossed Damcyan', category: 'achievement', edition: '3d-only' },
  { id: 'ach-09', label: 'Achievement #9: Return of the Dragoon', category: 'achievement', edition: '3d-only' },
  { id: 'ach-10', label: 'Achievement #10: The Blue Planet That Was', category: 'achievement', edition: '3d-only' },
  { id: 'ach-11', label: 'Achievement #11: Crystal Savior', category: 'achievement', edition: '3d-only' },
  { id: 'ach-12', label: 'Achievement #12: True Blue', category: 'achievement', edition: '3d-only' },
  { id: 'ach-13', label: 'Achievement #13: Affect of the Exotic', category: 'achievement', edition: '3d-only' },
  { id: 'ach-14', label: 'Achievement #14: Quick Learner', category: 'achievement', edition: '3d-only' },
  { id: 'ach-15', label: 'Achievement #15: Starstruck', category: 'achievement', edition: '3d-only' },
  { id: 'ach-16', label: "Achievement #16: One Man's Trash", category: 'achievement', edition: '3d-only' },
  { id: 'ach-17', label: 'Achievement #17: With a Quickness', category: 'achievement', edition: '3d-only' },
  { id: 'ach-18', label: "Achievement #18: Get Rich or Die Tryin'", category: 'achievement', edition: '3d-only' },
  { id: 'ach-19', label: 'Achievement #19: Cool Kids Sit in the Back', category: 'achievement', edition: '3d-only' },
  { id: 'ach-20', label: 'Achievement #20: Come At Me, Bro', category: 'achievement', edition: '3d-only' },
  { id: 'ach-21', label: 'Achievement #21: Made to Be Broken', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-22', label: 'Achievement #22: Pretty in Pink', category: 'achievement', edition: '3d-only' },
  { id: 'ach-23', label: "Achievement #23: It Doesn't Get Any Better Than This", category: 'achievement', edition: '3d-only' },
  { id: 'ach-24', label: 'Achievement #24: Bodacious Aegis', category: 'achievement', edition: '3d-only' },
  { id: 'ach-25', label: 'Achievement #25: This Is a Knife', category: 'achievement', edition: '3d-only' },
  { id: 'ach-26', label: 'Achievement #26: To the Moon and Back', category: 'achievement', edition: '3d-only' },
  { id: 'ach-27', label: 'Achievement #27: I Choose You!', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-28', label: 'Achievement #28: Say Hello to My Little Friends', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-29', label: 'Achievement #29: Twofer', category: 'achievement', edition: '3d-only' },
  { id: 'ach-30', label: 'Achievement #30: Birds of a Feather', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-31', label: 'Achievement #31: Strength in Numbers', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-32', label: 'Achievement #32: B.F.F.', category: 'achievement', edition: '3d-only' },
  { id: 'ach-33', label: 'Achievement #33: Me and My Homies', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-34', label: 'Achievement #34: All Grown Up', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-35', label: 'Achievement #35: Mid-Life Crisis', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-36', label: 'Achievement #36: Over the Hill', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-37', label: 'Achievement #37: Penny Pincher', category: 'achievement', edition: '3d-only' },
  { id: 'ach-38', label: 'Achievement #38: Money Grubber', category: 'achievement', edition: '3d-only' },
  { id: 'ach-39', label: 'Achievement #39: High Roller', category: 'achievement', edition: '3d-only' },
  { id: 'ach-40', label: 'Achievement #40: Rags to Riches', category: 'achievement', edition: '3d-only' },
  { id: 'ach-41', label: 'Achievement #41: A History of Violence', category: 'achievement', edition: '3d-only' },
  { id: 'ach-42', label: "Achievement #42: Don't Cry Over Spilt Blood", category: 'achievement', edition: '3d-only' },
  { id: 'ach-43', label: 'Achievement #43: Public Enemy', category: 'achievement', edition: '3d-only' },
  { id: 'ach-44', label: 'Achievement #44: Hear the Lamentations', category: 'achievement', edition: '3d-only' },
  { id: 'ach-45', label: 'Achievement #45: A Tale to Tell', category: 'achievement', edition: '3d-only' },
  { id: 'ach-46', label: 'Achievement #46: Taming the Wild', category: 'achievement', edition: '3d-only' },
  { id: 'ach-47', label: 'Achievement #47: The Point of No Return', category: 'achievement', edition: '3d-only' },
  { id: 'ach-48', label: 'Achievement #48: Beast Master', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-49', label: 'Achievement #49: I Read It for the Articles', category: 'achievement', missable: true, edition: '3d-only' },
  { id: 'ach-50', label: 'Achievement #50: Been There, Done That', category: 'achievement', missable: true, edition: '3d-only' },
];

const CANONICAL_LAZY_ITEMS: TrackableItem[] = [
  ...TAIL_TRACKABLES,
  ...SMALL_TAIL_TRACKABLES,
  ...LALI_HO_TRACKABLES,
  ...ADAMANTITE_TRACKABLES,
  ...EIDOLON_TRACKABLES,
  ...SUPERBOSS_TRACKABLES,
  ...ACHIEVEMENT_TRACKABLES,
];

const canonicalIds = new Set(CANONICAL_LAZY_ITEMS.map((item) => item.id));

const WALKTHROUGH_TRACKABLES: TrackableItem[] = [];
for (const stop of WALKTHROUGH_STOPS) {
  WALKTHROUGH_TRACKABLES.push({
    id: stop.id,
    label: `${stop.taleLabel} — ${stop.title}`,
    category: 'walkthrough',
    taleId: stop.taleId,
    edition: 'both',
  });
  for (const pickup of stop.pickups) {
    if (!canonicalIds.has(pickup.id)) {
      WALKTHROUGH_TRACKABLES.push({
        id: pickup.id,
        label: pickup.name,
        category: 'walkthrough',
        taleId: stop.taleId,
        missable: pickup.missable,
        edition: 'both',
      });
    }
  }
}

const MISSABLE_TRACKABLES: TrackableItem[] = MISSABLE_CUTOFFS.map((cutoff) => ({
  id: cutoff.id,
  label: cutoff.title,
  category: 'missable',
  taleId: cutoff.taleId,
  missable: true,
  edition: cutoff.appliesTo,
}));

export const TRACKABLE_ITEMS: TrackableItem[] = [
  ...WALKTHROUGH_TRACKABLES,
  ...MISSABLE_TRACKABLES,
  ...CANONICAL_LAZY_ITEMS,
];

export const TRACKABLE_MAP: Record<string, TrackableItem> = Object.fromEntries(
  TRACKABLE_ITEMS.map((item) => [item.id, item]),
);

export const ALL_TRACKABLE_IDS: string[] = TRACKABLE_ITEMS.map((item) => item.id);
