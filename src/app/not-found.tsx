import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid place-items-center gap-4 py-24 text-center">
      <p className="text-5xl" aria-hidden>
        🧭
      </p>
      <h1 className="text-2xl font-bold">This page wandered off</h1>
      <p className="text-muted">
        We couldn&apos;t find what you were looking for.
      </p>
      <Link
        href="/experiences"
        className="mt-2 rounded-xl bg-accent px-5 py-2.5 font-semibold text-white transition hover:bg-accent-strong"
      >
        Back to explore
      </Link>
    </div>
  );
}
