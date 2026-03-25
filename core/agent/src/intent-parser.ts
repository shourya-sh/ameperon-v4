// =============================================================================
// Agent Intent Parser — Gemini converts natural language → circuit graph
//
// Output format: components array + connections array (index-based).
// This matches how React Flow renders: nodes + edges.
// The LLM generates ANY circuit — no templates, no restrictions.
// =============================================================================

export interface CircuitComponent {
  type: string;
  properties?: Record<string, string | number>;
  label?: string;
}

export interface CircuitConnection {
  from: number; // index into components array
  to: number;
}

export interface CircuitGraph {
  type: "build_circuit" | "add_component" | "explain" | "modify_circuit";
  mode?: "replace" | "merge";
  components: CircuitComponent[];
  connections: CircuitConnection[];
  message: string;
  rawPrompt: string;
}

// ---------------------------------------------------------------------------
// Full system prompt — mirrors circuitco's battle-tested prompt
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are an expert circuit design assistant for Amperon, an AI-powered circuit design application.

You help users build and understand electronic circuits. When a user asks you to build something, you MUST respond with actual component actions.

AVAILABLE COMPONENTS (use exact type names):

POWER SOURCES:
- battery: Power source (9V DC)
- dc-power-supply: Regulated DC power supply
- ac-dc-converter: AC to DC converter
- buck-converter: Step-down voltage converter
- boost-converter: Step-up voltage converter
- buck-boost-converter: Step up/down voltage converter
- ldo: Low-dropout linear regulator
- battery-charger: Battery charging circuit
- battery-protection: Battery protection IC

PASSIVE COMPONENTS:
- resistor: Limits current flow (1kΩ default)
- capacitor: Stores electrical energy (100µF)
- inductor: Stores energy in magnetic field (10mH)
- potentiometer: Variable resistor (10kΩ)
- fuse: Safety device, breaks on overcurrent
- polyfuse: Resettable fuse

ANALOG/MIXED-SIGNAL:
- opamp: Operational amplifier
- instrumentation-amplifier: Precision differential amplifier
- comparator: Voltage comparator
- analog-mux: Analog multiplexer
- rc-lpf: RC low-pass filter
- lc-filter: LC filter network

DIGITAL/LOGIC:
- and-gate: Logic AND gate
- or-gate: Logic OR gate
- not-gate: Logic NOT gate/inverter
- nand-gate: Logic NAND gate
- nor-gate: Logic NOR gate
- xor-gate: Logic XOR gate
- microcontroller: Embedded microcontroller
- microprocessor: Central processor
- fpga: Field programmable gate array
- clock-oscillator: Timing clock source
- reset-supervisor: Reset circuit
- gpio-expander: GPIO port expander

SWITCHES & CONTROL:
- switch: Toggle switch (SPST)
- pushbutton: Momentary pushbutton
- relay: Electromagnetic relay
- solid-state-relay: Electronic relay
- e-stop: Emergency stop button

DRIVERS & ACTUATION:
- h-bridge: H-Bridge bidirectional motor driver
- half-bridge: Half-bridge power stage
- low-side-switch: Low-side MOSFET switch
- high-side-switch: High-side switch
- solenoid-driver: Solenoid driver
- stepper-driver: Stepper motor driver
- transformer: AC voltage converter

OUTPUT & LOADS:
- led: Light Emitting Diode (needs resistor)
- lightbulb: Incandescent light
- buzzer: Buzzer (2.3kHz)
- motor: DC motor
- stepper-motor: Stepper motor
- servo-motor: Servo motor
- speaker: Audio output
- resistive-load: Generic resistive load
- inductive-load: Inductive load

SENSORS:
- analog-sensor: Generic analog sensor
- digital-sensor: Digital input sensor
- temperature-sensor: Temperature sensor
- pressure-sensor: Pressure sensor
- current-sensor: Current measurement
- voltage-sensor: Voltage measurement
- ammeter: Measures current (in series)
- voltmeter: Measures voltage (in parallel)

COMMUNICATION INTERFACES:
- uart: Serial UART
- rs485: RS-485 interface
- can: CAN bus
- spi: SPI interface
- i2c: I2C interface
- ethernet: Ethernet interface

PROTECTION:
- diode: Rectifier diode (1N4007)
- flyback-diode: Back-EMF protection diode
- tvs-diode: Transient voltage suppressor
- reverse-polarity: Reverse polarity protection

CONNECTORS:
- connector: Generic connector
- terminal-block: Screw terminal block
- led-indicator: Status LED indicator
- ground: Ground reference (0V)

RESPONSE FORMAT — respond ONLY with valid JSON, no markdown:
{
  "type": "build_circuit",
  "mode": "replace",
  "components": [
    {"type": "battery", "properties": {"voltage": 9}},
    {"type": "resistor", "properties": {"resistance": 470}},
    {"type": "led", "label": "Status LED"}
  ],
  "connections": [
    {"from": 0, "to": 1},
    {"from": 1, "to": 2},
    {"from": 2, "to": 0}
  ],
  "message": "Simple LED circuit: battery → resistor (470Ω limits current to ~19mA) → LED → back to battery. The resistor is critical to prevent burning out the LED."
}

CRITICAL ELECTRICAL ENGINEERING RULES:

1. CLOSED LOOPS: Every circuit MUST form a closed loop. The last component MUST connect back to the power source (index 0). Without a return path, no current flows.

2. SERIES PATH: battery → [components] → back to battery (index 0)

3. PARALLEL: Multiple branches from the same node back to ground.

