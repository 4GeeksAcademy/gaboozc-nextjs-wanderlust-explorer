"use client";

import { useEffect } from "react";
import { experiences, destinations } from "@/data/experiences";
import { useFilters } from "@/hooks/useFilters";
import { useFavorites } from "@/context/FavoritesContext";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import ExperienceGrid from "@/components/ExperienceGrid";

/**
 * The Explorer. All filter state is URL-driven (via useFilters), so the
 * inputs pre-fill from the query params on load and every change updates the
 * URL — making the current view shareable.
 */
export default function ExplorerClient() {
  const { filters, setFilters, clearFilters, filtered, hasActiveFilters } =
    useFilters(experiences);
  const { isFavorite, toggleFavorite } = useFavorites();

  // Reflect the result count in the document title so a synced, filtered
  // view is obvious even from the browser tab.
  useEffect(() => {
    document.title = `Explore (${filtered.length}) — Wanderlust`;
  }, [filtered.length]);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Explore experiences</h1>
        <p className="text-muted">
          Search by title and stack independent category and destination
          filters. Your selection is saved in the URL.
        </p>
      </header>

      <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <SearchBar
          value={filters.search}
          onChange={(search) => setFilters({ search })}
        />
        <FilterBar
          filters={filters}
          destinations={destinations}
          onChange={setFilters}
          onClear={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">
          {filtered.length}{" "}
          {filtered.length === 1 ? "experience" : "experiences"} found
        </p>
      </div>

      <ExperienceGrid
        experiences={filtered}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        emptyMessage="No results found"
        emptyHint="Try a different search term or clear your filters."
      />
    </div>
  );
}
