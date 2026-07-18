/**
 * Core domain types for the Wanderlust experience explorer.
 * These interfaces are the single source of truth for the shape of an
 * experience and are used across the data layer, hooks, and components.
 */

/** The five curated categories an experience can belong to. */
export const CATEGORIES = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
] as const;

export type Category = (typeof CATEGORIES)[number];

/** A destination expressed as a city within a country. */
export interface Destination {
  city: string;
  country: string;
}

/** A single curated travel experience. */
export interface Experience {
  id: string;
  title: string;
  description: string;
  category: Category;
  destination: Destination;
  /** Price per person in USD. */
  price: number;
  /** Average rating out of 5. */
  rating: number;
  /** Placeholder image URL. */
  imageUrl: string;
  /** Human-readable duration, e.g. "3 hours". */
  duration: string;
  /** Short bullet highlights shown on the detail page. */
  highlights: string[];
}
