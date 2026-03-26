// =============================================================================
// CircuitNode — React Flow custom node styled like circuitco schematic nodes
// Card style: colored border box with SVG symbol + label below
// =============================================================================

import { memo } from "react";
import { Handle, Position } from "reactflow";
import type { NodeProps } from "reactflow";
import { getSymbol } from "./symbols";
import { CATEGORY_COLORS } from "../../lib/graphBuilder";
import type { ComponentMeta } from "../../stores/circuit";

// Designator prefixes per component type (like real schematic designators)
const DESIGNATORS: Record<string, string> = {
  battery: "B", resistor: "R", capacitor: "C", inductor: "L",
  diode: "D", "flyback-diode": "D", "tvs-diode": "D", led: "D", "led-indicator": "D",
  transistor: "Q", opamp: "U", comparator: "U", "instrumentation-amplifier": "U",
  "analog-mux": "U", microcontroller: "U", microprocessor: "U", fpga: "U",
  "clock-oscillator": "X", "reset-supervisor": "U", "gpio-expander": "U",
  "and-gate": "U", "or-gate": "U", "not-gate": "U", "nand-gate": "U",
  "nor-gate": "U", "xor-gate": "U",
  "buck-converter": "U", "boost-converter": "U", "buck-boost-converter": "U",
  ldo: "U", "dc-power-supply": "PS", "ac-dc-converter": "PS",
  "battery-charger": "U", "battery-protection": "U",
  "h-bridge": "U", "half-bridge": "U", "low-side-switch": "Q", "high-side-switch": "Q",
  "solenoid-driver": "U", "stepper-driver": "U",
  motor: "M", "stepper-motor": "M", "servo-motor": "M",
  buzzer: "BZ", speaker: "LS", lightbulb: "LP",
  switch: "SW", pushbutton: "SW", relay: "K", "solid-state-relay": "K", "e-stop": "SW",
  fuse: "F", polyfuse: "F", "reverse-polarity": "D",
  potentiometer: "RV", "resistive-load": "R", "inductive-load": "L",
  transformer: "T", "analog-sensor": "U", "digital-sensor": "U",
  "temperature-sensor": "U", "pressure-sensor": "U", "current-sensor": "U",
  "voltage-sensor": "U", voltmeter: "M", ammeter: "A",
  connector: "J", "terminal-block": "J",
  uart: "U", rs485: "U", can: "U", spi: "U", i2c: "U", ethernet: "U",
  "rc-lpf": "FL", "lc-filter": "FL",
  ground: "GND",
};

// Short display names for the label
const SHORT_NAMES: Record<string, string> = {
  battery: "Battery", resistor: "Resistor", capacitor: "Capacitor",
  inductor: "Inductor", diode: "Diode", "flyback-diode": "Flyback Diode",
  "tvs-diode": "TVS Diode", led: "LED", "led-indicator": "LED Indicator",
  transistor: "Transistor", opamp: "Op-Amp", comparator: "Comparator",
  "instrumentation-amplifier": "Inst. Amp", "analog-mux": "Analog Mux",
  microcontroller: "Microcontroller", microprocessor: "Microprocessor", fpga: "FPGA",
  "clock-oscillator": "Clock Osc", "reset-supervisor": "Reset IC", "gpio-expander": "GPIO Exp",
  "and-gate": "AND Gate", "or-gate": "OR Gate", "not-gate": "NOT Gate",
  "nand-gate": "NAND Gate", "nor-gate": "NOR Gate", "xor-gate": "XOR Gate",
  "buck-converter": "Buck Conv.", "boost-converter": "Boost Conv.",
  "buck-boost-converter": "Buck-Boost", ldo: "LDO Reg",
  "dc-power-supply": "DC Supply", "ac-dc-converter": "AC-DC Conv.",
  "battery-charger": "Charger", "battery-protection": "BMS",
  "h-bridge": "H-Bridge", "half-bridge": "Half-Bridge",
  "low-side-switch": "Low-Side SW", "high-side-switch": "High-Side SW",
  "solenoid-driver": "Solenoid Drv", "stepper-driver": "Stepper Drv",
  motor: "DC Motor", "stepper-motor": "Stepper Motor", "servo-motor": "Servo Motor",
  buzzer: "Buzzer", speaker: "Speaker", lightbulb: "Lamp",
  switch: "Switch", pushbutton: "Pushbutton", relay: "Relay",
  "solid-state-relay": "SSR", "e-stop": "E-Stop",
  fuse: "Fuse", polyfuse: "Polyfuse", "reverse-polarity": "Rev. Pol. Prot.",
  potentiometer: "Potentiometer", "resistive-load": "Resistive Load",
  "inductive-load": "Inductive Load", transformer: "Transformer",
  "analog-sensor": "Analog Sensor", "digital-sensor": "Digital Sensor",
  "temperature-sensor": "Temp. Sensor", "pressure-sensor": "Pressure Sensor",
  "current-sensor": "Current Sensor", "voltage-sensor": "Voltage Sensor",
  voltmeter: "Voltmeter", ammeter: "Ammeter",
  connector: "Connector", "terminal-block": "Terminal Blk",
  uart: "UART", rs485: "RS-485", can: "CAN Bus", spi: "SPI", i2c: "I2C",
  ethernet: "Ethernet", "rc-lpf": "RC Filter", "lc-filter": "LC Filter",
  ground: "Earth Ground",
};

