export type EditionMode = 'remake-3d' | 'psp-2d' | 'wiiware-2d';
export type GuideMode = 'completionist' | 'story';
export type ThemeMode = 'dark' | 'light';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'missables'
  | 'moon-tails'
  | 'bands'
  | 'endgame'
  | 'codex'
  | 'achievements'
  | 'notes';

export type ContentTag =
  | 'Base Story'
  | 'Permanent Missable'
  | 'Postgame'
  | 'NG+ / Hard Mode'
  | '3D Remake'
  | '2D PSP / WiiWare';

export type MoonPhaseId = 'new' | 'waxing' | 'full' | 'waning';

export type TaleId =
  | 'ceodore'
  | 'rydia'
  | 'yang'
  | 'palom'
  | 'edge'
  | 'porom'
  | 'edward'
  | 'kain'
  | 'lunarians'
  | 'crystals';

export interface RichTextSegment {
  text: string;
  spoiler?: boolean;
  alias?: string;
}

export interface WalkthroughSystemIntro {
  title: string;
  body: string;
  editions?: readonly EditionMode[];
}

export interface WalkthroughBonusRoute {
  title: string;
  editions: readonly EditionMode[];
  intro?: string;
  steps: string[];
}

export type WalkthroughStep = string | { text: string; editions: readonly EditionMode[] };

export interface WalkthroughPickup {
  id: string;
  name: string;
  location: string;
  missable?: boolean;
  editionNote?: string;
  category:
    | 'chest'
    | 'tail'
    | 'small-tail'
    | 'lali-ho'
    | 'eidolon'
    | 'character'
    | 'band'
    | 'adamantite'
    | 'key-item';
}

export interface InlineShopEntry {
  shopName: string;
  location: string;
  items: {
    name: string;
    price: string;
    note?: string;
  }[];
  editionNote?: string;
}

export interface InlineBossGuide {
  name: string;
  spoilerAlias?: string;
  hpNote?: string;
  weaknesses: string;
  moonAdvice: string;
  partyRequirement?: string;
  strategy: string[];
  rewards: string;
  editionNote?: string;
}

export interface WalkthroughStop {
  id: string;
  order: number;
  taleId: TaleId;
  taleLabel: string;
  title: string;
  spoilerTitle?: string;
  area: string;
  moonTip?: string;
  cutoffWarning?: string;
  systemIntros?: WalkthroughSystemIntro[];
  editionDelta?: {
    remake3d?: string;
    psp2d?: string;
    wiiware2d?: string;
  };
  tags: ContentTag[];
  summary: string;
  steps: WalkthroughStep[];
  bonusRoute?: WalkthroughBonusRoute;
  pickups: WalkthroughPickup[];
  inlineEnemies: string[];
  inlineShops?: InlineShopEntry[];
  boss?: InlineBossGuide;
  storyModeEssential?: boolean;
}

export interface MissableCutoff {
  id: string;
  title: string;
  taleId: TaleId;
  taleLabel: string;
  severity: 'critical' | 'high' | 'medium';
  appliesTo: 'both' | '2d-only' | '3d-only';
  cutoffPoint: string;
  consequence: string;
  howToSecure: string[];
  spoilerAlias?: string;
  tags: ContentTag[];
}

export interface MoonPhaseInfo {
  id: MoonPhaseId;
  name: string;
  order: number;
  attackMod: '+25%' | '0%' | '-25%';
  skillMod: '+25%' | '0%' | '-25%';
  whiteMagicMod: '+25%' | '0%' | '-25%';
  blackMagicMod: '+25%' | '0%' | '-25%';
  divineHealEffect: string;
  storyTriggers: string[];
  tacticalSummary: string;
}

export interface MoonRareSpawn {
  id: string;
  enemyName: string;
  moonPhase: MoonPhaseId;
  taleLocation: string;
  crystalsLocation: string;
  dropName: string;
  appliesTo: 'both' | '2d-only';
  note?: string;
}

export interface TailTradeItem {
  id: string;
  tailName: string;
  sourceEnemy: string;
  moonPhase: MoonPhaseId | 'any';
  taleLocation: string;
  crystalsLocation: string;
  reward3d: string;
  reward2d: string;
  effect: string;
  achievementTitle?: string;
  altAcquisition?: string;
}

