// =============================================================================
// CircuitNode — React Flow custom node matching circuitco's visual style
// Pure SVG symbol (no card border), colored label below, framer-motion entry
// =============================================================================

import { memo, useState, useCallback, useEffect, useRef } from "react";
import { Handle, Position } from "reactflow";
import type { NodeProps } from "reactflow";
import { getSymbol } from "./symbols";
import { CATEGORY_COLORS } from "../../lib/graphBuilder";
import type { ComponentMeta } from "../../stores/circuit";

// Schematic designator prefixes
const DESIGNATORS: Record<string, string> = {
  battery: "B", "dc-power-supply": "PS", "ac-dc-converter": "PS",
  "buck-converter": "U", "boost-converter": "U", "buck-boost-converter": "U",
  ldo: "U", "battery-charger": "U", "battery-protection": "U", ground: "GND",
  resistor: "R", capacitor: "C", inductor: "L", potentiometer: "RV",
  fuse: "F", polyfuse: "F",
  led: "D", "led-indicator": "D", diode: "D", "flyback-diode": "D",
  "tvs-diode": "D", "reverse-polarity": "D",
  transistor: "Q", opamp: "U", comparator: "U",
  "instrumentation-amplifier": "U", "analog-mux": "U",
  "rc-lpf": "FL", "lc-filter": "FL",
  microcontroller: "U", microprocessor: "U", fpga: "U",
  "clock-oscillator": "X", "reset-supervisor": "U", "gpio-expander": "U",
  "and-gate": "U", "or-gate": "U", "not-gate": "U",
  "nand-gate": "U", "nor-gate": "U", "xor-gate": "U",
  "h-bridge": "U", "half-bridge": "U", "low-side-switch": "Q",
  "high-side-switch": "Q", "solenoid-driver": "U", "stepper-driver": "U",
  relay: "K", "solid-state-relay": "K", transformer: "T",
  motor: "M", "stepper-motor": "M", "servo-motor": "M",
  buzzer: "BZ", speaker: "LS", lightbulb: "LP",
  switch: "SW", pushbutton: "SW", "e-stop": "SW",
  "temperature-sensor": "U", "pressure-sensor": "U",
  "current-sensor": "U", "voltage-sensor": "U",
  "analog-sensor": "U", "digital-sensor": "U",
  voltmeter: "PV", ammeter: "PA",
  connector: "J", "terminal-block": "J",
  "resistive-load": "R", "inductive-load": "L",
  uart: "U", rs485: "U", can: "U", spi: "U", i2c: "U", ethernet: "U",
};

const DISPLAY_NAMES: Record<string, string> = {
  battery: "Battery", "dc-power-supply": "DC Power Supply",
  "ac-dc-converter": "AC-DC Converter", "buck-converter": "Buck Converter",
  "boost-converter": "Boost Converter", "buck-boost-converter": "Buck-Boost",
  ldo: "LDO Regulator", "battery-charger": "Battery Charger",
  "battery-protection": "Battery Protection", ground: "Earth Ground",
  resistor: "Resistor", capacitor: "Capacitor", inductor: "Inductor",
  potentiometer: "Potentiometer", fuse: "Fuse", polyfuse: "Polyfuse",
  led: "LED", "led-indicator": "LED Indicator", diode: "Diode",
  "flyback-diode": "Flyback Diode", "tvs-diode": "TVS Diode",
  "reverse-polarity": "Rev. Pol. Prot.",
  transistor: "Transistor", opamp: "Op-Amp", comparator: "Comparator",
  "instrumentation-amplifier": "Inst. Amp", "analog-mux": "Analog Mux",
  "rc-lpf": "RC Filter", "lc-filter": "LC Filter",
  microcontroller: "Microcontroller", microprocessor: "Microprocessor",
  fpga: "FPGA", "clock-oscillator": "Clock Osc",
  "reset-supervisor": "Reset Sup.", "gpio-expander": "GPIO Expander",
  "and-gate": "AND Gate", "or-gate": "OR Gate", "not-gate": "NOT Gate",
  "nand-gate": "NAND Gate", "nor-gate": "NOR Gate", "xor-gate": "XOR Gate",
  "h-bridge": "H-Bridge Motor Driver", "half-bridge": "Half Bridge",
  "low-side-switch": "Low-Side Switch", "high-side-switch": "High-Side Switch",
  "solenoid-driver": "Solenoid Driver", "stepper-driver": "Stepper Driver",
  relay: "Relay", "solid-state-relay": "Solid State Relay",
  transformer: "Transformer",
  motor: "DC Motor", "stepper-motor": "Stepper Motor", "servo-motor": "Servo Motor",
  buzzer: "Buzzer", speaker: "Speaker", lightbulb: "Lamp",
  switch: "Switch", pushbutton: "Pushbutton", "e-stop": "E-Stop",
  "temperature-sensor": "Temp. Sensor", "pressure-sensor": "Pressure Sensor",
  "current-sensor": "Current Sensor", "voltage-sensor": "Voltage Sensor",
  "analog-sensor": "Analog Sensor", "digital-sensor": "Digital Sensor",
  voltmeter: "Voltmeter", ammeter: "Ammeter",
  connector: "Connector", "terminal-block": "Terminal Block",
  "resistive-load": "Resistive Load", "inductive-load": "Inductive Load",
  uart: "UART", rs485: "RS-485", can: "CAN Bus",
  spi: "SPI", i2c: "I2C", ethernet: "Ethernet",
};

