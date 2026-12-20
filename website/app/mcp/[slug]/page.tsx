import type { Metadata } from "next";
import { DirectoryDetail } from "@/components/DirectoryDetail";
import { getDirectoryItem, getDirectoryItems } from "@/lib/directories";

type Params = { slug: string };

export const dynamicParams = false;

export const generateStaticParams = () => getDirectoryItems("mcp").map((item) => ({ slug: item.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const item = getDirectoryItem("mcp", (await params).slug);
  return item ? { title: `${item.name} MCP server`, description: item.summary } : {};
}

export default async function McpDetailPage({ params }: { params: Promise<Params> }) {
  return <DirectoryDetail kind="mcp" slug={(await params).slug} />;
}
