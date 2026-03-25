// =============================================================================
// Frontend JSON Translator — converts Circuit schema → renderable JSON
// for the React frontend visualization
// =============================================================================

import type { Circuit, Component, Net } from "@amperon/schema";

// ---------------------------------------------------------------------------
// Frontend-specific types
// ---------------------------------------------------------------------------

export interface RenderNode {
  id: string;
  type: string;
  designator: string;
  label: string;           // display value (e.g. "10kΩ")
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  pins: RenderPin[];
  metadata: Record<string, string>;
}

export interface RenderPin {
  id: string;
  name: string;
  x: number;               // relative to component
  y: number;
  netId: string | null;
}

export interface RenderWire {
  id: string;
  netName: string;
  points: { x: number; y: number }[];
  pins: { nodeId: string; pinId: string }[];
}

export interface RenderCircuit {
  id: string;
  name: string;
  description: string;
  nodes: RenderNode[];
  wires: RenderWire[];
  bounds: { width: number; height: number };
}

// ---------------------------------------------------------------------------
// Component dimensions
// ---------------------------------------------------------------------------

const COMPONENT_SIZES: Record<string, { w: number; h: number }> = {
  resistor: { w: 60, h: 24 },
  capacitor: { w: 40, h: 40 },
  inductor: { w: 60, h: 30 },
  diode: { w: 40, h: 30 },
  led: { w: 40, h: 30 },
  mosfet_n: { w: 50, h: 50 },
  mosfet_p: { w: 50, h: 50 },
  ground: { w: 30, h: 30 },
  power_supply: { w: 30, h: 40 },
  voltage_regulator: { w: 70, h: 50 },
  default: { w: 50, h: 40 },
};

// ---------------------------------------------------------------------------
// Format display value
// ---------------------------------------------------------------------------

function formatLabel(comp: Component): string {
  if (!comp.value) return comp.designator;
  const v = comp.value;
  if (v.unit === "Ω") {
    if (v.nominal >= 1e6) return `${(v.nominal / 1e6).toFixed(1)}MΩ`;
    if (v.nominal >= 1e3) return `${(v.nominal / 1e3).toFixed(1)}kΩ`;
    if (v.nominal < 1) return `${(v.nominal * 1e3).toFixed(1)}mΩ`;
    return `${v.nominal}Ω`;
  }
  if (v.unit === "F") {
    if (v.nominal >= 1e-6) return `${(v.nominal * 1e6).toFixed(1)}µF`;
    if (v.nominal >= 1e-9) return `${(v.nominal * 1e9).toFixed(1)}nF`;
    return `${(v.nominal * 1e12).toFixed(1)}pF`;
  }
  if (v.unit === "H") {
    if (v.nominal >= 1e-3) return `${(v.nominal * 1e3).toFixed(1)}mH`;
    return `${(v.nominal * 1e6).toFixed(1)}µH`;
  }
  return `${v.nominal}${v.unit}`;
}

// ---------------------------------------------------------------------------
// Auto-layout
// ---------------------------------------------------------------------------

function autoLayout(components: Component[]): Map<string, { x: number; y: number }> {
  const positions = new Map<string, { x: number; y: number }>();
  const cols = Math.max(3, Math.ceil(Math.sqrt(components.length)));
  const spacingX = 140;
  const spacingY = 120;
  const offsetX = 60;
  const offsetY = 60;

  components.forEach((comp, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    positions.set(comp.id, {
      x: offsetX + col * spacingX,
      y: offsetY + row * spacingY,
    });
  });

  return positions;
}

// ---------------------------------------------------------------------------
// Main transformer
// ---------------------------------------------------------------------------

export function toRenderCircuit(circuit: Circuit): RenderCircuit {
  const layout = autoLayout(circuit.components);

  const nodes: RenderNode[] = circuit.components.map((comp) => {
    const pos = comp.position
      ? { x: comp.position.x * 10, y: comp.position.y * 10 }
      : layout.get(comp.id)!;
    const size = COMPONENT_SIZES[comp.type] ?? COMPONENT_SIZES.default;

    const pins: RenderPin[] = comp.pins.map((pin, pi) => ({
      id: pin.id,
      name: pin.name,
      x: pi === 0 ? -size.w / 2 : size.w / 2,
      y: 0,
      netId: pin.netId,
    }));

    return {
      id: comp.id,
      type: comp.type,
      designator: comp.designator,
      label: formatLabel(comp),
      x: pos.x,
      y: pos.y,
      width: size.w,
      height: size.h,
      rotation: comp.rotation ?? 0,
      pins,
      metadata: comp.metadata,
    };
  });

  const wires: RenderWire[] = circuit.nets.map((net) => {
    const points: { x: number; y: number }[] = [];
    const pinRefs: { nodeId: string; pinId: string }[] = [];

    for (const ref of net.pins) {
      const node = nodes.find((n) => n.id === ref.componentId);
      if (node) {
        points.push({ x: node.x, y: node.y });
        pinRefs.push({ nodeId: ref.componentId, pinId: ref.pinId });
      }
    }

    return {
      id: net.id,
      netName: net.name,
      points,
      pins: pinRefs,
    };
  });

  const maxX = Math.max(...nodes.map((n) => n.x + n.width), 400);
  const maxY = Math.max(...nodes.map((n) => n.y + n.height), 300);

  return {
    id: circuit.id,
    name: circuit.metadata.name,
    description: circuit.metadata.description,
    nodes,
    wires,
    bounds: { width: maxX + 60, height: maxY + 60 },
  };
}
