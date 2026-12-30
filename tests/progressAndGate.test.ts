import { describe, expect, it } from 'vitest';
import { computeProgressSnapshot, evaluateTrueEndingGates } from '../src/lib/progressAndGate';
import type { TrackableItem } from '../src/data/trackables';

const SAMPLE_ITEMS: TrackableItem[] = [
  { id: 'a', label: 'Ceodore Stop 1', category: 'walkthrough', taleId: 'ceodore' },
  { id: 'b', label: 'Mindflayer Summon', category: 'missable', taleId: 'palom', missable: true },
  { id: 'c', label: 'Lunar Bahamut (3D)', category: 'superboss', taleId: 'crystals', edition: '3d-only' },
  { id: 'd', label: 'Lost Babil (PSP)', category: 'superboss', taleId: 'crystals', edition: '2d-only' },
];

describe('FFIV-TAY edition-aware progress & True Ending gate evaluation', () => {
  it('filters trackables by active edition (3D vs 2D PSP)', () => {
    const snap3d = computeProgressSnapshot(SAMPLE_ITEMS, { a: true, c: true }, 'remake-3d');
    expect(snap3d.total).toBe(3);
    expect(snap3d.completed).toBe(2);
    expect(snap3d.missablesRemaining).toBe(1);

    const snap2d = computeProgressSnapshot(SAMPLE_ITEMS, { a: true, d: true }, 'psp-2d');
    expect(snap2d.total).toBe(3);
    expect(snap2d.completed).toBe(2);
  });

  it('evaluates True Ending survival gates accurately per edition', () => {
    const gates = [
      { id: 'dark-knight', label: 'Golbez Survival', requiredIds: ['b'] },
      { id: 'eblan-2d', label: 'Eblan Four (2D)', requiredIds: ['d'], appliesTo: '2d-only' as const },
    ];
    const eval3d = evaluateTrueEndingGates({ b: true }, 'remake-3d', gates);
    expect(eval3d).toHaveLength(1);
    expect(eval3d[0].satisfied).toBe(true);

    const eval2d = evaluateTrueEndingGates({ b: true }, 'psp-2d', gates);
    expect(eval2d).toHaveLength(2);
    expect(eval2d[1].satisfied).toBe(false);
  });
});
