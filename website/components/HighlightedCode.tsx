import { highlight } from "@/lib/highlight";
import { CodeBlock } from "./CodeBlock";

export async function HighlightedCode({ source, language = "text", label }: { source: string; language?: string; label?: string }) {
  const html = await highlight(source, language);
  return <CodeBlock source={source} html={html} label={label ?? language} />;
}