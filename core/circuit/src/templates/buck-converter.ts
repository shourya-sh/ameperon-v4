// =============================================================================
// Buck Converter Template — deterministic construction
// =============================================================================

import type { Circuit, AgentIntent } from "@amperon/schema";
import { CircuitBuilder } from "../builder";

interface BuckParams {
  inputVoltage: number;
  outputVoltage: number;
  outputCurrent?: number;      // A (default 1.0)
  switchingFrequency?: number; // Hz (default 500kHz)
  overcurrentProtection: boolean;
}

function extractParams(intent: AgentIntent): BuckParams {
  return {
    inputVoltage: Number(intent.parameters.input_voltage ?? 12),
    outputVoltage: Number(intent.parameters.output_voltage ?? 5),
    outputCurrent: Number(intent.parameters.output_current ?? 1.0),
    switchingFrequency: Number(intent.parameters.switching_frequency ?? 500000),
    overcurrentProtection: intent.constraints.includes("overcurrent_protection"),
  };
}

export function buildBuckConverter(intent: AgentIntent): Circuit {
  const p = extractParams(intent);

  // Component calculations
  const dutyCycle = p.outputVoltage / p.inputVoltage;
  const freq = p.switchingFrequency ?? 500000;
  const iOut = p.outputCurrent ?? 1.0;

  // Inductor: L = (Vin - Vout) * D / (f * ΔI), ΔI = 30% of Iout
  const deltaI = iOut * 0.3;
  const inductance = ((p.inputVoltage - p.outputVoltage) * dutyCycle) / (freq * deltaI);

  // Output cap: C = ΔI / (8 * f * ΔVout), ΔVout = 1% of Vout
  const deltaVout = p.outputVoltage * 0.01;
  const capacitance = deltaI / (8 * freq * deltaVout);

  // Input cap — typically 10µF ceramic
  const inputCap = 10e-6;

  const b = new CircuitBuilder(
    "Buck Converter",
    `${p.inputVoltage}V to ${p.outputVoltage}V buck converter @ ${iOut}A`,
    "power_supply"
  );

  const vcc = b.addPowerSupply(p.inputVoltage);
  const cinput = b.addCapacitor(inputCap, `${p.inputVoltage * 1.5}V`);
  const mosfet = b.addNMosfet();
  const diode = b.addDiode();
  const inductor = b.addInductor(inductance);
  const cout = b.addCapacitor(capacitance, `${p.outputVoltage * 1.5}V`);
  const gnd = b.addGround();

  // Overcurrent protection: sense resistor
  let rsense: ReturnType<typeof b.addResistor> | null = null;
  if (p.overcurrentProtection) {
    // Rsense = 50mV / Iout (typical sense voltage)
    const rsenseValue = 0.05 / iOut;
    rsense = b.addResistor(rsenseValue, `${(iOut * iOut * rsenseValue * 2).toFixed(2)}W`);
  }

  // --- Nets ---

  // VIN rail
  b.connect("VIN",
    { component: vcc, pinName: "pos" },
    { component: cinput, pinName: "pos" },
    { component: mosfet, pinName: "drain" }
  );

  // Switch node
  b.connect("SW",
    { component: mosfet, pinName: "source" },
    { component: diode, pinName: "cathode" },
    { component: inductor, pinName: "in" }
  );

  // Output rail
  if (rsense) {
    // Inductor → Rsense → Cout
    b.connect("L_OUT",
      { component: inductor, pinName: "out" },
      { component: rsense, pinName: "1" }
    );
    b.connect("VOUT",
      { component: rsense, pinName: "2" },
      { component: cout, pinName: "pos" }
    );
  } else {
    b.connect("VOUT",
      { component: inductor, pinName: "out" },
      { component: cout, pinName: "pos" }
    );
  }

  // Ground rail
  b.connect("GND",
    { component: vcc, pinName: "neg" },
    { component: cinput, pinName: "neg" },
    { component: diode, pinName: "anode" },
    { component: cout, pinName: "neg" },
    { component: gnd, pinName: "gnd" }
  );

  return b.build();
}
