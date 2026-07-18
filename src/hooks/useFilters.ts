"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { applyFilters, type Filters } from "@/lib/filters";
import { CATEGORIES, type Category, type Experience } from "@/types/experience";

/**
 * Custom hook that encapsulates all filtering logic for the Explorer.
 *
 * The filter state is derived directly from the URL query params
 * (search / category / destination) via useSearchParams — that's what makes
 * shared links pre-fill the inputs on load. Updating a filter rewrites the
 * URL (using usePathname to stay on the current route), so the URL is the
 * single source of truth and the filtered results always follow it.
 */
export function useFilters(experiences: Experience[]) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // Read the active filters straight from the URL.
  const filters = useMemo<Filters>(() => {
    const rawCategory = searchParams.get("category") ?? "";
    const category = (CATEGORIES as readonly string[]).includes(rawCategory)
      ? (rawCategory as Category)
      : "";
    return {
      search: searchParams.get("search") ?? "",
      category,
      destination: searchParams.get("destination") ?? "",
    };
  }, [searchParams]);

  // Mirrors `filters`, but updated eagerly (see setFilters below) instead of
  // waiting for the URL navigation to resolve and flow back through
  // useSearchParams. Keeping this ref in sync with the URL whenever it
  // changes for any other reason (back/forward, a shared link) prevents it
  // from drifting once the "eager" writes settle.
  const pendingFilters = useRef(filters);
  useEffect(() => {
    pendingFilters.current = filters;
  }, [filters]);

  // Merge a partial change and write the whole filter set back to the URL.
  //
  // Merges against `pendingFilters.current` rather than the `filters` above:
  // router.replace() doesn't update the URL (or re-render this hook)
  // synchronously, so two filter changes fired in quick succession — e.g. a
  // category click right after a debounced search update — would otherwise
  // both read the same stale snapshot and the second call would clobber the
  // first one's write. Updating the ref immediately, before the navigation
  // even starts, means every call always merges on top of the latest intent.
  const setFilters = useCallback(
    (next: Partial<Filters>) => {
      const merged: Filters = { ...pendingFilters.current, ...next };
      pendingFilters.current = merged;

      const params = new URLSearchParams();
      if (merged.search.trim()) params.set("search", merged.search.trim());
      if (merged.category) params.set("category", merged.category);
      if (merged.destination.trim())
        params.set("destination", merged.destination.trim());

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const clearFilters = useCallback(() => {
    pendingFilters.current = { search: "", category: "", destination: "" };
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const filtered = useMemo(
    () => applyFilters(experiences, filters),
    [experiences, filters]
  );

  const hasActiveFilters = Boolean(
    filters.search || filters.category || filters.destination
  );

  return { filters, setFilters, clearFilters, filtered, hasActiveFilters };
}