function getDesignator(type: string, nodeId: string): string {
  const prefix = DESIGNATORS[type] ?? "U";
  if (prefix === "GND") return "GND";
  const m = nodeId.match(/(\d+)$/);
  const idx = m ? parseInt(m[1]) + 1 : 1;
  return `${prefix}${idx}`;
}

// Re-color the SVG: replace currentColor references so we can tint
function tintSvg(svgString: string, color: string): string {
  return svgString
    .replace(/stroke="currentColor"/g, `stroke="${color}"`)
    .replace(/fill="currentColor"/g, `fill="${color}"`)
    .replace(/color="currentColor"/g, `color="${color}"`);
}

const CircuitNode = ({ id, data, selected }: NodeProps<ComponentMeta>) => {
  const { type, label, properties, category = "default" } = data;
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.default;
  const sym = getSymbol(type);
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onMouseEnter = useCallback(() => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHovered(true);
  }, []);
  const onMouseLeave = useCallback(() => {
    hoverTimeout.current = setTimeout(() => setHovered(false), 80);
  }, []);

  const designator = getDesignator(type, id);
  const displayName = label ?? DISPLAY_NAMES[type] ?? type.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

  // Value string from properties
  const valueStr = properties
    ? Object.entries(properties).slice(0, 1).map(([k, v]) => {
        const units: Record<string, string> = {
          resistance: "Ω", capacitance: "µF", inductance: "mH",
          voltage: "V", current: "A", frequency: "Hz",
        };
        return `${v}${units[k] ?? ""}`;
      }).join("")
    : "";

  const tinted = tintSvg(sym.svg, color);

  const handleStyle = {
    background: color,
    border: "2px solid #0d1117",
    width: 12,
    height: 12,
    borderRadius: "50%",
    boxShadow: `0 0 6px ${color}66`,
  };

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0,
        opacity: mounted ? 1 : 0,
        transform: mounted ? "scale(1)" : "scale(0.5)",
        transition: "opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      {/* Input handle */}
      <Handle type="target" position={Position.Left} id="input" style={handleStyle} />
      <Handle type="target" position={Position.Top} id="top" style={{ ...handleStyle, width: 9, height: 9, opacity: 0.5 }} />

      {/* SVG Symbol — no box, just pure SVG like circuitco */}
      <div
        style={{
          position: "relative",
          filter: selected
            ? `drop-shadow(0 0 10px ${color}88)`
            : hovered
            ? `drop-shadow(0 0 6px ${color}55)`
            : "drop-shadow(0 0 3px rgba(0,0,0,0.5))",
          transition: "filter 0.2s ease",
        }}
      >
        <div
          style={{ width: 80, height: 60, display: "flex", alignItems: "center", justifyContent: "center" }}
          dangerouslySetInnerHTML={{ __html: tinted }}
        />

        {/* Selected ring */}
        {selected && (
          <div
            style={{
              position: "absolute",
              inset: -4,
              borderRadius: 6,
              border: `2px solid ${color}`,
              pointerEvents: "none",
              boxShadow: `0 0 12px ${color}44`,
            }}
          />
        )}
      </div>

      {/* Label — "DESIG · Name [value]" like circuitco */}
      <div
        style={{
          marginTop: 6,
          background: "rgba(10,14,20,0.95)",
          border: `2px solid ${color}`,
          borderRadius: 5,
          padding: "2px 8px",
          display: "flex",
          alignItems: "center",
          gap: 5,
          maxWidth: 160,
          whiteSpace: "nowrap",
          backdropFilter: "blur(4px)",
          boxShadow: `0 0 8px ${color}22`,
        }}
      >
        <span style={{
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          fontWeight: 700,
          color,
          letterSpacing: "0.4px",
          flexShrink: 0,
        }}>
          {designator}
        </span>
        <span style={{ width: 1, height: 9, background: `${color}66`, flexShrink: 0 }} />
        <span style={{
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          color: "#c9d1d9",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>
          {displayName}
        </span>
        {valueStr && (
          <span style={{
            fontSize: 9.5,
            fontFamily: "var(--font-mono)",
            color: `${color}cc`,
            flexShrink: 0,
          }}>
            {valueStr}
          </span>
        )}
      </div>

      {/* Output handle */}
      <Handle type="source" position={Position.Right} id="output" style={handleStyle} />
      <Handle type="source" position={Position.Bottom} id="bottom" style={{ ...handleStyle, width: 9, height: 9, opacity: 0.5 }} />
    </div>
  );
};

export default memo(CircuitNode);
