import { useEffect, useMemo, useState } from 'react';
import { EDITION_META } from '../../data/guideMeta';
import { MISSABLE_CUTOFFS } from '../../data/missablesData';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface MissablesViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusedId?: string | null;
}

export function MissablesView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusedId,
}: MissablesViewProps) {
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'high' | 'medium'>('all');
  const [onlyUnchecked, setOnlyUnchecked] = useState(false);

  useEffect(() => {
    if (!focusedId) return;
    setSeverityFilter('all');
    setOnlyUnchecked(false);
    const timer = window.setTimeout(() => {
      document.getElementById(focusedId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focusedId]);

  const items = useMemo(() => {
    return MISSABLE_CUTOFFS.filter((m) => {
      if (editionMode === 'remake-3d' && m.appliesTo === '2d-only') return false;
      if (editionMode !== 'remake-3d' && m.appliesTo === '3d-only') return false;
      if (severityFilter !== 'all' && m.severity !== severityFilter) return false;
      if (onlyUnchecked && checked[m.id]) return false;
      return true;
    });
  }, [editionMode, severityFilter, onlyUnchecked, checked]);

  const securedCount = items.filter((m) => checked[m.id]).length;

  return (
    <div className="space-y-5">
      <div className="lunar-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-danger)]">
              Zero-Missable &amp; True Ending Ledger
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Permanent Cutoffs, Eidolon Recovery &amp; Survival Gates
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Filtered for your active Edition Lens ({EDITION_META[editionMode].shortLabel}).{' '}
              <strong>{securedCount}</strong> / <strong>{items.length}</strong> secured.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'critical', 'high', 'medium'] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                aria-pressed={severityFilter === sev}
                onClick={() => setSeverityFilter(sev)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold uppercase ${
                  severityFilter === sev
                    ? 'tab-pill-active'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                {sev}
              </button>
            ))}
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-secondary)]">
              <input
                type="checkbox"
                checked={onlyUnchecked}
                onChange={(e) => setOnlyUnchecked(e.target.checked)}
                className="accent-[var(--accent-amber)]"
              />
              Unchecked only
            </label>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((m) => {
          const isDone = checked[m.id] === true;
          const badgeClass =
            m.severity === 'critical'
              ? 'lunar-badge-danger'
              : m.severity === 'high'
                ? 'lunar-badge-amber'
                : 'lunar-badge-baron';

          return (
            <article
              key={m.id}
              id={m.id}
              className={`lunar-card rounded-2xl p-4 ${isDone ? 'opacity-80' : ''}`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => onToggle(m.id)}
                  aria-label={`Mark ${m.title} secured`}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-lunar)]"
                />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${badgeClass}`}>
                      {m.severity}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent-baron)]">
                      {m.taleLabel}
                    </span>
                    {m.appliesTo !== 'both' && (
                      <span className="lunar-badge-purple rounded px-2 py-0.5 font-mono text-[10px]">
                        {m.appliesTo === '2d-only' ? '2D ONLY' : '3D ONLY'}
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={m.title} spoilerSafe={spoilerSafe} />
                  </h2>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    <strong className="text-[var(--accent-danger)]">Cutoff:</strong>{' '}
                    <SpoilerText text={m.cutoffPoint} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">If Missed:</strong>{' '}
                    <SpoilerText text={m.consequence} spoilerSafe={spoilerSafe} />
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)]">
                    {m.howToSecure.map((step, i) => (
                      <li key={i}>
                        <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
