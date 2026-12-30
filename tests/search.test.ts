import { describe, expect, it } from 'vitest';
import { CORE_SEARCH_DOCS, loadExtendedSearchDocs, searchDocs } from '../src/data/searchIndex';
import { parseSpoilerSegments, resolveSpoilerString } from '../src/lib/spoilerText';

describe('FFIV-TAY search index & spoiler redaction', () => {
  it('returns relevant results across core and lazy extended docs', async () => {
    const extended = await loadExtendedSearchDocs();
    const all = [...CORE_SEARCH_DOCS, ...extended];
    expect(all.length).toBeGreaterThan(150);

    const mindflayer = searchDocs(all, 'Mindflayer', 5);
    expect(mindflayer.length).toBeGreaterThan(0);

    const pinkTail = searchDocs(all, 'Pink Tail', 5);
    expect(pinkTail.length).toBeGreaterThan(0);

    const lunarBahamut = searchDocs(all, 'Lunar Bahamut', 5);
    expect(lunarBahamut.length).toBeGreaterThan(0);
  });

  it('redacts [[SPOILER:Alias|Reveal]] cleanly in spoiler-safe mode', () => {
    const raw = 'Bring [[SPOILER:Man in Black|Golbez]] and Ceodore against [[SPOILER:Dark Knight|Dark Knight Cecil]].';
    const segs = parseSpoilerSegments(raw);
    expect(segs.filter((s) => s.spoiler)).toHaveLength(2);
    expect(resolveSpoilerString(raw, true)).toBe('Bring Man in Black and Ceodore against Dark Knight.');
    expect(resolveSpoilerString(raw, false)).toBe('Bring Golbez and Ceodore against Dark Knight Cecil.');
  });
});
