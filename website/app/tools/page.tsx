import type { Metadata } from "next";
import { DirectoryIndex } from "@/components/DirectoryIndex";
import { DIRECTORY_INFO } from "@/lib/directory-config";

export const metadata: Metadata = { title: DIRECTORY_INFO.tools.title, description: DIRECTORY_INFO.tools.intro };

export default function ToolsPage() {
  return <DirectoryIndex kind="tools" />;
}
