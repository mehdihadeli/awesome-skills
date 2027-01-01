"use client";

import { useEffect, useRef, useState } from "react";
import { full, plural } from "@/lib/format";
import { hueStyle } from "@/lib/ui";
import { CategoryIcon } from "./CategoryIcon";

export type CategoryOption = { id: string; name: string; hue: number; count: number; top: string };

type Props = { options: CategoryOption[]; total: number; value: string; onChange: (id: string) => void };

const focusRing = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-fg";

export function CategoryMenu({ options, total, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const active = options.find((item) => item.id === value);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
  };

  const rowClass = `flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-start transition hover:bg-subtle aria-pressed:bg-accent-soft ${focusRing}`;

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((current) => !current)}
        className={`flex min-h-10 max-w-full items-center gap-2 rounded-xl border border-line-strong bg-surface px-3 text-sm transition hover:border-accent-fg/60 ${focusRing}`}
      >
        <span className="text-muted">Category</span>
        <span className="truncate font-semibold text-ink sm:max-w-56">{active ? active.name : "All categories"}</span>
        <span className="nums text-xs text-muted">{active ? active.count : total}</span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-4 shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="absolute start-0 top-full z-30 mt-2 w-[min(26rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
          <p className="px-4 pt-3 pb-2 text-sm font-semibold text-muted">Categories</p>
          <ul className="max-h-80 overflow-y-auto px-2 pb-2">
            <li>
              <button type="button" aria-pressed={value === "all"} className={rowClass} onClick={() => choose("all")}>
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-subtle text-muted">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} className="size-4">
                    <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
                    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
                    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
                    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">All categories</span>
                  <span className="block truncate text-xs text-muted">Every repository in this list</span>
                </span>
                <span className="nums text-sm font-semibold text-muted">{full(total)}</span>
              </button>
            </li>
            {options.map((item) => (
              <li key={item.id}>
                <button type="button" aria-pressed={value === item.id} className={rowClass} onClick={() => choose(item.id)}>
                  <span style={hueStyle(item.hue)} className="cat-tile grid size-9 shrink-0 place-items-center rounded-lg">
                    <CategoryIcon id={item.id} className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink">{item.name}</span>
                    <span className="block truncate text-xs text-muted">Top: {item.top}</span>
                  </span>
                  <span className="nums text-sm font-semibold text-muted">{full(item.count)}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="border-t border-line bg-subtle px-4 py-2.5 text-xs text-muted">
            {plural(options.length, "category", "categories")}
          </p>
        </div>
      )}
    </div>
  );
}
