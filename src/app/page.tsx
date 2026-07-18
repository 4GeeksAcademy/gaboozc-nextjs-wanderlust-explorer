import Link from "next/link";
import { CATEGORIES } from "@/types/experience";
import { experiences } from "@/data/experiences";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 py-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-700 px-6 py-16 text-white sm:px-12 sm:py-24">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-black/10 blur-2xl"
          aria-hidden
        />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur">
            🌍 {experiences.length} curated experiences worldwide
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Discover experiences worth traveling for.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90">
            From street-food tours in Bangkok to sailing trips in the Adriatic —
            browse, search, and save the moments that make a trip unforgettable.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/experiences"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-emerald-700 shadow-sm transition hover:bg-white/90"
            >
              Explore experiences →
            </Link>
            <Link
              href="/favorites"
              className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              View favorites
            </Link>
          </div>
        </div>
      </section>

      {/* Category quick links */}
      <section>
        <h2 className="text-xl font-semibold">Browse by category</h2>
        <p className="mt-1 text-muted">
          Jump straight into a pre-filtered view.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/experiences?category=${category}`}
              className="rounded-2xl border border-border bg-surface p-5 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section>
        <h2 className="text-xl font-semibold">How it works</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: "🔍",
              title: "Search & filter",
              body: "Filter by title, category, and destination — your view is shareable via the URL.",
            },
            {
              icon: "❤️",
              title: "Save favorites",
              body: "Tap the heart on any experience to add it to your favorites list.",
            },
            {
              icon: "🧭",
              title: "Plan your trip",
              body: "Open an experience for the full details, pricing, and highlights.",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
            >
              <div className="text-2xl" aria-hidden>
                {step.icon}
              </div>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
