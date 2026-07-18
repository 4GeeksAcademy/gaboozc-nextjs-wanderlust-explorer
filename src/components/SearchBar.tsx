"use client";

import { useEffect, useState } from "react";

/**
 * Controlled search input with a small debounce.
 *
 * `value` comes from the URL (via the useFilters hook), which is why the box
 * is pre-filled on load and stays in sync when the URL changes externally.
 * We keep a local copy for snappy typing and use a debounced effect to push
 * changes up — the effect has a proper cleanup and dependency array so it
 * never fires an update loop.
 */
export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const [local, setLocal] = useState(value);
  // Track the last URL value we synced from, so we can adjust the local input
  // during render when the URL changes elsewhere (e.g. "Clear all" or a shared
  // link). This is React's recommended alternative to a setState-in-effect.
  const [syncedValue, setSyncedValue] = useState(value);
  if (value !== syncedValue) {
    setSyncedValue(value);
    setLocal(value);
  }

  // Debounce pushing the typed value up to the URL.
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (local !== value) onChange(local);
    }, 300);
    return () => clearTimeout(timeout);
  }, [local, value, onChange]);

  return (
    <div className="relative w-full">
      <span
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        aria-hidden
      >
        🔍
      </span>
      <input
        type="search"
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        placeholder="Search experiences by title…"
        aria-label="Search experiences by title"
        className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-3 text-sm shadow-sm outline-none transition focus:border-accent"
      />
    </div>
  );
}
