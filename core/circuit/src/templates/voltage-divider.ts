// =============================================================================
// Voltage Divider Template — deterministic construction
// =============================================================================

import type { Circuit, AgentIntent } from "@amperon/schema";
import { CircuitBuilder } from "../builder";

interface DividerParams {
  inputVoltage: number;
  outputVoltage: number;
  r2Value?: number; // if specified, we calculate r1
}

function extractParams(intent: AgentIntent): DividerParams {
  return {
    inputVoltage: Number(intent.parameters.input_voltage ?? 12),
    outputVoltage: Number(intent.parameters.output_voltage ?? 5),
    r2Value: intent.parameters.r2 ? Number(intent.parameters.r2) : undefined,
  };
}

function selectStandardResistor(target: number): number {
  // E12 series standard values
  const e12 = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  const decades = [1, 10, 100, 1000, 10000, 100000, 1000000];
  let best = e12[0];
  let bestDiff = Infinity;
  for (const decade of decades) {
    for (const val of e12) {
      const actual = val * decade;
      const diff = Math.abs(actual - target);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = actual;
      }
    }
  }
  return best;
}

export function buildVoltageDivider(intent: AgentIntent): Circuit {
  const p = extractParams(intent);

  // Vout = Vin * R2 / (R1 + R2)
  // Choose R2, calculate R1: R1 = R2 * (Vin/Vout - 1)
  const r2Nominal = p.r2Value ?? 10000; // 10kΩ default
  const ratio = p.inputVoltage / p.outputVoltage - 1;
  const r1Nominal = r2Nominal * ratio;

  const r1 = selectStandardResistor(r1Nominal);
  const r2 = selectStandardResistor(r2Nominal);
  const actualVout = p.inputVoltage * r2 / (r1 + r2);

  const b = new CircuitBuilder(
    "Voltage Divider",
    `${p.inputVoltage}V to ~${actualVout.toFixed(2)}V divider (R1=${r1}Ω, R2=${r2}Ω)`,
    "passive"
  );

  const vcc = b.addPowerSupply(p.inputVoltage);
  const R1 = b.addResistor(r1);
  const R2 = b.addResistor(r2);
  const gnd = b.addGround();

  // VCC → R1.1
  b.connect("VIN", { component: vcc, pinName: "pos" }, { component: R1, pinName: "1" });
  // R1.2 → R2.1 (this is the output node)
  b.connect("VOUT", { component: R1, pinName: "2" }, { component: R2, pinName: "1" });
  // R2.2 → GND
  b.connect("GND", { component: R2, pinName: "2" }, { component: gnd, pinName: "gnd" }, { component: vcc, pinName: "neg" });

  return b.build();
}
