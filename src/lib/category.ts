import type { Category } from "@/types/experience";

/** Tailwind badge classes per category, so cards read consistently. */
export const CATEGORY_STYLES: Record<Category, string> = {
  Adventure: "bg-orange-100 text-orange-700",
  Culture: "bg-violet-100 text-violet-700",
  Food: "bg-rose-100 text-rose-700",
  Wellness: "bg-emerald-100 text-emerald-700",
  Nature: "bg-sky-100 text-sky-700",
};
