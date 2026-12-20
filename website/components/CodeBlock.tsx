import { CopyButton } from "./CopyButton";

export function CodeBlock({ source, html, label }: { source: string; html: string; label: string }) {
  return (
    <div className="code-block min-w-0 overflow-hidden rounded-lg">
      <div className="code-block-label flex min-h-11 items-center justify-between gap-3 pl-4 pr-1">
        <span className="font-mono text-xs font-medium">{label}</span>
        <CopyButton text={source} compact appearance="code" />
      </div>
      <div className="code-block-content" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}