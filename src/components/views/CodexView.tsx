import { useEffect, useMemo, useRef, useState } from 'react';
import { ARMORY_ITEMS, BESTIARY_ENTRIES, REGIONAL_SHOPS } from '../../data/encyclopediaData';
import { EDITION_META, TALE_META } from '../../data/guideMeta';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type {
  EditionMode,
  MoonPhaseId,
  NumberedBestiary2DEntry,
  NumberedBestiary3DEntry,
  TaleId,
} from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusedId?: string | null;
  focusSeq?: number;
  onClearFocus?: () => void;
}

type CodexSection = 'bestiary' | 'armory' | 'shops';
type BestiaryViewMode = '3d-621' | '2d-363' | 'curated-63';

interface LoadedBestiaryCatalog {
  list2d: NumberedBestiary2DEntry[];
  list3d: NumberedBestiary3DEntry[];
}

const PAGE_SIZE = 24;
const CURATED_SPOILER_FALLBACKS: Record<string, string> = {
  "Zeromus's Malice": "Lunarians' Tale Climax Boss",
  'Zeromus’s Malice': "Lunarians' Tale Climax Boss",
};
const MOON_FILTERS: { id: 'all' | MoonPhaseId; label: string }[] = [
  { id: 'all', label: 'All Moons' },
  { id: 'new', label: 'New' },
  { id: 'waxing', label: 'Waxing' },
  { id: 'full', label: 'Full' },
  { id: 'waning', label: 'Waning' },
];

