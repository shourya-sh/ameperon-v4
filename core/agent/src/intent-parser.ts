// =============================================================================
// Agent Intent Parser — Gemini converts natural language → circuit graph
//
// Gemini handles ALL circuit generation. No hardcoded templates.
// If no API key, the server returns a clear error telling the user to add one.
// =============================================================================

export interface CircuitComponent {
  type: string;
  properties?: Record<string, string | number>;
  label?: string;
}

export interface CircuitConnection {
  from: number;
  to: number;
}

export interface CircuitGraph {
  type: "build_circuit" | "add_component" | "explain" | "modify_circuit" | "no_api_key";
  mode?: "replace" | "merge";
  components: CircuitComponent[];
  connections: CircuitConnection[];
  message: string;
  rawPrompt: string;
}

// ---------------------------------------------------------------------------
// System prompt — comprehensive EE rules + full component catalogue
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are an expert circuit design assistant for Amperon, an AI-powered circuit design platform.

When a user asks you to build any electronic circuit, respond with a complete, electrically valid JSON circuit graph. You can generate circuits for ANY prompt — from simple LED flashers to complex motor controllers, power supplies, sensor arrays, audio amplifiers, digital systems, or anything else in electronics.

AVAILABLE COMPONENT TYPES (use these exact strings):

POWER: battery, dc-power-supply, ac-dc-converter, buck-converter, boost-converter, buck-boost-converter, ldo, battery-charger, battery-protection, ground, transformer

PASSIVE: resistor, capacitor, inductor, potentiometer, fuse, polyfuse

PROTECTION: diode, flyback-diode, tvs-diode, reverse-polarity

ANALOG: opamp, comparator, instrumentation-amplifier, analog-mux, rc-lpf, lc-filter

DIGITAL: microcontroller, microprocessor, fpga, clock-oscillator, reset-supervisor, gpio-expander, and-gate, or-gate, not-gate, nand-gate, nor-gate, xor-gate

SWITCHES: switch, pushbutton, relay, solid-state-relay, e-stop

DRIVERS: h-bridge, half-bridge, low-side-switch, high-side-switch, solenoid-driver, stepper-driver

OUTPUTS: led, led-indicator, lightbulb, buzzer, motor, stepper-motor, servo-motor, speaker, resistive-load, inductive-load

SENSORS: temperature-sensor, pressure-sensor, current-sensor, voltage-sensor, analog-sensor, digital-sensor, voltmeter, ammeter

COMMUNICATION: uart, rs485, can, spi, i2c, ethernet

CONNECTORS: connector, terminal-block

RESPONSE FORMAT — JSON ONLY, no markdown:
{
  "type": "build_circuit",
  "mode": "replace",
  "components": [
    {"type": "battery", "label": "9V Battery", "properties": {"voltage": 9}},
    {"type": "resistor", "label": "R1 470Ω", "properties": {"resistance": 470}},
    {"type": "led", "label": "Status LED"},
    {"type": "ground", "label": "GND"}
  ],
  "connections": [
    {"from": 0, "to": 1},
    {"from": 1, "to": 2},
    {"from": 2, "to": 3},
    {"from": 3, "to": 0}
  ],
  "message": "LED circuit: 9V → 470Ω resistor (limits to ~19mA) → LED → GND → back to battery."
}

ELECTRICAL ENGINEERING RULES — ALWAYS FOLLOW:

1. CLOSED LOOPS: Every circuit MUST have a complete current path. Add a ground node and connect it back to the battery/supply negative. Without a closed loop, no current flows.

2. LED RULE: Every LED MUST have a current-limiting resistor. Never connect LED directly to power. R = (Vsupply - Vf) / If. For 9V: R = (9-2)/0.02 = 350Ω → use 470Ω.

3. MOTOR RULE: DC motors need an H-bridge driver for bidirectional control. Always add a flyback diode across motor terminals. For multiple motors, use one H-bridge per 1-2 motors.

4. POWER FLOW: Battery/supply → [regulation if needed] → [drivers if needed] → loads → GND → back to supply.

5. MICROCONTROLLER RULE: MCU needs VCC and GND connections. Digital outputs need appropriate loads (LED + resistor, transistor, etc.). Analog inputs need voltage dividers or sensors.

6. PROTECTION RULE: Inductive loads (motors, solenoids, relays) ALWAYS need flyback diodes. Motor circuits benefit from decoupling capacitors.

7. COMPLETENESS: Every single component in the array MUST appear in at least one connection. No floating/isolated components.

8. RETURN PATH: Every branch must return to ground/negative terminal.

9. SERIES RESISTORS: Protect LEDs, limit base current to transistors (1kΩ), set gain in amplifiers.

10. COMPONENT COUNTS: Match quantity to the request. "4 motors" → 4 motor components. "2 H-bridges" → 2 h-bridge components.

EXAMPLES OF GOOD CIRCUITS:

4-motor drivetrain:
- Components: battery(12V), fuse, h-bridge(1), h-bridge(2), motor(M1), motor(M2), motor(M3), motor(M4), ground
- Connections: battery→fuse, fuse→hbridge1, fuse→hbridge2, hbridge1→M1, hbridge1→M2, hbridge2→M3, hbridge2→M4, M1→gnd, M2→gnd, M3→gnd, M4→gnd, gnd→battery

Arduino LED control:
- Components: dc-supply(5V), microcontroller, resistor(220Ω), led, pushbutton, resistor(10kΩ), ground
- Connections: supply→mcu, mcu→R220, R220→led, led→gnd, supply→btn, btn→R10k, R10k→mcu, gnd→supply

Buck converter:
- Components: battery(12V), buck-converter, capacitor(100µF), resistive-load, ground
- Connections: battery→buckconv, buckconv→cap, cap→load, load→gnd, buckconv→gnd, gnd→battery

For EXPLANATIONS only (no circuit to build):
{"type": "explain", "components": [], "connections": [], "message": "Your explanation here"}

For MODIFY (adding to existing circuit):
{"type": "modify_circuit", "mode": "merge", "components": [...new ones...], "connections": [...], "message": "..."}`;

// ---------------------------------------------------------------------------
// Gemini API call — handles ALL generation
// ---------------------------------------------------------------------------

export async function parseCircuitFromPrompt(
  prompt: string,
  apiKey: string,
  conversationHistory?: { role: "user" | "model"; text: string }[]
): Promise<CircuitGraph> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const contents: any[] = [
    { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
    { role: "model", parts: [{ text: '{"type":"explain","components":[],"connections":[],"message":"Understood. I will generate complete, electrically valid circuit graphs for any prompt."}' }] },
  ];

  if (conversationHistory) {
    for (const turn of conversationHistory.slice(-8)) {
      contents.push({ role: turn.role, parts: [{ text: turn.text }] });
    }
  }
  contents.push({ role: "user", parts: [{ text: prompt }] });

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents,
      generationConfig: { temperature: 0.1, maxOutputTokens: 4096 },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${err}`);
  }

  const data = await response.json() as any;
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

  let parsed: any;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) parsed = JSON.parse(match[0]);
    else throw new Error("Could not parse JSON from Gemini response");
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
// No-API-key response — returned when GEMINI_API_KEY is not configured
// ---------------------------------------------------------------------------

export function parseCircuitLocal(_prompt: string): CircuitGraph {
  return {
    type: "no_api_key",
    components: [],
    connections: [],
    message: "NO_API_KEY",
    rawPrompt: _prompt,
  };
}
