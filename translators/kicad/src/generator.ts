// =============================================================================
// KiCad Schematic Generator — converts Circuit schema → .kicad_sch (v8 format)
// =============================================================================

import type { Circuit, Component, Net, ComponentType } from "@amperon/schema";
import { getMapping } from "@amperon/mapping";

// ---------------------------------------------------------------------------
// Layout helpers
// ---------------------------------------------------------------------------

const GRID_STEP = 2.54; // KiCad standard grid in mm
const START_X = 100;
const START_Y = 80;
const COL_SPACING = 30;
const ROW_SPACING = 20;

function layoutPositions(count: number): { x: number; y: number }[] {
  const cols = Math.ceil(Math.sqrt(count));
  const positions: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    positions.push({
      x: START_X + col * COL_SPACING,
      y: START_Y + row * ROW_SPACING,
    });
  }
  return positions;
}

// ---------------------------------------------------------------------------
// S-expression helpers
// ---------------------------------------------------------------------------

function sexp(tag: string, ...children: (string | number)[]): string {
  return `(${tag} ${children.join(" ")})`;
}

function quoted(s: string): string {
  return `"${s.replace(/"/g, '\\"')}"`;
}

// ---------------------------------------------------------------------------
// Format component value for display
// ---------------------------------------------------------------------------

function formatDisplayValue(comp: Component): string {
  if (!comp.value) return comp.designator;
  const v = comp.value;
  if (v.unit === "Ω") {
    if (v.nominal >= 1e6) return `${(v.nominal / 1e6).toFixed(1)}MΩ`;
    if (v.nominal >= 1e3) return `${(v.nominal / 1e3).toFixed(1)}kΩ`;
    return `${v.nominal}Ω`;
  }
  if (v.unit === "F") {
    if (v.nominal >= 1e-3) return `${(v.nominal * 1e3).toFixed(1)}mF`;
    if (v.nominal >= 1e-6) return `${(v.nominal * 1e6).toFixed(1)}µF`;
    if (v.nominal >= 1e-9) return `${(v.nominal * 1e9).toFixed(1)}nF`;
    return `${(v.nominal * 1e12).toFixed(1)}pF`;
  }
  if (v.unit === "H") {
    if (v.nominal >= 1e-3) return `${(v.nominal * 1e3).toFixed(1)}mH`;
    if (v.nominal >= 1e-6) return `${(v.nominal * 1e6).toFixed(1)}µH`;
    return `${(v.nominal * 1e9).toFixed(1)}nH`;
  }
  return `${v.nominal}${v.unit}`;
}

// ---------------------------------------------------------------------------
// Generate .kicad_sch content
// ---------------------------------------------------------------------------

export function generateKicadSchematic(circuit: Circuit): string {
  const lines: string[] = [];
  const positions = layoutPositions(circuit.components.length);

  // File header
  lines.push(`(kicad_sch (version 20231120) (generator "amperon") (generator_version "0.1")`);
  lines.push("");
  lines.push("  (paper \"A4\")");
  lines.push("");

  // Library symbols section
  lines.push("  (lib_symbols");
  const seenSymbols = new Set<string>();
  for (const comp of circuit.components) {
    if (comp.type === "ground" || comp.type === "power_supply") continue;
    const mapping = getMapping(comp.type);
    if (seenSymbols.has(mapping.kicadSymbol)) continue;
    seenSymbols.add(mapping.kicadSymbol);
    lines.push(`    (symbol ${quoted(mapping.kicadSymbol)}`);
    lines.push(`      (pin_names (offset 1.016))`);
    lines.push(`      (in_bom yes) (on_board yes)`);
    lines.push(`    )`);
  }
  lines.push("  )");
  lines.push("");

  // Component instances
  circuit.components.forEach((comp, i) => {
    if (comp.type === "ground" || comp.type === "power_supply") return;

    const mapping = getMapping(comp.type);
    const pos = comp.position ?? positions[i];
    const x = pos.x;
    const y = pos.y;
    const rot = comp.rotation ?? 0;
    const displayValue = formatDisplayValue(comp);

    lines.push(`  (symbol (lib_id ${quoted(mapping.kicadSymbol)})`);
    lines.push(`    (at ${x} ${y} ${rot})`);
    lines.push(`    (unit 1)`);
    lines.push(`    (in_bom yes) (on_board yes)`);
    lines.push(`    (dnp no)`);
    lines.push(`    (uuid ${quoted(comp.id)})`);
    lines.push(`    (property "Reference" ${quoted(comp.designator)} (at ${x} ${y - 2} 0))`);
    lines.push(`    (property "Value" ${quoted(displayValue)} (at ${x} ${y + 2} 0))`);
    lines.push(`    (property "Footprint" ${quoted(mapping.kicadFootprint)} (at ${x} ${y + 4} 0) (effects (font (size 0 0)) hide))`);
    lines.push("  )");
    lines.push("");
  });

  // Power symbols
  for (const comp of circuit.components) {
    if (comp.type !== "ground" && comp.type !== "power_supply") continue;
    const mapping = getMapping(comp.type);
    const pos = comp.position ?? positions[circuit.components.indexOf(comp)];

    lines.push(`  (symbol (lib_id ${quoted(mapping.kicadSymbol)})`);
    lines.push(`    (at ${pos.x} ${pos.y} 0)`);
    lines.push(`    (unit 1)`);
    lines.push(`    (uuid ${quoted(comp.id)})`);
    lines.push(`    (property "Reference" ${quoted(comp.designator)} (at ${pos.x} ${pos.y - 2} 0) (effects (font (size 0 0)) hide))`);
    lines.push(`    (property "Value" ${quoted(mapping.kicadSymbol.split(":")[1] ?? comp.designator)} (at ${pos.x} ${pos.y + 2} 0))`);
    lines.push("  )");
    lines.push("");
  }

  // Wires (nets) — simplified: draw wire segments between connected component positions
  for (const net of circuit.nets) {
    if (net.pins.length < 2) continue;

    lines.push(`  // Net: ${net.name}`);
    for (let i = 0; i < net.pins.length - 1; i++) {
      const fromComp = circuit.components.find((c) => c.id === net.pins[i].componentId);
      const toComp = circuit.components.find((c) => c.id === net.pins[i + 1].componentId);
      if (!fromComp || !toComp) continue;

      const fromIdx = circuit.components.indexOf(fromComp);
      const toIdx = circuit.components.indexOf(toComp);
      const fromPos = fromComp.position ?? positions[fromIdx];
      const toPos = toComp.position ?? positions[toIdx];

      lines.push(`  (wire (pts (xy ${fromPos.x} ${fromPos.y}) (xy ${toPos.x} ${toPos.y})))`);
    }
    lines.push("");
  }

  // Net labels
  for (const net of circuit.nets) {
    if (net.name === "GND" || net.name === "VCC" || net.name === "VIN") continue;
    if (net.pins.length === 0) continue;
    const firstComp = circuit.components.find((c) => c.id === net.pins[0].componentId);
    if (!firstComp) continue;
    const pos = firstComp.position ?? positions[circuit.components.indexOf(firstComp)];
    lines.push(`  (net_label ${quoted(net.name)} (at ${pos.x + 2} ${pos.y - 3} 0))`);
  }

  lines.push(")");

  return lines.join("\n");
}
