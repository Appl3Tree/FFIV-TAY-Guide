import { useEffect, useMemo, useState } from 'react';
import { ARMORY_ITEMS, BESTIARY_ENTRIES, REGIONAL_SHOPS } from '../../data/encyclopediaData';
import { EDITION_META } from '../../data/guideMeta';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusedId?: string | null;
}

type CodexSection = 'bestiary' | 'armory' | 'shops';

export function CodexView({ editionMode, spoilerSafe, focusedId }: CodexViewProps) {
  const [section, setSection] = useState<CodexSection>('bestiary');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const is3d = editionMode === 'remake-3d';

  useEffect(() => {
    if (!focusedId) return;
    if (ARMORY_ITEMS.some((item) => item.id === focusedId)) {
      setSection('armory');
      setCategory('all');
      setQuery('');
    } else if (BESTIARY_ENTRIES.some((entry) => entry.id === focusedId)) {
      setSection('bestiary');
      setCategory('all');
      setQuery('');
    } else if (focusedId.startsWith('shop-')) {
      setSection('shops');
    }
    const timer = window.setTimeout(() => {
      document.getElementById(focusedId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusedId]);

  const filteredBestiary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BESTIARY_ENTRIES.filter((entry) => {
      if (is3d && entry.edition === '2d-only') return false;
      if (!is3d && entry.edition === '3d-only') return false;
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.location.toLowerCase().includes(q) ||
        entry.dropsOrSteal.toLowerCase().includes(q) ||
        entry.weaknesses.toLowerCase().includes(q)
      );
    });
  }, [query, category, is3d]);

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

  return (
    <div className="space-y-5">
      <div className="lunar-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
              On-Demand Reference Encyclopedia
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Bestiary ({EDITION_META[editionMode].bestiaryTotal}), BiS Armory &amp; Shops
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'bestiary', label: `Bestiary (${BESTIARY_ENTRIES.length} Key Foes)` },
              { id: 'armory', label: `BiS Armory (${ARMORY_ITEMS.length})` },
              { id: 'shops', label: `Shops (${REGIONAL_SHOPS.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={section === tab.id}
                onClick={() => {
                  setSection(tab.id as CodexSection);
                  setCategory('all');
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

        {section !== 'shops' && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                section === 'bestiary'
                  ? 'Search enemy, weakness, Tail drop, or Tale location…'
                  : 'Search Adamant, Ragnarok, Hero Shield, Ribbon, Twin Stars…'
              }
              aria-label="Filter encyclopedia"
              className="lunar-input flex-1 rounded-xl px-3 py-2 text-xs"
            />
            <div className="flex flex-wrap gap-1.5">
              {(section === 'bestiary'
                ? ['all', 'Regular', 'Rare Moon Spawn', 'Boss', 'Superboss']
                : ['all', 'Weapon', 'Shield', 'Armor', 'Helm', 'Gloves', 'Accessory']
              ).map((cat) => (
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

      {section === 'bestiary' && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredBestiary.map((entry) => {
            const nameText =
              spoilerSafe && entry.spoilerAlias
                ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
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
          })}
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