// Counters are tracked per render via a module-level map reset by CircuitCanvas
// We just use the label or fall back to type + index from node id
function getDesignator(type: string, nodeId: string): string {
  const prefix = DESIGNATORS[type] ?? "U";
  if (prefix === "GND") return "GND";
  // Extract index from node id like "node-3"
  const m = nodeId.match(/(\d+)$/);
  const idx = m ? parseInt(m[1]) + 1 : 1;
  return `${prefix}${idx}`;
}

const CircuitNode = ({ id, data, selected }: NodeProps<ComponentMeta>) => {
  const { type, label, properties, category = "default" } = data;
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.default;
  const sym = getSymbol(type);
  const isGround = type === "ground";

  const designator = getDesignator(type, id);
  const shortName = label ?? SHORT_NAMES[type] ?? type.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

  // Value string (resistance, voltage, etc.)
  const valueStr = properties
    ? Object.entries(properties).slice(0, 1).map(([k, v]) => {
        const units: Record<string, string> = {
          resistance: "Ω", capacitance: "µF", inductance: "mH",
          voltage: "V", current: "A", frequency: "Hz",
        };
        return `${v}${units[k] ?? ""}`;
      }).join("")
    : "";

  const handleStyle = {
    background: color,
    border: `2px solid #0d1117`,
    width: 10,
    height: 10,
    borderRadius: "50%",
    boxShadow: `0 0 8px ${color}88`,
  };
  const smallHandle = { ...handleStyle, width: 8, height: 8, opacity: 0.7, boxShadow: "none" };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0,
        filter: selected ? `drop-shadow(0 0 8px ${color})` : undefined,
      }}
    >
      {/* Input handle — left */}
      <Handle type="target" position={Position.Left} id="input" style={handleStyle} />

      {/* Symbol card */}
      <div
        style={{
          background: "#161b22",
          border: `1.5px solid ${isGround ? "#444c56" : color}`,
          borderRadius: 6,
          padding: isGround ? "6px 10px" : "8px 10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: selected
            ? `0 0 0 2px ${color}44, inset 0 0 12px ${color}11`
            : `0 2px 8px rgba(0,0,0,0.4)`,
          transition: "border-color 0.15s, box-shadow 0.15s",
          minWidth: 60,
        }}
      >
        {/* Top handle */}
        <Handle type="target" position={Position.Top} id="top" style={{
          ...smallHandle,
          top: -5,
        }} />

        {/* SVG symbol */}
        <svg
          viewBox={sym.viewBox}
          style={{
            color,
            display: "block",
            overflow: "visible",
            width: isGround ? 48 : 72,
            height: isGround ? 32 : 52,
          }}
          dangerouslySetInnerHTML={{ __html: sym.svg }}
        />

        {/* Bottom handle */}
        <Handle type="source" position={Position.Bottom} id="bottom" style={{
          ...smallHandle,
          bottom: -5,
        }} />
      </div>

      {/* Label — "DESIGNATOR · Short Name [value]" */}
      <div
        style={{
          marginTop: 5,
          background: "rgba(13,17,23,0.9)",
          border: `1px solid ${color}44`,
          borderRadius: 4,
          padding: "2px 7px",
          display: "flex",
          alignItems: "center",
          gap: 4,
          maxWidth: 140,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{
          fontSize: 9,
          fontFamily: "var(--font-mono)",
          fontWeight: 700,
          color,
          letterSpacing: "0.5px",
          flexShrink: 0,
        }}>
          {designator}
        </span>
        <span style={{ width: 1, height: 8, background: `${color}55` }} />
        <span style={{
          fontSize: 9.5,
          fontFamily: "var(--font-mono)",
          color: "#8b949e",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>
          {shortName}
        </span>
        {valueStr && (
          <span style={{
            fontSize: 9,
            fontFamily: "var(--font-mono)",
            color: `${color}cc`,
            flexShrink: 0,
          }}>
            {valueStr}
          </span>
        )}
      </div>

      {/* Output handle — right */}
      <Handle type="source" position={Position.Right} id="output" style={handleStyle} />
    </div>
  );
};

export default memo(CircuitNode);
