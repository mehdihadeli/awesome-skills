import type { Metadata } from "next";
import { DirectoryIndex } from "@/components/DirectoryIndex";
import { DIRECTORY_INFO } from "@/lib/directory-config";

export const metadata: Metadata = { title: DIRECTORY_INFO.mcp.title, description: DIRECTORY_INFO.mcp.intro };

export default function McpPage() {
  return <DirectoryIndex kind="mcp" />;
}
