"use client";

import { CATEGORIES, type Category } from "@/types/experience";
import type { Filters } from "@/lib/filters";

/**
 * Category (button group) + destination (dropdown) filters. Both are fully
 * controlled by the `filters` prop (sourced from the URL) and report changes
 * via `onChange`. They work independently and stack with the search term.
 */
export default function FilterBar({
  filters,
  destinations,
  onChange,
  onClear,
  hasActiveFilters,
}: {
  filters: Filters;
  destinations: string[];
  onChange: (next: Partial<Filters>) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
}) {
  const setCategory = (category: Category | "") => onChange({ category });

  return (
    <div className="flex flex-col gap-4">
      {/* Category filter — button group */}
      <div className="flex flex-wrap items-center gap-2">
        <CategoryChip
          label="All"
          active={filters.category === ""}
          onClick={() => setCategory("")}
        />
        {CATEGORIES.map((category) => (
          <CategoryChip
            key={category}
            label={category}
            active={filters.category === category}
            onClick={() => setCategory(category)}
          />
        ))}
      </div>

      {/* Destination filter — dropdown */}
      <div className="flex flex-wrap items-center gap-3">
        <label
          htmlFor="destination"
          className="text-sm font-medium text-muted"
        >
          Destination
        </label>
        <select
          id="destination"
          value={filters.destination}
          onChange={(e) => onChange({ destination: e.target.value })}
          className="rounded-xl border border-border bg-surface px-3 py-2 text-sm shadow-sm outline-none transition focus:border-accent"
        >
          <option value="">All destinations</option>
          {destinations.map((destination) => (
            <option key={destination} value={destination}>
              {destination}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="ml-auto rounded-xl px-3 py-2 text-sm font-medium text-accent-strong hover:bg-accent/10"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}

function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
        active
          ? "border-accent bg-accent text-white"
          : "border-border bg-surface text-muted hover:border-accent hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}
