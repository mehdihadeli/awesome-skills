export declare const PAGE_SIZE: 20;

export declare function takePage<T>(items: readonly T[], count: number): { items: T[]; remaining: number };

export declare function nextCount(count: number, step?: number): number;
