import { normalizeLine } from "./lib/impl";

export function uniqueLines(text: string): string[] {
  const lines = text.split("\n").map(normalizeLine).filter(Boolean);
  return [...new Set(lines)];
}
