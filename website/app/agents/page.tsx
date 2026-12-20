import type { Metadata } from "next";
import { DirectoryIndex } from "@/components/DirectoryIndex";
import { DIRECTORY_INFO } from "@/lib/directory-config";

export const metadata: Metadata = { title: DIRECTORY_INFO.agents.title, description: DIRECTORY_INFO.agents.intro };

export default function AgentsPage() {
  return <DirectoryIndex kind="agents" />;
}
