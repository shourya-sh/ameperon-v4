// =============================================================================
// LED Circuit Template — deterministic construction
// =============================================================================

import type { Circuit, AgentIntent } from "@amperon/schema";
import { CircuitBuilder } from "../builder";

interface LedParams {
  supplyVoltage: number;      // V
  ledForwardVoltage?: number; // V  (default 2.0)
  ledCurrent?: number;        // A  (default 0.020)
  ledColor?: string;
}

function extractParams(intent: AgentIntent): LedParams {
  return {
    supplyVoltage: Number(intent.parameters.supply_voltage ?? intent.parameters.input_voltage ?? 5),
    ledForwardVoltage: Number(intent.parameters.led_forward_voltage ?? 2.0),
    ledCurrent: Number(intent.parameters.led_current ?? 0.020),
    ledColor: String(intent.parameters.led_color ?? "red"),
  };
}

export function buildLedCircuit(intent: AgentIntent): Circuit {
  const p = extractParams(intent);
  const resistorValue = (p.supplyVoltage - (p.ledForwardVoltage ?? 2.0)) / (p.ledCurrent ?? 0.020);

  const b = new CircuitBuilder(
    "LED Circuit",
    `LED driven from ${p.supplyVoltage}V supply with current-limiting resistor`,
    "passive"
  );

  const vcc = b.addPowerSupply(p.supplyVoltage);
  const r = b.addResistor(Math.round(resistorValue), "0.25W");
  const led = b.addLed(p.ledColor);
  const gnd = b.addGround();

  // VCC+ → R1.1
  b.connect("VCC", { component: vcc, pinName: "pos" }, { component: r, pinName: "1" });
  // R1.2 → LED anode
  b.connect("R_TO_LED", { component: r, pinName: "2" }, { component: led, pinName: "anode" });
  // LED cathode → GND
  b.connect("GND", { component: led, pinName: "cathode" }, { component: gnd, pinName: "gnd" }, { component: vcc, pinName: "neg" });

  return b.build();
}
