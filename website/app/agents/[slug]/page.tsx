import type { Metadata } from "next";
import { DirectoryDetail } from "@/components/DirectoryDetail";
import { getDirectoryItem, getDirectoryItems } from "@/lib/directories";

type Params = { slug: string };

export const dynamicParams = false;

export const generateStaticParams = () => getDirectoryItems("agents").map((item) => ({ slug: item.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const item = getDirectoryItem("agents", (await params).slug);
  return item ? { title: item.name, description: item.summary } : {};
}

export default async function AgentDetailPage({ params }: { params: Promise<Params> }) {
  return <DirectoryDetail kind="agents" slug={(await params).slug} />;
}
