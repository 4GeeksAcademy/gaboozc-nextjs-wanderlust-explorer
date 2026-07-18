"use client";

import type { Experience } from "@/types/experience";
import ExperienceCard from "./ExperienceCard";

/**
 * Renders a responsive grid of cards, or a friendly empty state when there
 * are no matches. Favorite state is threaded through from the caller as
 * props and passed on to each card.
 */
export default function ExperienceGrid({
  experiences,
  isFavorite,
  onToggleFavorite,
  emptyMessage = "No results found",
  emptyHint,
}: {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  emptyMessage?: string;
  emptyHint?: string;
}) {
  if (experiences.length === 0) {
    return (
      <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
        <p className="text-4xl" aria-hidden>
          🧳
        </p>
        <p className="mt-3 text-lg font-semibold">{emptyMessage}</p>
        {emptyHint && <p className="mt-1 text-sm text-muted">{emptyHint}</p>}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {experiences.map((experience) => (
        <ExperienceCard
          key={experience.id}
          experience={experience}
          isFavorite={isFavorite(experience.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