export interface SmallTailSpot {
  id: string;
  index: number;
  region: string;
  exactSpot: string;
  requirement?: string;
}

export interface LustfulLaliHoSpot {
  id: string;
  index: number;
  taleLabel: string;
  location: string;
  howToGet: string;
  missable: boolean;
}

export interface PlayableCharacterEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  originTale: TaleId;
  originLabel: string;
  role: string;
  commands: string[];
  unlockNote: string;
  editionNote?: string;
}

export interface BandAbilityEntry {
  id: string;
  name: string;
  members: string[];
  commands2d: string;
  mpCost: number;
  target: 'Single' | 'All' | 'Party' | 'Users' | 'Random';
  breaksDamageLimit: boolean;
  unlockMethod: 'story' | 'search-or-battle' | 'save-point-scene';
  tier: 'S' | 'A' | 'B';
  effect: string;
  recommendedFor: string;
}

export interface SuperbossEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  edition: '3d-only' | '2d-psp-only' | '2d-both' | 'both';
  location: string;
  hpVerified?: string;
  unlockOrRequirement: string;
  reward: string;
  keyMechanics: string[];
  recommendedParty: string;
  moonPhaseTip: string;
}

export interface ChallengeDungeonEntry {
  id: string;
  taleId: TaleId;
  taleLabel: string;
  location2d: string;
  wiiwareNote?: string;
  keyRewards: string[];
  remake3dReplacement: string;
}

export interface BestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  taleLabels: string[];
  location: string;
  category: 'Regular' | 'Rare Moon Spawn' | 'Boss' | 'Superboss';
  moonPhase?: MoonPhaseId;
  weaknesses: string;
  dropsOrSteal: string;
  tactics: string;
  edition: 'both' | '3d-only' | '2d-only';
  taleOverrides?: Partial<
    Record<
      TaleId,
      {
        weaknesses?: string;
        dropsOrSteal?: string;
        tactics?: string;
      }
    >
  >;
}

export interface NumberedBestiary2DEntry {
  id: string;
  number: number;
  name: string;
  spoilerAlias?: string;
  category: 'Regular' | 'Rare Moon Spawn' | 'Boss' | 'Superboss';
  taleIds: TaleId[];
  taleLabels: string[];
  location: string;
  moonPhase?: MoonPhaseId;
  hp: string;
  exp: string;
  gil: string;
  enemyType?: string;
  weaknesses: string;
  dropsOrSteal: string;
  editionTag: '2d-both' | 'psp-only';
  removedIn3d?: boolean;
  note?: string;
}

export interface NumberedBestiary3DEntry {
  id: string;
  taleId: TaleId;
  taleLabel: string;
  number: number;
  name: string;
  spoilerAlias?: string;
  category: 'Regular' | 'Rare Moon Spawn' | 'Boss' | 'Superboss';
  location: string;
  moonPhase?: MoonPhaseId;
  missable?: boolean;
  missableNote?: string;
  weaknesses: string;
  dropsOrSteal: string;
  hpNote?: string;
  exclusive3d?: boolean;
  note?: string;
}

export interface ArmoryItemEntry {
  id: string;
  name: string;
  slot: 'Weapon' | 'Shield' | 'Helm' | 'Armor' | 'Gloves' | 'Accessory';
  users: string;
  statsSummary: string;
  source3d: string;
  source2d: string;
  missableNote?: string;
}

export interface AchievementEntry {
  id: string;
  number: number;
  name: string;
  requirement: string;
  category:
    | 'Story'
    | 'Tails'
    | 'Gear'
    | 'Eidolons'
    | 'Ability'
    | 'Bands'
    | 'Levels'
    | 'Gil'
    | 'Combat'
    | 'Bestiary'
    | 'Collectibles'
    | 'Meta';
  missable: boolean;
  tip: string;
  hidden?: boolean;
}

export interface GuidePreferences {
  theme: ThemeMode;
  spoilerSafe: boolean;
  editionMode: EditionMode;
  guideMode: GuideMode;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeTaleFilter: TaleId | 'all';
  activeMoonPreview: MoonPhaseId;
  showOnlyMissables: boolean;
}

export type SyncStatus = 'local-only' | 'idle' | 'syncing' | 'synced' | 'conflict' | 'error';

export interface SyncConflict {
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}
