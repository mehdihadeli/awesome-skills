import { highlight, snippetLanguage } from "@/lib/highlight";
import { InstallPanel, type InstallMethod } from "./InstallPanel";

type Props = {
  methods: InstallMethod[];
  requires?: string;
  docs?: string;
  notice?: string;
};

export async function HighlightedInstallPanel({ methods, ...props }: Props) {
  const prepare = async (steps: InstallMethod["steps"]) => Promise.all(steps.map(async (step) => {
    const language = snippetLanguage(step.run);
    return { ...step, language, html: await highlight(step.run, language) };
  }));
  const highlighted = await Promise.all(methods.map(async (method) => ({
    ...method,
    steps: await prepare(method.steps),
    variants: method.variants && await Promise.all(method.variants.map(async (variant) => ({ ...variant, steps: await prepare(variant.steps) }))),
  })));
  return <InstallPanel methods={highlighted} {...props} />;
}