"use client";

/**
 * A pure, controlled heart toggle. It receives whether the item is a
 * favorite and a toggle callback as props — it holds no state of its own,
 * so the visual always reflects the favorites list managed at the top level.
 */
export default function HeartButton({
  active,
  onToggle,
  label,
}: {
  active: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label={
        active ? `Remove ${label} from favorites` : `Add ${label} to favorites`
      }
      className={`grid h-9 w-9 place-items-center rounded-full border backdrop-blur transition ${
        active
          ? "border-rose-200 bg-white text-rose-500"
          : "border-white/60 bg-white/80 text-slate-500 hover:text-rose-500"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
      </svg>
    </button>
  );
}