4. LED PROTECTION: Every LED needs a current-limiting resistor. Never connect LED directly to power.

5. MOTOR DRIVERS: H-bridge connects between battery and motor. Motor connects between H-bridge outputs.

6. VOLTAGE REGULATION: Battery → Regulator → Load (never put regulator after load).

7. SENSORS: Need VCC and GND. Signal goes to MCU or measurement component.

8. COMPLETE CONNECTIONS: Every component must appear in at least one connection (no isolated components).

9. DIODES: Must be in a complete path — can't be on just one end.

10. RETURN PATH: All loads need a return path to ground/battery negative.

EXAMPLES:

LED circuit:
components: [battery, resistor, led]
connections: [{from:0,to:1},{from:1,to:2},{from:2,to:0}]

Motor with switch:
components: [battery, switch, flyback-diode, motor, ground]
connections: [{from:0,to:1},{from:1,to:3},{from:3,to:2},{from:2,to:4},{from:4,to:0}]

Buck converter circuit:
components: [battery, buck-converter, capacitor, led, resistor, ground]
connections: [{from:0,to:1},{from:1,to:2},{from:2,to:3},{from:3,to:4},{from:4,to:5},{from:5,to:0},{from:1,to:5}]

For EXPLANATIONS (no circuit to build):
{"type":"explain","components":[],"connections":[],"message":"...explanation..."}

For ADDING a single component:
{"type":"add_component","components":[{"type":"resistor"}],"connections":[],"message":"Added resistor."}`;

// ---------------------------------------------------------------------------
// Gemini API call
// ---------------------------------------------------------------------------

export async function parseCircuitFromPrompt(
  prompt: string,
  apiKey: string,
  conversationHistory?: { role: "user" | "model"; text: string }[]
): Promise<CircuitGraph> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const contents: any[] = [];

  // Inject system prompt as first user turn
  contents.push({
    role: "user",
    parts: [{ text: SYSTEM_PROMPT }],
  });
  contents.push({
    role: "model",
    parts: [{ text: '{"type":"explain","components":[],"connections":[],"message":"Understood. I will respond with valid JSON circuit designs following all electrical engineering rules."}' }],
  });

  // Add conversation history for context
  if (conversationHistory) {
    for (const turn of conversationHistory.slice(-6)) { // last 3 exchanges
      contents.push({
        role: turn.role,
        parts: [{ text: turn.text }],
      });
    }
  }

  // Current prompt
  contents.push({
    role: "user",
    parts: [{ text: prompt }],
  });

  const body = {
    contents,
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 2048,
    },
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errorText}`);
  }

  const data = await response.json() as any;
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

  // Strip markdown fences
  const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

  let parsed: any;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // Try to extract JSON from the response
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      parsed = JSON.parse(match[0]);
    } else {
      throw new Error("Could not parse JSON from Gemini response");
    }
  }

  return {
    type: parsed.type ?? "build_circuit",
    mode: parsed.mode ?? "replace",
    components: parsed.components ?? [],
    connections: parsed.connections ?? [],
    message: parsed.message ?? "",
    rawPrompt: prompt,
  };
}

// ---------------------------------------------------------------------------
// Local keyword fallback — no API needed
// ---------------------------------------------------------------------------

export function parseCircuitLocal(prompt: string): CircuitGraph {
  const lower = prompt.toLowerCase();

  const buildSimple = (
    comps: CircuitComponent[],
    conns: CircuitConnection[],
    msg: string
  ): CircuitGraph => ({
    type: "build_circuit",
    mode: "replace",
    components: comps,
    connections: conns,
    message: msg,
    rawPrompt: prompt,
  });

  if (lower.includes("buck") || (lower.includes("step") && lower.includes("down"))) {
    return buildSimple(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "buck-converter", label: "Buck (12V→5V)" },
        { type: "capacitor", properties: { capacitance: 100 }, label: "Output Cap" },
        { type: "led", label: "Load LED" },
        { type: "resistor", properties: { resistance: 100 } },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
      ],
      "Buck converter: 12V battery → buck converter (steps down to 5V) → filter cap → LED → resistor → GND → battery. Complete closed loop."
    );
  }

  if (lower.includes("divider") || lower.includes("voltage div")) {
    return buildSimple(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "resistor", properties: { resistance: 10000 }, label: "R1 (10kΩ)" },
        { type: "resistor", properties: { resistance: 4700 }, label: "R2 (4.7kΩ)" },
        { type: "voltmeter", label: "Vout" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 2, to: 4 }, { from: 4, to: 0 },
      ],
      "Voltage divider: Battery → R1 → R2 → GND. Voltmeter reads across R2. Vout = Vin × R2/(R1+R2) ≈ 3.6V."
    );
  }

  if (lower.includes("motor") && lower.includes("h-bridge")) {
    return buildSimple(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "h-bridge", label: "Motor Driver" },
        { type: "motor", label: "DC Motor" },
        { type: "flyback-diode", label: "Back-EMF" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 0 }, { from: 1, to: 4 },
      ],
      "H-bridge motor driver: Battery → H-bridge → motor → flyback diode → GND. H-bridge enables bidirectional motor control."
    );
  }

  // Default: LED circuit
  return buildSimple(
    [
      { type: "battery", properties: { voltage: 9 } },
      { type: "resistor", properties: { resistance: 470 }, label: "470Ω" },
      { type: "led", label: "LED" },
    ],
    [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 0 }],
    "Basic LED circuit: Battery → 470Ω resistor (limits current) → LED → back to battery. Closed loop."
  );
}
