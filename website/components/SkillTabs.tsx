"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type SkillTab = { id: string; label: string; count?: number; content: ReactNode };

type Props = { tabs: SkillTab[]; label: string; panelClass?: string; variant?: "pill" | "underline" };

const listClass = {
  pill: "flex gap-1 overflow-x-auto rounded-xl bg-subtle p-1",
  underline: "no-scrollbar flex gap-1 overflow-x-auto border-b border-line",
};

const tabClass = {
  pill: "min-h-9 shrink-0 whitespace-nowrap rounded-lg px-4 text-sm font-semibold text-muted transition-colors hover:text-ink aria-selected:bg-accent aria-selected:text-on-accent",
  underline:
    "relative inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap px-3.5 font-semibold text-muted transition-colors hover:text-ink aria-selected:text-ink aria-selected:after:absolute aria-selected:after:inset-x-2.5 aria-selected:after:-bottom-px aria-selected:after:h-[3px] aria-selected:after:rounded-t-[3px] aria-selected:after:bg-accent aria-selected:after:content-['']",
};

export function SkillTabs({ tabs, label, panelClass = "pt-10", variant = "pill" }: Props) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = tabs.length - 1;
    const target = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const next = (target + tabs.length) % tabs.length;
    setSelected(next);
    buttons.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className={listClass[variant]}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${tab.id}`}
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${tab.id}`}
            tabIndex={selected === index ? 0 : -1}
            className={tabClass[variant]}
            onClick={() => setSelected(index)}
          >
            {tab.label}
            {tab.count !== undefined &&
              (variant === "underline" ? (
                <span className="rounded-full bg-subtle px-1.5 text-xs tabular-nums text-muted">{tab.count}</span>
              ) : (
                <span className="ml-1.5 tabular-nums opacity-80">{tab.count}</span>
              ))}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${id}-panel-${tab.id}`}
          aria-labelledby={`${id}-tab-${tab.id}`}
          hidden={selected !== index}
          className={panelClass}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
