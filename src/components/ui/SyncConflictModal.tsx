import { useEffect, useRef } from 'react';
import { EDITION_META } from '../../data/guideMeta';
import { TRACKABLE_MAP } from '../../data/trackables';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { SyncConflict } from '../../types/guide';

interface SyncConflictModalProps {
  conflict: SyncConflict | null;
  spoilerSafe: boolean;
  onResolve: (choice: 'local' | 'cloud' | 'merge') => void;
}

export function SyncConflictModal({
  conflict,
  spoilerSafe,
  onResolve,
}: SyncConflictModalProps) {
  const mergeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!conflict) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => mergeBtnRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(timer);
      window.setTimeout(() => previousFocusRef.current?.focus(), 0);
    };
  }, [conflict]);

  if (!conflict) return null;

  const localCount = Object.values(conflict.localState.checked).filter(Boolean).length;
  const cloudCount = Object.values(conflict.cloudState.checked).filter(Boolean).length;
  const notesDiffer = conflict.localState.notes.trim() !== conflict.cloudState.notes.trim();
  const editionDiffers =
    conflict.localState.preferences.editionMode !== conflict.cloudState.preferences.editionMode;
  const formatTime = (ts: number) => (ts > 0 ? new Date(ts).toLocaleString() : 'No save date');

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="conflict-modal-title"
    >
      <div className="lunar-card w-full max-w-2xl rounded-2xl p-6 shadow-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-amber)]">
          Sync Conflict Detected
        </p>
        <h2 id="conflict-modal-title" className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Choose Which Progress to Keep
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
          This device and your cloud account have different checked items, notes, or settings. Pick
          how you want to keep your progress:
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-baron)]">
              This Device ({localCount} checked)
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
              Updated: {formatTime(conflict.localState.updatedAt)}
            </p>
            {editionDiffers && (
              <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                Edition: <strong>{EDITION_META[conflict.localState.preferences.editionMode].shortLabel}</strong>
              </p>
            )}
            {notesDiffer && (
              <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                Notes: {conflict.localState.notes.trim().length} characters
              </p>
            )}
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              Unique on this device ({conflict.onlyLocalIds.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-[var(--ink-secondary)]">
              {conflict.onlyLocalIds.length === 0 ? (
                <li className="italic text-[var(--ink-muted)]">No unique local items</li>
              ) : (
                conflict.onlyLocalIds.slice(0, 12).map((id) => (
                  <li key={id} className="truncate">
                    • {resolveSpoilerString(TRACKABLE_MAP[id]?.label ?? 'Checklist item', spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.onlyLocalIds.length > 12 && (
                <li className="text-[var(--ink-muted)]">
                  + {conflict.onlyLocalIds.length - 12} more…
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-lunar)]">
              Cloud Save ({cloudCount} checked)
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
              Updated: {formatTime(conflict.cloudState.updatedAt)}
            </p>
            {editionDiffers && (
              <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                Edition: <strong>{EDITION_META[conflict.cloudState.preferences.editionMode].shortLabel}</strong>
              </p>
            )}
            {notesDiffer && (
              <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                Notes: {conflict.cloudState.notes.trim().length} characters
              </p>
            )}
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              Unique in cloud ({conflict.onlyCloudIds.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-[var(--ink-secondary)]">
              {conflict.onlyCloudIds.length === 0 ? (
                <li className="italic text-[var(--ink-muted)]">No unique cloud items</li>
              ) : (
                conflict.onlyCloudIds.slice(0, 12).map((id) => (
                  <li key={id} className="truncate">
                    • {resolveSpoilerString(TRACKABLE_MAP[id]?.label ?? 'Checklist item', spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.onlyCloudIds.length > 12 && (
                <li className="text-[var(--ink-muted)]">
                  + {conflict.onlyCloudIds.length - 12} more…
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={() => onResolve('local')}
            className="btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
          >
            Keep This Device
          </button>
          <button
            type="button"
            onClick={() => onResolve('cloud')}
            className="btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
          >
            Keep Cloud Account
          </button>
          <button
            ref={mergeBtnRef}
            type="button"
            onClick={() => onResolve('merge')}
            className="btn-primary rounded-xl px-4 py-2 text-sm font-semibold"
          >
            Merge Both (Recommended)
          </button>
        </div>
      </div>
    </div>
  );
}
