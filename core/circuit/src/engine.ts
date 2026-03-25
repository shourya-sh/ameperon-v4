// =============================================================================
// Circuit Engine — the deterministic brain of Amperon.
// Maps structured intent → valid circuit. NO LLM calls.
// =============================================================================

import type { Circuit, AgentIntent, ValidationResult } from "@amperon/schema";
import { validateCircuit } from "@amperon/schema";
import { buildLedCircuit } from "./templates/led-circuit";
import { buildVoltageDivider } from "./templates/voltage-divider";
import { buildBuckConverter } from "./templates/buck-converter";

// ---------------------------------------------------------------------------
// Template registry
// ---------------------------------------------------------------------------

type TemplateBuilder = (intent: AgentIntent) => Circuit;

const templateRegistry: Record<string, TemplateBuilder> = {
  led_circuit: buildLedCircuit,
  led: buildLedCircuit,
  voltage_divider: buildVoltageDivider,
  divider: buildVoltageDivider,
  buck_converter: buildBuckConverter,
  buck: buildBuckConverter,
};

// ---------------------------------------------------------------------------
// Engine interface
// ---------------------------------------------------------------------------

export interface EngineResult {
  circuit: Circuit;
  validation: ValidationResult;
}

export function getAvailableTemplates(): string[] {
  return [...new Set(Object.keys(templateRegistry))];
}

export function buildCircuit(intent: AgentIntent): EngineResult {
  const builder = templateRegistry[intent.intent];
  if (!builder) {
    throw new Error(
      `Unknown circuit intent "${intent.intent}". Available: ${getAvailableTemplates().join(", ")}`
    );
  }

  const circuit = builder(intent);
  const validation = validateCircuit(circuit);

  return { circuit, validation };
}
