import type { EditionMode, TaleId } from '../types/guide';
import type { TrackableCategory, TrackableItem } from '../data/trackables';

export interface ProgressSnapshot {
  completed: number;
  total: number;
  percent: number;
  missablesCompleted: number;
  missablesTotal: number;
  missablesRemaining: number;
  byCategory: Record<TrackableCategory, { completed: number; total: number; percent: number }>;
  byTale: Record<TaleId, { completed: number; total: number; percent: number }>;
}

const CATEGORIES: TrackableCategory[] = [
  'walkthrough',
  'missable',
  'tail',
  'small-tail',
  'lali-ho',
  'adamantite',
  'eidolon',
  'superboss',
  'achievement',
];

const TALES: TaleId[] = [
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
];

export function itemAppliesToEdition(item: TrackableItem, edition: EditionMode): boolean {
  if (!item.edition || item.edition === 'both') return true;
  if (item.edition === '3d-only') return edition === 'remake-3d';
  if (item.edition === '2d-psp-only') return edition === 'psp-2d';
  return edition === 'psp-2d' || edition === 'wiiware-2d';
}

export function computeProgressSnapshot(
  items: TrackableItem[],
  checked: Record<string, boolean>,
  edition: EditionMode,
): ProgressSnapshot {
  const active = items.filter((item) => itemAppliesToEdition(item, edition));
  const byCategory = {} as ProgressSnapshot['byCategory'];
  for (const cat of CATEGORIES) {
    byCategory[cat] = { completed: 0, total: 0, percent: 0 };
  }
  const byTale = {} as ProgressSnapshot['byTale'];
  for (const tale of TALES) {
    byTale[tale] = { completed: 0, total: 0, percent: 0 };
  }

  let completed = 0;
  let missablesCompleted = 0;
  let missablesTotal = 0;

  for (const item of active) {
    const isDone = checked[item.id] === true;
    if (isDone) completed += 1;

    byCategory[item.category].total += 1;
    if (isDone) byCategory[item.category].completed += 1;

    if (item.taleId) {
      byTale[item.taleId].total += 1;
      if (isDone) byTale[item.taleId].completed += 1;
    }

    if (item.missable) {
      missablesTotal += 1;
      if (isDone) missablesCompleted += 1;
    }
  }

  for (const cat of CATEGORIES) {
    const bucket = byCategory[cat];
    bucket.percent = bucket.total > 0 ? Math.round((bucket.completed / bucket.total) * 100) : 0;
  }
  for (const tale of TALES) {
    const bucket = byTale[tale];
    bucket.percent = bucket.total > 0 ? Math.round((bucket.completed / bucket.total) * 100) : 0;
  }

  const total = active.length;
  return {
    completed,
    total,
    percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    missablesCompleted,
    missablesTotal,
    missablesRemaining: Math.max(0, missablesTotal - missablesCompleted),
    byCategory,
    byTale,
  };
}

export interface TrueEndingGateStatus {
  id: string;
  label: string;
  requiredIds: string[];
  satisfied: boolean;
  editionNote?: string;
}

export function evaluateTrueEndingGates(
  checked: Record<string, boolean>,
  edition: EditionMode,
  gateDefinitions: {
    id: string;
    label: string;
    requiredIds: string[];
    alternateRequiredIds?: string[];
    appliesTo?: 'both' | '2d-only' | '3d-only';
    editionNote?: string;
  }[],
): TrueEndingGateStatus[] {
  return gateDefinitions
    .filter((g) => {
      if (!g.appliesTo || g.appliesTo === 'both') return true;
      return edition === 'remake-3d' ? g.appliesTo === '3d-only' : g.appliesTo === '2d-only';
    })
    .map((g) => {
      const primaryOk =
        g.requiredIds.length > 0 && g.requiredIds.every((id) => checked[id] === true);
      const altOk =
        Boolean(g.alternateRequiredIds && g.alternateRequiredIds.length > 0) &&
        g.alternateRequiredIds!.every((id) => checked[id] === true);
      return {
        id: g.id,
        label: g.label,
        requiredIds: g.requiredIds,
        satisfied: primaryOk || altOk,
        editionNote: g.editionNote,
      };
    });
}
