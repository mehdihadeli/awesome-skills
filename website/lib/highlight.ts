import { bundledLanguages, codeToHtml, type BundledLanguage } from "shiki";

export function snippetLanguage(source: string): "json" | "bash" {
  try {
    const parsed: unknown = JSON.parse(source);
    if (parsed !== null && typeof parsed === "object") return "json";
  } catch {
    return "bash";
  }
  return "bash";
}

function resolveLanguage(language: string): BundledLanguage | "text" {
  return Object.hasOwn(bundledLanguages, language) ? language as BundledLanguage : "text";
}

export function highlight(source: string, language: string) {
  return codeToHtml(source, { lang: resolveLanguage(language), theme: "dracula" });
}

export function highlightInline(source: string, language: string) {
  return codeToHtml(source, { lang: resolveLanguage(language), theme: "dracula", structure: "inline" });
}