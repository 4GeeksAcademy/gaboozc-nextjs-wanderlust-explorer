import type { Category, Experience } from "@/types/experience";

/** The active filter state, mirrored to the URL as query params. */
export interface Filters {
  search: string;
  category: Category | "";
  destination: string;
}

export const EMPTY_FILTERS: Filters = {
  search: "",
  category: "",
  destination: "",
};

/**
 * Escape any characters that would otherwise be interpreted by the RegExp
 * engine, so a user typing "(" doesn't crash the search.
 */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Title search using a case-insensitive regex, as requested in the spec
 * (something like /term/i). Returns true when the term is empty.
 */
export function matchesSearch(experience: Experience, term: string): boolean {
  const trimmed = term.trim();
  if (!trimmed) return true;
  const regex = new RegExp(escapeRegExp(trimmed), "i");
  return regex.test(experience.title);
}

/** Category match — independent of search and destination. */
export function matchesCategory(
  experience: Experience,
  category: Category | ""
): boolean {
  if (!category) return true;
  return experience.category === category;
}

/**
 * Destination match — checks both the city and the country so a shared link
 * like ?destination=Croatia (country) or ?destination=Split (city) both work.
 */
export function matchesDestination(
  experience: Experience,
  destination: string
): boolean {
  const trimmed = destination.trim().toLowerCase();
  if (!trimmed) return true;
  const { city, country } = experience.destination;
  return (
    city.toLowerCase().includes(trimmed) ||
    country.toLowerCase().includes(trimmed)
  );
}

/** Apply all three filters. They stack: an experience must pass every one. */
export function applyFilters(
  experiences: Experience[],
  filters: Filters
): Experience[] {
  return experiences.filter(
    (experience) =>
      matchesSearch(experience, filters.search) &&
      matchesCategory(experience, filters.category) &&
      matchesDestination(experience, filters.destination)
  );
}
