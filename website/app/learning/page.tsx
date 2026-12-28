import type { Metadata } from "next";
import { DirectoryIndex } from "@/components/DirectoryIndex";
import { DIRECTORY_INFO } from "@/lib/directory-config";

export const metadata: Metadata = { title: DIRECTORY_INFO.learning.title, description: DIRECTORY_INFO.learning.intro };

export default function LearningPage() {
  return <DirectoryIndex kind="learning" />;
}