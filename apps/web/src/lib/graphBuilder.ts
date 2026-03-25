// =============================================================================
// Graph Builder — converts AI response into React Flow nodes + edges
// =============================================================================

import type { Node, Edge } from "reactflow";
import type { ComponentMeta } from "../stores/circuit";
import type { CircuitApiResponse } from "./api";

// Category → colour mapping (matches CircuitNode rendering)
export const CATEGORY_COLORS: Record<string, string> = {
  power:       "#ef4444",
  passive:     "#a855f7",
  active:      "#3b82f6",
  output:      "#f59e0b",
  driver:      "#f97316",
  analog:      "#06b6d4",
  digital:     "#8b5cf6",
  sensor:      "#10b981",
  switch:      "#84cc16",
  protection:  "#ec4899",
  measurement: "#0ea5e9",
  default:     "#9ca3af",
};

// Component type → category
const TYPE_CATEGORY: Record<string, string> = {
  battery: "power", "dc-power-supply": "power", "ac-dc-converter": "power",
  "buck-converter": "power", "boost-converter": "power", "buck-boost-converter": "power",
  ldo: "power", "battery-charger": "power", "battery-protection": "power", ground: "power",
  resistor: "passive", capacitor: "passive", inductor: "passive",
  potentiometer: "passive", fuse: "passive", polyfuse: "passive",
  led: "output", lightbulb: "output", buzzer: "output", motor: "output",
  "stepper-motor": "output", "servo-motor": "output", speaker: "output",
  "resistive-load": "output", "inductive-load": "output", "led-indicator": "output",
  "h-bridge": "driver", "half-bridge": "driver", "low-side-switch": "driver",
  "high-side-switch": "driver", "solenoid-driver": "driver", "stepper-driver": "driver",
  relay: "driver", transformer: "driver",
  opamp: "analog", comparator: "analog", "instrumentation-amplifier": "analog",
  "analog-mux": "analog", "rc-lpf": "analog", "lc-filter": "analog",
  transistor: "analog",
  microcontroller: "digital", microprocessor: "digital", fpga: "digital",
  "clock-oscillator": "digital", "reset-supervisor": "digital", "gpio-expander": "digital",
  "and-gate": "digital", "or-gate": "digital", "not-gate": "digital",
  "nand-gate": "digital", "nor-gate": "digital", "xor-gate": "digital",
  switch: "switch", pushbutton: "switch", "solid-state-relay": "switch", "e-stop": "switch",
  "temperature-sensor": "sensor", "pressure-sensor": "sensor", "current-sensor": "sensor",
  "voltage-sensor": "sensor", "analog-sensor": "sensor", "digital-sensor": "sensor",
  diode: "protection", "flyback-diode": "protection", "tvs-diode": "protection",
  "reverse-polarity": "protection",
  voltmeter: "measurement", ammeter: "measurement",
  connector: "passive", "terminal-block": "passive",
  uart: "digital", rs485: "digital", can: "digital", spi: "digital",
  i2c: "digital", ethernet: "digital",
};

export function getCategoryForType(type: string): string {
  return TYPE_CATEGORY[type] ?? "default";
}

// ---------------------------------------------------------------------------
// Auto layout — spiral/grid that works for any number of components
// ---------------------------------------------------------------------------

function autoLayout(count: number): { x: number; y: number }[] {
  const positions: { x: number; y: number }[] = [];
  const cols = Math.max(3, Math.ceil(Math.sqrt(count * 1.4)));
  const spacingX = 200;
  const spacingY = 180;
  const offsetX = 80;
  const offsetY = 80;

  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    positions.push({
      x: offsetX + col * spacingX,
      y: offsetY + row * spacingY,
    });
  }
  return positions;
}

// ---------------------------------------------------------------------------
// Edge colour by net type
// ---------------------------------------------------------------------------

const EDGE_COLORS = [
  "#22c55e", "#58a6ff", "#e3b341", "#f85149",
  "#06b6d4", "#a371f7", "#2ea043", "#f97316",
  "#bc8cff", "#84cc16",
];

// ---------------------------------------------------------------------------
// Main builder
// ---------------------------------------------------------------------------

export function buildReactFlowGraph(
  response: CircuitApiResponse
): { nodes: Node<ComponentMeta>[]; edges: Edge[] } {
  const { components, connections } = response;
  const positions = autoLayout(components.length);

  const nodes: Node<ComponentMeta>[] = components.map((comp, i) => ({
    id: `node-${i}`,
    type: "circuitNode",
    position: positions[i],
    data: {
      type: comp.type,
      label: comp.label,
      properties: comp.properties,
      category: getCategoryForType(comp.type),
    },
  }));

  const edges: Edge[] = connections.map((conn, i) => {
    const color = EDGE_COLORS[i % EDGE_COLORS.length];
    return {
      id: `edge-${i}`,
      source: `node-${conn.from}`,
      target: `node-${conn.to}`,
      type: "smoothstep",
      animated: false,
      style: { stroke: color, strokeWidth: 2 },
    };
  });

  return { nodes, edges };
}
