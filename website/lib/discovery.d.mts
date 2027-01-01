export type DiscoverySort = "growth" | "score";

export type HistoryEntry = { date: string; stars: number };

export type DiscoveryRepo = {
  fullName: string;
  stars: number;
  score: number;
  growth: number | null;
};

export declare const STALE_AFTER_DAYS: 14;

export declare function historyMap(history: readonly HistoryEntry[] | undefined): Record<string, number>;

export declare function discoveryGrowth(repo: { stars: number; history?: readonly HistoryEntry[] }): number | null;

export declare function isStale(fetchedAt: string | null | undefined, now?: number): boolean;

export declare function discoveryRows<T extends DiscoveryRepo>(repos: readonly T[], sort?: DiscoverySort): T[];
