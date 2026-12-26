const whitespace = /\s+/g;

export function normalizeLine(line: string): string {
  return line.trim().replace(whitespace, " ");
}
