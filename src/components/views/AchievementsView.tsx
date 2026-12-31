import { useEffect, useMemo, useState } from 'react';
import {
  PSP_RETROACHIEVEMENTS_NOTE,
  STEAM_ACHIEVEMENTS,
} from '../../data/achievementsData';
import type { AchievementEntry, EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusedId?: string | null;
}

const CATEGORIES: ('All' | AchievementEntry['category'])[] = [
  'All',
  'Story',
  'Tails',
  'Gear',
  'Eidolons',
  'Bands',
  'Bestiary',
  'Collectibles',
  'Ability',
  'Levels',
  'Gil',
  'Combat',
  'Meta',
];

export function AchievementsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusedId,
}: AchievementsViewProps) {
  const [cat, setCat] = useState<'All' | AchievementEntry['category']>('All');
  const [onlyMissable, setOnlyMissable] = useState(false);

  useEffect(() => {
    if (!focusedId) return;
    setCat('All');
    setOnlyMissable(false);
    const timer = window.setTimeout(() => {
      document.getElementById(focusedId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusedId]);

  const filtered = useMemo(() => {
    return STEAM_ACHIEVEMENTS.filter((a) => {
      if (cat !== 'All' && a.category !== cat) return false;
      if (onlyMissable && !a.missable) return false;
      return true;
    });
  }, [cat, onlyMissable]);

  const unlocked = STEAM_ACHIEVEMENTS.filter((a) => checked[a.id]).length;

  return (
    <div className="space-y-5">
      <div className="lunar-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
              Steam / iOS / Android 3D Completion + PSP RetroAchievements
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              All 50 Achievements ({unlocked} / {STEAM_ACHIEVEMENTS.length} Unlocked)
            </h1>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
            <input
              type="checkbox"
              checked={onlyMissable}
              onChange={(e) => setOnlyMissable(e.target.checked)}
              className="accent-[var(--accent-danger)]"
            />
            <span>Missable Only</span>
          </label>
        </div>

        {editionMode !== 'remake-3d' && (
          <div className="lunar-callout-baron mt-3 rounded-xl p-3 text-xs text-[var(--ink-secondary)]">
            <strong className="text-[var(--ink-primary)]">PSP 2D Note:</strong>{' '}
            {PSP_RETROACHIEVEMENTS_NOTE}
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                cat === c
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {c === 'Meta' ? 'Overall' : c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((ach) => (
          <label
            key={ach.id}
            id={ach.id}
            className="lunar-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs"
          >
            <input
              type="checkbox"
              checked={checked[ach.id] === true}
              onChange={() => onToggle(ach.id)}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-lunar)]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  #{ach.number}. {ach.name}
                </span>
                <div className="flex items-center gap-1.5">
                  {ach.missable && (
                    <span className="lunar-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                      MISSABLE
                    </span>
                  )}
                  <span className="lunar-badge-baron rounded px-2 py-0.5 font-mono text-[10px]">
                    {ach.category === 'Meta' ? 'Overall' : ach.category}
                  </span>
                </div>
              </div>
              <p className="text-[var(--ink-primary)]">{ach.requirement}</p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <SpoilerText text={ach.tip} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
