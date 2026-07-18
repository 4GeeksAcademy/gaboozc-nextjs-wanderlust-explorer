"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import type { Experience } from "@/types/experience";
import { CATEGORY_STYLES } from "@/lib/category";
import { useFavorites } from "@/context/FavoritesContext";
import HeartButton from "@/components/HeartButton";

/**
 * Client view for a single experience. Reads the top-level favorites state to
 * render the correct heart state and keeps the browser tab title in sync with
 * the experience via useEffect.
 */
export default function ExperienceDetail({
  experience,
}: {
  experience: Experience;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  useEffect(() => {
    document.title = `${experience.title} — Wanderlust`;
  }, [experience.title]);

  return (
    <article className="flex flex-col gap-8">
      <Link
        href="/experiences"
        className="text-sm font-medium text-accent-strong hover:underline"
      >
        ← Back to explore
      </Link>

      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-slate-100">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
          priority
        />
        <div className="absolute right-4 top-4">
          <HeartButton
            active={favorite}
            onToggle={() => toggleFavorite(experience.id)}
            label={experience.title}
          />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${CATEGORY_STYLES[experience.category]}`}
            >
              {experience.category}
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-amber-500">
              <span aria-hidden>★</span>
              <span className="text-foreground">
                {experience.rating.toFixed(1)}
              </span>
            </span>
            <span className="text-sm text-muted">{experience.duration}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {experience.title}
          </h1>
          <p className="text-lg text-muted">
            {experience.destination.city}, {experience.destination.country}
          </p>
          <p className="leading-relaxed">{experience.description}</p>

          <div>
            <h2 className="text-lg font-semibold">Highlights</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {experience.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span className="mt-0.5 text-accent" aria-hidden>
                    ✓
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Booking summary */}
        <aside className="h-fit rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <p className="text-sm text-muted">Price per person</p>
          <p className="mt-1 text-3xl font-bold">${experience.price}</p>
          <button
            type="button"
            onClick={() => toggleFavorite(experience.id)}
            className={`mt-5 w-full rounded-xl px-4 py-3 font-semibold transition ${
              favorite
                ? "bg-rose-50 text-rose-600 ring-1 ring-rose-200"
                : "bg-accent text-white hover:bg-accent-strong"
            }`}
          >
            {favorite ? "♥ Saved to favorites" : "♡ Save to favorites"}
          </button>
          <p className="mt-3 text-center text-xs text-muted">
            Free cancellation up to 24 hours before.
          </p>
        </aside>
      </div>
    </article>
  );
}
