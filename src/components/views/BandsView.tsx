import { useEffect, useMemo, useState } from 'react';
import { BAND_ABILITIES, PLAYABLE_CHARACTERS } from '../../data/bandsEndgameData';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface BandsViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusedId?: string | null;
}

export function BandsView({ editionMode, spoilerSafe, focusedId }: BandsViewProps) {
  const [search, setSearch] = useState('');
  const [bdlOnly, setBdlOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'bands' | 'roster'>('bands');
  const is3d = editionMode === 'remake-3d';

  useEffect(() => {
    if (!focusedId) return;
    if (PLAYABLE_CHARACTERS.some((c) => c.id === focusedId)) {
      setViewMode('roster');
    } else if (BAND_ABILITIES.some((b) => b.id === focusedId)) {
      setViewMode('bands');
      setSearch('');
      setBdlOnly(false);
    }
    const timer = window.setTimeout(() => {
      document.getElementById(focusedId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusedId]);

  const filteredBands = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BAND_ABILITIES.filter((b) => {
      if (bdlOnly && !b.breaksDamageLimit) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.members.some((m) => m.toLowerCase().includes(q)) ||
        b.effect.toLowerCase().includes(q)
      );
    });
  }, [search, bdlOnly]);

  return (
    <div className="space-y-5">
      <div className="lunar-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
              All 22 Playable Characters &amp; Team Attacks
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Playable Characters &amp; Top Band Abilities
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {is3d
                ? '3D Remake: All Bands are pre-listed and unlock/level automatically by fighting battles with required party members. Remember to rest at EVERY True Moon save point for camp-scene Bands!'
                : '2D PSP / WiiWare: Use Band → Search for Bands with the exact commands below (first activation costs 0 MP). Remember to rest at EVERY True Moon save point!'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={viewMode === 'bands'}
              onClick={() => setViewMode('bands')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                viewMode === 'bands'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              Top {BAND_ABILITIES.length} Bands
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'roster'}
              onClick={() => setViewMode('roster')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                viewMode === 'roster'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              All {PLAYABLE_CHARACTERS.length} Heroes
            </button>
          </div>
        </div>

        {viewMode === 'bands' && (
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by Band name, character (Cecil, Kain, Rydia, Edge…) or effect…"
              aria-label="Filter Band abilities"
              className="lunar-input flex-1 rounded-xl px-3 py-2 text-xs"
            />
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)]">
              <input
                type="checkbox"
                checked={bdlOnly}
                onChange={(e) => setBdlOnly(e.target.checked)}
                className="accent-[var(--accent-amber)]"
              />
              <span>Break Damage Limit (9,999+) Only</span>
            </label>
          </div>
        )}
      </div>

      {viewMode === 'bands' ? (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredBands.map((band) => (
            <article key={band.id} id={band.id} className="lunar-card rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {band.name}
                </h2>
                <div className="flex items-center gap-1.5">
                  {band.breaksDamageLimit && (
                    <span className="lunar-badge-amber rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                      Breaks 9,999 Cap
                    </span>
                  )}
                  <span className="lunar-badge-baron rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {band.mpCost} MP · {band.target}
                  </span>
                </div>
              </div>
              <p className="mt-1.5 font-semibold text-[var(--accent-lunar)]">
                Members:{' '}
                <SpoilerText text={band.members.join(' + ')} spoilerSafe={spoilerSafe} />
              </p>
              {!is3d && (
                <p className="mt-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                  2D Search Commands:{' '}
                  <SpoilerText text={band.commands2d} spoilerSafe={spoilerSafe} />
                </p>
              )}
              <p className="mt-1.5 text-[var(--ink-primary)]">
                <SpoilerText text={band.effect} spoilerSafe={spoilerSafe} />
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                Best for: <SpoilerText text={band.recommendedFor} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLAYABLE_CHARACTERS.map((char) => (
            <article key={char.id} id={char.id} className="lunar-card rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {spoilerSafe && char.spoilerAlias ? (
                    <SpoilerText
                      text={`[[SPOILER:${char.spoilerAlias}|${char.name}]]`}
                      spoilerSafe={spoilerSafe}
                    />
                  ) : (
                    char.name
                  )}
                </h2>
                <span className="font-mono text-[10px] font-semibold text-[var(--accent-baron)]">
                  {char.originLabel}
                </span>
              </div>
              <p className="mt-0.5 font-semibold text-[var(--accent-lunar)]">{char.role}</p>
              <p className="mt-2 text-[var(--ink-primary)]">
                <strong>Commands:</strong> {char.commands.join(' · ')}
              </p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                <SpoilerText text={char.unlockNote} spoilerSafe={spoilerSafe} />
              </p>
              {char.editionNote && (
                <p className="mt-1 font-mono text-[10px] text-[var(--accent-amber)]">
                  {char.editionNote}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
