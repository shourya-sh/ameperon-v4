// Lightweight UUID v4 generator — no external dependency needed
let counter = 0;

export function v4(): string {
  counter++;
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 10);
  return `${timestamp}-${random}-${counter.toString(36).padStart(4, "0")}`;
}