export function CodexView({
  editionMode,
  spoilerSafe,
  focusedId,
  focusSeq = 0,
  onClearFocus,
}: CodexViewProps) {
  const is3d = editionMode === 'remake-3d';
  const isWii = editionMode === 'wiiware-2d';

  const [section, setSection] = useState<CodexSection>('bestiary');
  const [bestiaryMode, setBestiaryMode] = useState<BestiaryViewMode>(is3d ? '3d-621' : '2d-363');
  const [catalog, setCatalog] = useState<LoadedBestiaryCatalog | null>(null);
  const [loadingCatalog, setLoadingCatalog] = useState(false);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [taleFilter, setTaleFilter] = useState<'all' | TaleId>('all');
  const [moonFilter, setMoonFilter] = useState<'all' | MoonPhaseId>('all');
  const [specialOnly, setSpecialOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [pendingFocusId, setPendingFocusId] = useState<string | null>(null);

  const scrollTimerRef = useRef<number | null>(null);
  const codexTopRef = useRef<HTMLDivElement | null>(null);
  const prevEditionRef = useRef<EditionMode>(editionMode);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // Sync numbered Bestiary edition mode ONLY when global editionMode actually changes (never on pendingFocusId clear)
  useEffect(() => {
    if (prevEditionRef.current === editionMode) return;
    prevEditionRef.current = editionMode;
    setBestiaryMode((prev) => {
      if (prev === 'curated-63') return prev;
      return editionMode === 'remake-3d' ? '3d-621' : '2d-363';
    });
    setSpecialOnly(false);
    setPage(1);
  }, [editionMode]);

  // Lazily load bestiaryCatalog.ts ONLY when Bestiary numbered mode is active (StrictMode-safe: no loadingCatalog dep)
  useEffect(() => {
    if (section !== 'bestiary' || bestiaryMode === 'curated-63' || catalog) return;
    let active = true;
    setLoadingCatalog(true);
    import('../../data/bestiaryCatalog')
      .then((mod) => {
        if (active) {
          setCatalog({ list2d: mod.BESTIARY_2D_363, list3d: mod.BESTIARY_3D_621 });
        }
      })
      .finally(() => {
        if (active) setLoadingCatalog(false);
      });
    return () => {
      active = false;
    };
  }, [section, bestiaryMode, catalog]);

  // Handle ⌘K focus jumps cleanly across curated, 3D-621, 2D-363, Armory, and Shops
  useEffect(() => {
    if (!focusedId) return;
    if (focusedId.startsWith('b3d-')) {
      setSection('bestiary');
      setBestiaryMode('3d-621');
      setQuery('');
      setCategory('all');
      setTaleFilter('all');
      setMoonFilter('all');
      setSpecialOnly(false);
      setPendingFocusId(focusedId);
      return;
    }
    if (focusedId.startsWith('b2d-')) {
      setSection('bestiary');
      setBestiaryMode('2d-363');
      setQuery('');
      setCategory('all');
      setTaleFilter('all');
      setMoonFilter('all');
      setSpecialOnly(false);
      setPendingFocusId(focusedId);
      return;
    }
    if (BESTIARY_ENTRIES.some((entry) => entry.id === focusedId)) {
      setSection('bestiary');
      setBestiaryMode('curated-63');
      setCategory('all');
      setTaleFilter('all');
      setMoonFilter('all');
      setSpecialOnly(false);
      setQuery('');
    } else if (ARMORY_ITEMS.some((item) => item.id === focusedId)) {
      setSection('armory');
      setCategory('all');
      setQuery('');
    } else if (focusedId.startsWith('shop-') || REGIONAL_SHOPS.some((s) => s.shopName === focusedId)) {
      setSection('shops');
      setQuery('');
    }

    if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    const id = focusedId;
    scrollTimerRef.current = window.setTimeout(() => {
      const target =
        document.getElementById(id) ??
        document.getElementById(
          `shop-${REGIONAL_SHOPS.findIndex((s) => s.shopName === id) + 1}`,
        );
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      scrollTimerRef.current = null;
      onClearFocus?.();
    }, 100);
  }, [focusedId, focusSeq, onClearFocus]);

  const filtered3D = useMemo(() => {
    if (!catalog) return [];
    const q = query.trim().toLowerCase();
    return catalog.list3d.filter((entry) => {
      if (taleFilter !== 'all' && entry.taleId !== taleFilter) return false;
      if (category !== 'all' && entry.category !== category) return false;
      if (moonFilter !== 'all' && entry.moonPhase !== moonFilter) return false;
      if (specialOnly && !entry.missable) return false;
      if (!q) return true;
      const numCode = `#${String(entry.number).padStart(3, '0')}`;
      const shortNum = `#${entry.number}`;
      const visibleName = spoilerSafe && entry.spoilerAlias ? entry.spoilerAlias : entry.name;
      const visibleLoc = resolveSpoilerString(entry.location, spoilerSafe);
      const visibleDrops = resolveSpoilerString(entry.dropsOrSteal, spoilerSafe);
      const visibleMiss = entry.missableNote ? resolveSpoilerString(entry.missableNote, spoilerSafe) : '';
      const visibleNote = entry.note ? resolveSpoilerString(entry.note, spoilerSafe) : '';
      return (
        numCode.includes(q) ||
        shortNum === q ||
        visibleName.toLowerCase().includes(q) ||
        entry.taleLabel.toLowerCase().includes(q) ||
        visibleLoc.toLowerCase().includes(q) ||
        entry.weaknesses.toLowerCase().includes(q) ||
        visibleDrops.toLowerCase().includes(q) ||
        visibleMiss.toLowerCase().includes(q) ||
        visibleNote.toLowerCase().includes(q)
      );
    });
  }, [catalog, query, category, taleFilter, moonFilter, specialOnly, spoilerSafe]);

  const filtered2D = useMemo(() => {
    if (!catalog) return [];
    const q = query.trim().toLowerCase();
    return catalog.list2d.filter((entry) => {
      if (taleFilter !== 'all' && !entry.taleIds.includes(taleFilter)) return false;
      if (category !== 'all' && entry.category !== category) return false;
      if (moonFilter !== 'all' && entry.moonPhase !== moonFilter) return false;
      if (specialOnly && !entry.removedIn3d) return false;
      if (!q) return true;
      const numCode = `#${String(entry.number).padStart(3, '0')}`;
      const shortNum = `#${entry.number}`;
      const visibleName = spoilerSafe && entry.spoilerAlias ? entry.spoilerAlias : entry.name;
      const visibleLoc = resolveSpoilerString(entry.location, spoilerSafe);
      const visibleDrops = resolveSpoilerString(entry.dropsOrSteal, spoilerSafe);
      const visibleNote = entry.note ? resolveSpoilerString(entry.note, spoilerSafe) : '';
      return (
        numCode.includes(q) ||
        shortNum === q ||
        visibleName.toLowerCase().includes(q) ||
        visibleLoc.toLowerCase().includes(q) ||
        entry.weaknesses.toLowerCase().includes(q) ||
        visibleDrops.toLowerCase().includes(q) ||
        visibleNote.toLowerCase().includes(q)
      );
    });
  }, [catalog, query, category, taleFilter, moonFilter, specialOnly, spoilerSafe]);

  const filteredCurated = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BESTIARY_ENTRIES.filter((entry) => {
      const isFocusedTarget = focusedId === entry.id;
      if (!isFocusedTarget) {
        if (is3d && entry.edition === '2d-only') return false;
        if (!is3d && entry.edition === '3d-only') return false;
      }
      if (taleFilter !== 'all') {
        const taleLabel = TALE_META.find((t) => t.id === taleFilter)?.label;
        if (taleLabel && !entry.taleLabels.includes(taleLabel)) return false;
      }
      if (category !== 'all' && entry.category !== category) return false;
      if (moonFilter !== 'all' && entry.moonPhase !== moonFilter) return false;
      if (!q) return true;
      const alias = entry.spoilerAlias ?? CURATED_SPOILER_FALLBACKS[entry.name];
      const visibleName = spoilerSafe && alias ? alias : entry.name;
      const visibleLoc = resolveSpoilerString(entry.location, spoilerSafe);
      const visibleDrops = resolveSpoilerString(entry.dropsOrSteal, spoilerSafe);
      const visibleTactics = resolveSpoilerString(entry.tactics, spoilerSafe);
      return (
        visibleName.toLowerCase().includes(q) ||
        visibleLoc.toLowerCase().includes(q) ||
        visibleDrops.toLowerCase().includes(q) ||
        entry.weaknesses.toLowerCase().includes(q) ||
        visibleTactics.toLowerCase().includes(q)
      );
    });
  }, [query, category, taleFilter, moonFilter, is3d, spoilerSafe, focusedId]);

  // Resolve pending ⌘K jump to exact numbered Bestiary page once lazy catalog loads
  useEffect(() => {
    if (!pendingFocusId || !catalog) return;
    const list = bestiaryMode === '3d-621' ? filtered3D : filtered2D;
    const idx = list.findIndex((item) => item.id === pendingFocusId);
    const id = pendingFocusId;
    setPendingFocusId(null);
    if (idx >= 0) {
      const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
      setPage(targetPage);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        scrollTimerRef.current = null;
        onClearFocus?.();
      }, 120);
    } else {
      onClearFocus?.();
    }
  }, [pendingFocusId, catalog, bestiaryMode, filtered3D, filtered2D, onClearFocus]);

  const activeNumberedList = bestiaryMode === '3d-621' ? filtered3D : filtered2D;
  const totalPages = Math.max(1, Math.ceil(activeNumberedList.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const page3D = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered3D.slice(start, start + PAGE_SIZE);
  }, [filtered3D, safePage]);

  const page2D = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered2D.slice(start, start + PAGE_SIZE);
  }, [filtered2D, safePage]);

  const filteredArmory = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARMORY_ITEMS.filter((item) => {
      if (category !== 'all' && item.slot !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.users.toLowerCase().includes(q) ||
        item.statsSummary.toLowerCase().includes(q) ||
        item.source3d.toLowerCase().includes(q) ||
        item.source2d.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    codexTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5">
      <div ref={codexTopRef} className="lunar-card space-y-3 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
              Reference Guide
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Bestiary ({isWii ? '352 WiiWare / 363 PSP' : EDITION_META[editionMode].bestiaryTotal}), Best Gear &amp; Shops
            </h1>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Codex sections">
            {[
              { id: 'bestiary', label: 'Full Bestiary' },
              { id: 'armory', label: `Best Gear (${ARMORY_ITEMS.length})` },
              { id: 'shops', label: `Shops (${REGIONAL_SHOPS.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={section === tab.id}
                onClick={() => {
                  setSection(tab.id as CodexSection);
                  setCategory('all');
                  setPage(1);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  section === tab.id
                    ? 'tab-pill-active'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {section === 'bestiary' && (
          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Bestiary catalog edition">
                {[
                  { id: '3d-621', label: '3D Numbered (621 Slots · 10 Tales)' },
                  { id: '2d-363', label: '2D PSP / WiiWare (#001–#363)' },
                  { id: 'curated-63', label: `Boss & Farm Profiles (${BESTIARY_ENTRIES.length})` },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={bestiaryMode === mode.id}
                    onClick={() => {
                      setBestiaryMode(mode.id as BestiaryViewMode);
                      setSpecialOnly(false);
                      setPage(1);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      bestiaryMode === mode.id
                        ? 'tab-pill-active'
                        : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                {bestiaryMode === '3d-621'
                  ? `${filtered3D.length} of 621 slots shown`
                  : bestiaryMode === '2d-363'
                    ? `${filtered2D.length} of 363 entries shown`
                    : `${filteredCurated.length} key foes shown`}
              </span>
            </div>

            {bestiaryMode === '2d-363' && isWii && (
              <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">2D WiiWare note:</strong> WiiWare has no
                in-game Bestiary menu, but shares entries <strong>#001–#352</strong>. Entries{' '}
                <strong>#353–#363 (Lost Babil)</strong> are exclusive to the PSP Complete Collection.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search #176, Marquis Malboro, Sorceress, Pink Tail, Wraith, Omega, Lost Babil…"
                aria-label="Filter Bestiary"
                className="lunar-input min-w-[210px] flex-1 rounded-xl px-3 py-2 text-xs"
              />
              {bestiaryMode !== 'curated-63' && (
                <button
                  type="button"
                  aria-pressed={specialOnly}
                  onClick={() => {
                    setSpecialOnly((v) => !v);
                    setPage(1);
                  }}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                    specialOnly
                      ? 'lunar-badge-purple'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {bestiaryMode === '3d-621' ? 'Missables Only' : '2D-Only / Cut in 3D'}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Bestiary by Tale">
              <button
                type="button"
                aria-pressed={taleFilter === 'all'}
                onClick={() => {
                  setTaleFilter('all');
                  setPage(1);
                }}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                  taleFilter === 'all'
                    ? 'tab-pill-active'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                All 10 Tales
              </button>
              {TALE_META.map((tale) => (
                <button
                  key={tale.id}
                  type="button"
                  aria-pressed={taleFilter === tale.id}
                  onClick={() => {
                    setTaleFilter(tale.id);
                    setPage(1);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    taleFilter === tale.id
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {tale.shortLabel}
                  {bestiaryMode === '3d-621' ? ` (${tale.bestiary3dCount})` : ''}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Bestiary by category">
                {['all', 'Regular', 'Rare Moon Spawn', 'Boss', 'Superboss'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={category === cat}
                    onClick={() => {
                      setCategory(cat);
                      setPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      category === cat
                        ? 'tab-pill-active'
                        : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {cat === 'all' ? 'All Types' : cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Bestiary by Moon Phase">
                {MOON_FILTERS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={moonFilter === m.id}
                    onClick={() => {
                      setMoonFilter(m.id);
                      setPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      moonFilter === m.id
                        ? 'tab-pill-active'
                        : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {section === 'armory' && (
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Adamant, Ragnarok, Hero Shield, Ribbon, Twin Stars…"
              aria-label="Filter Best Gear"
              className="lunar-input min-w-[200px] flex-1 rounded-xl px-3 py-2 text-xs"
            />
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter gear by slot">
              {['all', 'Weapon', 'Shield', 'Armor', 'Helm', 'Gloves', 'Accessory'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    category === cat
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {section === 'bestiary' && bestiaryMode === '3d-621' && (
        <section className="space-y-4">
          {loadingCatalog && !catalog ? (
            <div role="status" className="lunar-card rounded-2xl p-6 text-center font-mono text-xs text-[var(--ink-muted)]">
              Loading full 621-slot 3D Remake Bestiary…
            </div>
          ) : page3D.length === 0 ? (
            <div role="status" className="lunar-card rounded-2xl p-6 text-center text-xs text-[var(--ink-secondary)]">
              No 3D Bestiary entries match your current filters. Clear the search box or switch back to All 10 Tales.
            </div>
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {page3D.map((entry) => {
                  const nameText =
                    spoilerSafe && entry.spoilerAlias
                      ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                      : entry.name;
                  return (
                    <article key={entry.id} id={entry.id} className="lunar-card rounded-2xl p-4 text-xs">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-xs font-bold text-[var(--accent-lunar)]">
                            #{String(entry.number).padStart(3, '0')}
                          </span>{' '}
                          <h2 className="inline font-display text-sm font-bold text-[var(--ink-primary)]">
                            <SpoilerText text={nameText} spoilerSafe={spoilerSafe} />
                          </h2>
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-1">
                          <span className="lunar-badge-baron rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                            {entry.category}
                            {entry.moonPhase ? ` · ${entry.moonPhase.toUpperCase()} MOON` : ''}
                          </span>
                          {entry.exclusive3d && (
                            <span className="lunar-badge-purple rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                              3D NEW
                            </span>
                          )}
                          {entry.missable && (
                            <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[var(--accent-amber)]">
                              MISSABLE
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-1 font-mono text-[11px] text-[var(--accent-lunar)]">
                        {entry.taleLabel} ·{' '}
                        <SpoilerText text={entry.location} spoilerSafe={spoilerSafe} />
                      </p>
                      {entry.hpNote && (
                        <p className="mt-1 font-mono text-[11px] text-[var(--accent-amber)]">
                          HP: {entry.hpNote}
                        </p>
                      )}
                      <p className="mt-1.5 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Affinities:</strong>{' '}
                        {entry.weaknesses}
                      </p>
                      <p className="mt-1 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Loot:</strong>{' '}
                        <SpoilerText text={entry.dropsOrSteal} spoilerSafe={spoilerSafe} />
                      </p>
                      {entry.missableNote && (
                        <p className="mt-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-[11px] text-[var(--accent-amber)]">
                          <strong>Missable cutoff:</strong>{' '}
                          <SpoilerText text={entry.missableNote} spoilerSafe={spoilerSafe} />
                        </p>
                      )}
                      {entry.note && (
                        <p className="mt-1 text-[11px] text-[var(--ink-primary)]">
                          <SpoilerText text={entry.note} spoilerSafe={spoilerSafe} />
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="Bestiary pagination"
                  className="lunar-card flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 text-xs"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => goToPage(Math.max(1, safePage - 1))}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ← Previous
                  </button>
                  <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                    Page {safePage} of {totalPages} ({filtered3D.length} slots)
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next →
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      )}

      {section === 'bestiary' && bestiaryMode === '2d-363' && (
        <section className="space-y-4">
          {loadingCatalog && !catalog ? (
            <div role="status" className="lunar-card rounded-2xl p-6 text-center font-mono text-xs text-[var(--ink-muted)]">
              Loading full 363-entry 2D PSP / WiiWare Bestiary…
            </div>
          ) : page2D.length === 0 ? (
            <div role="status" className="lunar-card rounded-2xl p-6 text-center text-xs text-[var(--ink-secondary)]">
              No 2D Bestiary entries match your current filters. Clear the search box or switch back to All 10 Tales.
            </div>
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {page2D.map((entry) => {
                  const nameText =
                    spoilerSafe && entry.spoilerAlias
                      ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                      : entry.name;
                  return (
                    <article key={entry.id} id={entry.id} className="lunar-card rounded-2xl p-4 text-xs">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-xs font-bold text-[var(--accent-lunar)]">
                            #{String(entry.number).padStart(3, '0')}
                          </span>{' '}
                          <h2 className="inline font-display text-sm font-bold text-[var(--ink-primary)]">
                            <SpoilerText text={nameText} spoilerSafe={spoilerSafe} />
                          </h2>
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-1">
                          <span className="lunar-badge-baron rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                            {entry.category}
                            {entry.moonPhase ? ` · ${entry.moonPhase.toUpperCase()} MOON` : ''}
                          </span>
                          {entry.editionTag === 'psp-only' ? (
                            <span className="lunar-badge-purple rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                              PSP ONLY
                            </span>
                          ) : entry.removedIn3d ? (
                            <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[var(--accent-amber)]">
                              2D ONLY
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <p className="mt-1 font-mono text-[11px] text-[var(--accent-amber)]">
                        HP: {entry.hp} · EXP: {entry.exp} · Gil: {entry.gil}
                        {entry.enemyType ? ` · ${entry.enemyType}` : ''}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--accent-lunar)]">
                        <SpoilerText text={entry.location} spoilerSafe={spoilerSafe} />
                      </p>
                      <p className="mt-1.5 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Affinities:</strong>{' '}
                        {entry.weaknesses}
                      </p>
                      <p className="mt-1 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Loot:</strong>{' '}
                        <SpoilerText text={entry.dropsOrSteal} spoilerSafe={spoilerSafe} />
                      </p>
                      {entry.note && (
                        <p className="mt-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                          <SpoilerText text={entry.note} spoilerSafe={spoilerSafe} />
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="Bestiary pagination"
                  className="lunar-card flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 text-xs"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => goToPage(Math.max(1, safePage - 1))}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ← Previous
                  </button>
                  <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                    Page {safePage} of {totalPages} ({filtered2D.length} entries)
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next →
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      )}

      {section === 'bestiary' && bestiaryMode === 'curated-63' && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredCurated.length === 0 ? (
            <div role="status" className="lunar-card rounded-2xl p-6 text-center text-xs text-[var(--ink-secondary)] md:col-span-2">
              No curated boss or farm profiles match your current filters.
            </div>
          ) : (
            filteredCurated.map((entry) => {
              const alias = entry.spoilerAlias ?? CURATED_SPOILER_FALLBACKS[entry.name];
              const nameText =
                spoilerSafe && alias
                  ? `[[SPOILER:${alias}|${entry.name}]]`
                  : entry.name;
              return (
                <article key={entry.id} id={entry.id} className="lunar-card rounded-2xl p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      <SpoilerText text={nameText} spoilerSafe={spoilerSafe} />
                    </h2>
                    <span className="lunar-badge-baron rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                      {entry.category}
                      {entry.moonPhase ? ` · ${entry.moonPhase.toUpperCase()} MOON` : ''}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[var(--accent-lunar)]">
                    {entry.taleLabels.join(', ')} ·{' '}
                    <SpoilerText text={entry.location} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="mt-1.5 text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Weaknesses:</strong>{' '}
                    {entry.weaknesses}
                  </p>
                  <p className="mt-1 text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Drops / Steal:</strong>{' '}
                    <SpoilerText text={entry.dropsOrSteal} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="mt-1 text-[var(--ink-primary)]">
                    <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                  </p>
                </article>
              );
            })
          )}
        </div>
      )}

      {section === 'armory' && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredArmory.map((item) => (
            <article key={item.id} id={item.id} className="lunar-card rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {item.name}
                </h2>
                <span className="lunar-badge-purple rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {item.slot}
                </span>
              </div>
              <p className="mt-1 font-semibold text-[var(--accent-baron)]">
                Users: <SpoilerText text={item.users} spoilerSafe={spoilerSafe} />
              </p>
              <p className="mt-1 text-[var(--ink-primary)]">{item.statsSummary}</p>
              <p className="mt-1.5 text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">
                  {is3d ? '3D Remake Source:' : '2D PSP / WiiWare Source:'}
                </strong>{' '}
                {is3d ? item.source3d : item.source2d}
              </p>
              {item.missableNote && (
                <p className="mt-1 font-mono text-[10px] text-[var(--accent-amber)]">
                  Note: {item.missableNote}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      {section === 'shops' && (
        <div className="grid gap-4 md:grid-cols-2">
          {REGIONAL_SHOPS.map((shop, idx) => (
            <article
              key={shop.shopName}
              id={`shop-${idx + 1}`}
              className="lunar-card rounded-2xl p-4 text-xs"
            >
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                {shop.shopName}
              </h2>
              <p className="text-[11px] text-[var(--accent-baron)]">{shop.location}</p>
              {shop.editionNote && (
                <p className="mt-1 text-[11px] text-[var(--accent-amber)]">{shop.editionNote}</p>
              )}
              <ul className="mt-3 space-y-1.5">
                {shop.items.map((item) => (
                  <li
                    key={item.name}
                    className="lunar-divider-row flex items-center justify-between gap-2 pb-1 last:border-none"
                  >
                    <span className="text-[var(--ink-primary)]">
                      {item.name}
                      {item.note ? (
                        <span className="ml-1 text-[var(--ink-muted)]">({item.note})</span>
                      ) : null}
                    </span>
                    <span className="font-mono font-semibold text-[var(--accent-amber)]">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
