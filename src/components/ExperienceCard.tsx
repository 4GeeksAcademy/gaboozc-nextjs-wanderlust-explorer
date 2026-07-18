"use client";

import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/types/experience";
import { CATEGORY_STYLES } from "@/lib/category";
import HeartButton from "./HeartButton";

/**
 * Presentational card. Favorite state is passed in as props (isFavorite +
 * onToggleFavorite) — the card owns no favorites state itself.
 */
export default function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}) {
  const { id, title, category, destination, price, rating, imageUrl } =
    experience;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${CATEGORY_STYLES[category]}`}
          >
            {category}
          </span>
        </div>
        <div className="absolute right-3 top-3 z-20">
          <HeartButton
            active={isFavorite}
            onToggle={() => onToggleFavorite(id)}
            label={title}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug">
            <Link
              href={`/experiences/${id}`}
              className="after:absolute after:inset-0"
            >
              {title}
            </Link>
          </h3>
          <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-amber-500">
            <span aria-hidden>★</span>
            <span className="text-foreground">{rating.toFixed(1)}</span>
          </span>
        </div>

        <p className="text-sm text-muted">
          {destination.city}, {destination.country}
        </p>

        <div className="mt-auto pt-2">
          <span className="text-sm text-muted">from </span>
          <span className="font-semibold">${price}</span>
        </div>
      </div>
    </article>
  );
}
