export const MARK: { ring: string; ringStroke: number; dot: { cx: number; cy: number; r: number }; size: number };
export const COLORS: { ink: string; paper: string; teal: string };
export const WORDMARK: { width: number; height: number; stroke: number; paths: string };
export const WORDMARK_D: { x: number; d: string }[];
export function buildWordmark(text?: string): { width: number; height: number; stroke: number; paths: string };
