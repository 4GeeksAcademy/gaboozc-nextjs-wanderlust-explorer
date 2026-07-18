"use client";

import Link from "next/link";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/context/FavoritesContext";
import ExperienceGrid from "@/components/ExperienceGrid";

export default function FavoritesPage() {
  const { favorites, isFavorite, toggleFavorite, count } = useFavorites();

  // Derive the favorited experiences from the top-level id list.
  const favoriteExperiences = experiences.filter((experience) =>
    favorites.includes(experience.id)
  );

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Your favorites</h1>
        <p className="text-muted">
          {count === 0
            ? "You haven't saved any experiences yet."
            : `${count} saved ${count === 1 ? "experience" : "experiences"}.`}
        </p>
      </header>

      {count === 0 ? (
        <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
          <p className="text-4xl" aria-hidden>
            💜
          </p>
          <p className="mt-3 text-lg font-semibold">No favorites yet</p>
          <p className="mt-1 text-sm text-muted">
            Tap the heart on any experience to save it here.
          </p>
          <Link
            href="/experiences"
            className="mt-5 rounded-xl bg-accent px-5 py-2.5 font-semibold text-white transition hover:bg-accent-strong"
          >
            Explore experiences
          </Link>
        </div>
      ) : (
        <ExperienceGrid
          experiences={favoriteExperiences}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  );
}
