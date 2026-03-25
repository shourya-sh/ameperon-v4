// =============================================================================
// API client for the Amperon backend
// =============================================================================

const API_BASE = "/api";

export interface GenerateResponse {
  intent: {
    intent: string;
    parameters: Record<string, number | string>;
    constraints: string[];
    rawPrompt: string;
  };
  circuit: any;
  validation: { valid: boolean; errors: any[] };
  hdl: string;
  kicadSchematic: string;
  renderData: {
    id: string;
    name: string;
    description: string;
    nodes: any[];
    wires: any[];
    bounds: { width: number; height: number };
  };
}

export async function generateCircuit(prompt: string): Promise<GenerateResponse> {
  const res = await fetch(`${API_BASE}/circuit/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? "Generation failed");
  }
  return res.json();
}

export async function pushToBridge(circuit: any, kicadSchematic: string): Promise<void> {
  await fetch(`${API_BASE}/bridge/push`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ circuit, kicadSchematic }),
  });
}

export async function getTemplates(): Promise<string[]> {
  const res = await fetch(`${API_BASE}/circuit/templates`);
  const data = await res.json();
  return data.templates;
}
