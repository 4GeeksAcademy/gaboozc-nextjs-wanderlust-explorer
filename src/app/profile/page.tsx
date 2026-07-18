"use client";

import Link from "next/link";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/context/FavoritesContext";

// Mock user — a static profile for the MVP.
const USER = {
  name: "Lea Moreau",
  handle: "@leamoreau",
  location: "Paris, France",
  joined: "2024",
  bio: "Product manager who travels for the food. Always chasing the next street-food tour.",
  avatar: "https://picsum.photos/seed/lea-moreau/200/200",
};

export default function ProfilePage() {
  const { count, favorites } = useFavorites();

  // Summarize favorites by category for a little extra signal.
  const byCategory = experiences
    .filter((e) => favorites.includes(e.id))
    .reduce<Record<string, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] ?? 0) + 1;
      return acc;
    }, {});

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-surface p-8 text-center shadow-sm sm:flex-row sm:text-left">
        {/* Plain img is fine here: a single, small, decorative avatar. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={USER.avatar}
          alt={USER.name}
          className="h-24 w-24 rounded-full object-cover ring-2 ring-accent/30"
        />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{USER.name}</h1>
          <p className="text-muted">
            {USER.handle} · {USER.location}
          </p>
          <p className="mt-2 max-w-md text-sm text-muted">{USER.bio}</p>
          <p className="mt-2 text-xs text-muted">Member since {USER.joined}</p>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-sm text-muted">Saved favorites</p>
          <p className="mt-1 text-3xl font-bold">{count}</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-sm text-muted">Categories saved</p>
          <p className="mt-1 text-3xl font-bold">
            {Object.keys(byCategory).length}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-sm text-muted">Experiences available</p>
          <p className="mt-1 text-3xl font-bold">{experiences.length}</p>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Favorites summary</h2>
          <Link
            href="/favorites"
            className="text-sm font-medium text-accent-strong hover:underline"
          >
            View all →
          </Link>
        </div>

        {count === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No favorites saved yet. Head to the{" "}
            <Link href="/experiences" className="text-accent-strong underline">
              explorer
            </Link>{" "}
            to start saving.
          </p>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-2">
            {Object.entries(byCategory).map(([category, n]) => (
              <li
                key={category}
                className="rounded-full border border-border px-3 py-1 text-sm"
              >
                {category}: <span className="font-semibold">{n}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
