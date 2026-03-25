// =============================================================================
// API client
// =============================================================================

const API_BASE = "/api";

export interface CircuitApiResponse {
  type: string;
  mode?: string;
  components: { type: string; label?: string; properties?: Record<string, string | number> }[];
  connections: { from: number; to: number }[];
  message: string;
  rawPrompt: string;
  hdl?: string;
  kicadSchematic?: string;
}

export async function generateCircuit(
  prompt: string,
  history?: { role: string; text: string }[]
): Promise<CircuitApiResponse> {
  const res = await fetch(`${API_BASE}/circuit/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, history }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? "Generation failed");
  }
  return res.json();
}

export async function fetchComponents() {
  const res = await fetch(`${API_BASE}/circuit/components`);
  const data = await res.json();
  return data.components as { type: string; name: string; category: string; connections: number }[];
}
