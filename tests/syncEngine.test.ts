import { describe, expect, it } from 'vitest';
import { createDefaultState } from '../src/lib/storage';
import {
  buildSyncConflict,
  hasMeaningfulProgress,
  mergeStates,
  statesDiffer,
} from '../src/lib/syncEngine';

describe('FFIV-TAY sync engine & conflict resolution', () => {
  it('detects meaningful progress and diffs accurately', () => {
    const empty = createDefaultState();
    expect(hasMeaningfulProgress(empty)).toBe(false);

    const local = {
      ...empty,
      checked: { 'tail-blue': true, 'llh-6': true },
      notes: 'Grabbed Kaipo LLH #6',
      updatedAt: 1000,
    };
    const cloud = {
      ...empty,
      checked: { 'tail-blue': true, 'tail-pink': true },
      notes: 'Farmed Flan Princess on B5 SE',
      updatedAt: 2000,
    };

    expect(hasMeaningfulProgress(local)).toBe(true);
    expect(statesDiffer(local, local)).toBe(false);
    expect(statesDiffer(local, cloud)).toBe(true);

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.onlyLocalIds).toEqual(['llh-6']);
    expect(conflict.onlyCloudIds).toEqual(['tail-pink']);

    const merged = mergeStates(local, cloud);
    expect(merged.checked).toEqual({
      'llh-6': true,
      'tail-blue': true,
      'tail-pink': true,
    });
    expect(merged.notes).toContain('Grabbed Kaipo LLH #6');
    expect(merged.notes).toContain('Farmed Flan Princess on B5 SE');
  });
});
