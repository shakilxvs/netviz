import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  try {
    // Simple className merger without clsx dependency
    return inputs
      .flat()
      .filter(Boolean)
      .join(" ");
  } catch {
    return inputs.filter(Boolean).join(" ");
  }
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max + 1));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const NODE_TYPE_LABELS: Record<string, string> = {
  origin: "Origin Server",
  cdn: "CDN Edge Node",
  backbone: "Internet Backbone",
  datacenter: "Data Center",
};
