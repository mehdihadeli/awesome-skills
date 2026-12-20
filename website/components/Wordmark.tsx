import Link from "next/link";

export function Wordmark() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-extrabold text-ink">
      <span className="grid size-9 place-items-center rounded-lg bg-ink text-canvas">
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 22 16 6l11 16M9 17h14M10 26l6-9 6 9" />
          <circle cx="16" cy="6" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span>awesome<span className="text-accent-fg">.</span>skills</span>
    </Link>
  );
}
