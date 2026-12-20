"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { CodeBlock } from "./CodeBlock";

export type InstallMethod = {
  id: string;
  label: string;
  note?: string;
  steps: { run: string; note?: string; language?: string; html?: string }[];
  variants?: { id: "local" | "http"; label: string; steps: InstallMethod["steps"] }[];
};

type Props = {
  methods: InstallMethod[];
  requires?: string;
  docs?: string;
  notice?: string;
};

export function InstallPanel({ methods, requires, docs, notice }: Props) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const [transport, setTransport] = useState<"local" | "http">("http");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const method = methods[selected];
  const steps = method.variants?.find((variant) => variant.id === transport)?.steps ?? method.steps;

  const onKeyDown = (event: KeyboardEvent) => {
    const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    const next = (selected + direction + methods.length) % methods.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div
        role="tablist"
        aria-label="Install method"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-1 border-b border-line bg-subtle p-2"
      >
        {methods.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${item.id}`}
            aria-selected={selected === index}
            aria-controls={`${id}-panel`}
            tabIndex={selected === index ? 0 : -1}
            className="min-h-9 rounded-lg px-3 text-sm font-semibold text-muted transition-colors hover:text-ink aria-selected:bg-accent aria-selected:text-on-accent"
            onClick={() => setSelected(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${method.id}`} className="space-y-4 p-4 sm:p-5">
        {method.variants && (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Server transport">
            <span className="mr-1 text-sm font-semibold text-muted">Connection</span>
            {method.variants.map((variant) => (
              <button key={variant.id} type="button" aria-pressed={transport === variant.id} onClick={() => setTransport(variant.id)} className="min-h-9 rounded-md border border-line px-3 text-sm font-semibold text-muted hover:text-ink aria-pressed:border-accent-fg aria-pressed:bg-accent-soft aria-pressed:text-accent-soft-fg">
                {variant.label}
              </button>
            ))}
          </div>
        )}
        {notice && <p className="rounded-xl bg-accent-soft px-3 py-2 text-sm text-accent-soft-fg">{notice}</p>}
        {requires && (
          <p className="text-sm text-muted">
            <span className="font-semibold text-ink">Needs: </span>
            {requires}
          </p>
        )}
        <ol className="space-y-3">
          {steps.map((step, index) => {
            return <li key={`${method.id}-${index}`}>
              <CodeBlock source={step.run} html={step.html ?? ""} label={step.language === "json" ? "JSON" : "Bash"} />
              {step.note && <p className="mt-1.5 px-1 text-sm text-muted">{step.note}</p>}
            </li>;
          })}
        </ol>
        {method.note && <p className="text-sm text-muted">{method.note}</p>}
        {docs && (
          <p className="text-sm">
            <a className="font-semibold text-accent-fg hover:underline" href={docs}>
              Full setup docs
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
