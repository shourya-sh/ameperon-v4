// =============================================================================
// Schema validation — ensures circuits conform to structural rules
// =============================================================================

import { z } from "zod";
import type { Circuit, ValidationResult, ValidationError } from "./types";

// ---------------------------------------------------------------------------
// Zod schemas for runtime validation
// ---------------------------------------------------------------------------

const PinSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  direction: z.enum(["input", "output", "bidirectional", "passive", "power"]),
  netId: z.string().nullable(),
});

const ComponentValueSchema = z.object({
  nominal: z.number(),
  unit: z.string().min(1),
  tolerance: z.number().optional(),
  rating: z.string().optional(),
});

const ComponentSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
  designator: z.string().min(1),
  value: ComponentValueSchema.optional(),
  partNumber: z.string().optional(),
  footprint: z.string().optional(),
  symbol: z.string().optional(),
  pins: z.array(PinSchema).min(1),
  metadata: z.record(z.string()),
  position: z.object({ x: z.number(), y: z.number() }).optional(),
  rotation: z.number().optional(),
});

const NetSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  pins: z.array(
    z.object({
      componentId: z.string().min(1),
      pinId: z.string().min(1),
    })
  ),
});

const CircuitMetadataSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  category: z.enum([
    "power_supply",
    "amplifier",
    "filter",
    "digital",
    "mixed_signal",
    "passive",
    "custom",
  ]),
  tags: z.array(z.string()),
  createdAt: z.string(),
  version: z.string(),
});

export const CircuitSchema = z.object({
  id: z.string().min(1),
  metadata: CircuitMetadataSchema,
  components: z.array(ComponentSchema).min(1),
  nets: z.array(NetSchema),
});

// ---------------------------------------------------------------------------
// Structural validation (Zod)
// ---------------------------------------------------------------------------

export function validateStructure(circuit: unknown): ValidationResult {
  const result = CircuitSchema.safeParse(circuit);
  if (result.success) {
    return { valid: true, errors: [] };
  }
  const errors: ValidationError[] = result.error.issues.map((issue) => ({
    code: "SCHEMA_INVALID",
    message: `${issue.path.join(".")}: ${issue.message}`,
    severity: "error" as const,
  }));
  return { valid: false, errors };
}

// ---------------------------------------------------------------------------
// Electrical rule checks (deterministic)
// ---------------------------------------------------------------------------

export function validateElectrical(circuit: Circuit): ValidationResult {
  const errors: ValidationError[] = [];

  // 1. Every pin referenced in a net must exist
  const pinIndex = new Set<string>();
  for (const comp of circuit.components) {
    for (const pin of comp.pins) {
      pinIndex.add(`${comp.id}:${pin.id}`);
    }
  }
  for (const net of circuit.nets) {
    for (const ref of net.pins) {
      const key = `${ref.componentId}:${ref.pinId}`;
      if (!pinIndex.has(key)) {
        errors.push({
          code: "DANGLING_PIN_REF",
          message: `Net "${net.name}" references non-existent pin ${key}`,
          netId: net.id,
          severity: "error",
        });
      }
    }
  }

  // 2. No floating power pins (every power pin should be connected)
  for (const comp of circuit.components) {
    for (const pin of comp.pins) {
      if (pin.direction === "power" && !pin.netId) {
        errors.push({
          code: "FLOATING_POWER_PIN",
          message: `Power pin "${pin.name}" on ${comp.designator} is unconnected`,
          componentId: comp.id,
          severity: "warning",
        });
      }
    }
  }

  // 3. No net with fewer than 2 pin connections (useless net)
  for (const net of circuit.nets) {
    if (net.pins.length < 2) {
      errors.push({
        code: "SINGLE_PIN_NET",
        message: `Net "${net.name}" has fewer than 2 connections`,
        netId: net.id,
        severity: "warning",
      });
    }
  }

  // 4. Unique component IDs
  const compIds = new Set<string>();
  for (const comp of circuit.components) {
    if (compIds.has(comp.id)) {
      errors.push({
        code: "DUPLICATE_COMPONENT_ID",
        message: `Duplicate component ID "${comp.id}"`,
        componentId: comp.id,
        severity: "error",
      });
    }
    compIds.add(comp.id);
  }

  // 5. Unique designators
  const designators = new Set<string>();
  for (const comp of circuit.components) {
    if (designators.has(comp.designator)) {
      errors.push({
        code: "DUPLICATE_DESIGNATOR",
        message: `Duplicate designator "${comp.designator}"`,
        componentId: comp.id,
        severity: "error",
      });
    }
    designators.add(comp.designator);
  }

  return {
    valid: errors.filter((e) => e.severity === "error").length === 0,
    errors,
  };
}

// ---------------------------------------------------------------------------
// Combined validation
// ---------------------------------------------------------------------------

export function validateCircuit(circuit: Circuit): ValidationResult {
  const structural = validateStructure(circuit);
  if (!structural.valid) return structural;

  const electrical = validateElectrical(circuit);
  return electrical;
}
