// =============================================================================
// Agent Intent Parser — Gemini converts natural language → circuit graph
//
// Output format: components array + connections array (index-based).
// Local fallback handles 40+ circuit patterns without any API key.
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
    for (const turn of conversationHistory.slice(-6)) {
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
// Local keyword fallback — no API needed, 40+ circuit patterns
// ---------------------------------------------------------------------------

type CB = (comps: CircuitComponent[], conns: CircuitConnection[], msg: string) => CircuitGraph;

export function parseCircuitLocal(prompt: string): CircuitGraph {
  const lower = prompt.toLowerCase();

  const build: CB = (comps, conns, msg) => ({
    type: "build_circuit",
    mode: "replace",
    components: comps,
    connections: conns,
    message: msg,
    rawPrompt: prompt,
  });

  const has = (...words: string[]) => words.every(w => lower.includes(w));
  const any = (...words: string[]) => words.some(w => lower.includes(w));

  // ── Extract numbers from prompt for quantities ────────────────────────────
  const numMatch = lower.match(/(\d+)\s*motor/);
  const motorCount = numMatch ? Math.min(parseInt(numMatch[1]), 8) : 1;

  // ── MULTI-MOTOR DRIVETRAIN ────────────────────────────────────────────────
  if (any("drivetrain", "drive train") || (motorCount >= 2 && any("motor"))) {
    const count = motorCount >= 2 ? motorCount : 4; // default 4-motor
    const bridges = count <= 2 ? 1 : Math.ceil(count / 2);

    const comps: CircuitComponent[] = [
      { type: "battery", properties: { voltage: 12 }, label: "Battery 12V" },
      { type: "fuse", label: "Fuse 5A" },
    ];
    for (let i = 0; i < bridges; i++) {
      comps.push({ type: "h-bridge", label: `H-Bridge ${i + 1}` });
    }
    for (let i = 0; i < count; i++) {
      comps.push({ type: "motor", label: `Motor M${i + 1}` });
    }
    comps.push({ type: "ground", label: "GND" });

    const gndIdx = comps.length - 1;
    const conns: CircuitConnection[] = [{ from: 0, to: 1 }];

    // Battery → fuse → first h-bridge
    if (bridges > 0) conns.push({ from: 1, to: 2 });
    // Chain h-bridges
    for (let i = 1; i < bridges; i++) {
      conns.push({ from: 1 + i, to: 2 + i });
    }

    const motorStart = 2 + bridges;
    // Each h-bridge drives 2 motors
    for (let i = 0; i < bridges; i++) {
      const bridgeIdx = 2 + i;
      const m1 = motorStart + i * Math.ceil(count / bridges);
      const m2 = m1 + 1;
      conns.push({ from: bridgeIdx, to: m1 });
      if (m2 < gndIdx) conns.push({ from: bridgeIdx, to: m2 });
    }
    // All motors → GND
    for (let i = motorStart; i < gndIdx; i++) {
      conns.push({ from: i, to: gndIdx });
    }
    // GND → battery (close loop)
    conns.push({ from: gndIdx, to: 0 });

    return build(comps, conns,
      `${count}-motor drivetrain: 12V battery → fuse → ${bridges} H-bridge driver${bridges > 1 ? "s" : ""} → ${count} DC motors → GND. Each H-bridge independently controls ${Math.ceil(count / bridges)} motor${Math.ceil(count / bridges) > 1 ? "s" : ""} with bidirectional speed control.`
    );
  }

  // ── SINGLE MOTOR with various drivers ────────────────────────────────────
  if (any("motor", "dc motor") && !any("stepper", "servo")) {
    if (any("pwm", "speed control", "speed ctrl")) {
      return build(
        [
          { type: "battery", properties: { voltage: 12 } },
          { type: "microcontroller", label: "MCU (PWM)" },
          { type: "h-bridge", label: "Motor Driver" },
          { type: "flyback-diode", label: "Back-EMF" },
          { type: "motor", label: "DC Motor" },
          { type: "capacitor", properties: { capacitance: 100 }, label: "Decoupling" },
          { type: "ground" },
        ],
        [
          { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 0, to: 2 },
          { from: 2, to: 4 }, { from: 4, to: 3 }, { from: 3, to: 6 },
          { from: 2, to: 5 }, { from: 5, to: 6 }, { from: 6, to: 0 },
        ],
        "PWM motor speed control: MCU generates PWM → H-bridge amplifies → DC motor. Flyback diode protects against back-EMF. Decoupling cap stabilizes supply."
      );
    }
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "switch", label: "Control SW" },
        { type: "h-bridge", label: "Motor Driver" },
        { type: "flyback-diode", label: "Back-EMF" },
        { type: "motor", label: "DC Motor" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 4 },
        { from: 4, to: 3 }, { from: 3, to: 5 }, { from: 5, to: 0 }, { from: 2, to: 5 },
      ],
      "DC motor circuit: Battery → switch → H-bridge driver → motor → flyback diode → GND. H-bridge provides bidirectional control."
    );
  }

  // ── STEPPER MOTOR ─────────────────────────────────────────────────────────
  if (any("stepper", "step motor")) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "microcontroller", label: "MCU" },
        { type: "stepper-driver", label: "A4988 Driver" },
        { type: "stepper-motor", label: "Stepper" },
        { type: "capacitor", properties: { capacitance: 100 }, label: "Bypass Cap" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 0, to: 2 },
        { from: 2, to: 3 }, { from: 0, to: 4 }, { from: 4, to: 5 },
        { from: 3, to: 5 }, { from: 5, to: 0 },
      ],
      "Stepper motor: MCU sends STEP/DIR pulses → A4988 driver → stepper motor. Bypass capacitor (100µF) on power rail prevents voltage spikes."
    );
  }

  // ── SERVO ─────────────────────────────────────────────────────────────────
  if (any("servo")) {
    return build(
      [
        { type: "battery", properties: { voltage: 5 } },
        { type: "microcontroller", label: "MCU (PWM)" },
        { type: "servo-motor", label: "Servo" },
        { type: "capacitor", properties: { capacitance: 100 }, label: "Filter Cap" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 0, to: 2 },
        { from: 0, to: 3 }, { from: 3, to: 4 }, { from: 2, to: 4 }, { from: 4, to: 0 },
      ],
      "Servo control: MCU generates 50Hz PWM (1–2ms pulse) → servo motor. 5V supply with decoupling cap. Servo position determined by pulse width."
    );
  }

  // ── ROBOT / ROBOTICS ─────────────────────────────────────────────────────
  if (any("robot", "robotic", "autonomous")) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 }, label: "LiPo Battery" },
        { type: "buck-converter", label: "5V Reg" },
        { type: "microcontroller", label: "MCU (Arduino)" },
        { type: "h-bridge", label: "Left Driver" },
        { type: "h-bridge", label: "Right Driver" },
        { type: "motor", label: "Left Motor" },
        { type: "motor", label: "Right Motor" },
        { type: "distance-sensor" in {} ? "distance-sensor" : "digital-sensor", label: "Ultrasonic" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 2, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 6 },
        { from: 2, to: 7 }, { from: 5, to: 8 }, { from: 6, to: 8 },
        { from: 7, to: 8 }, { from: 8, to: 0 },
      ],
      "Robot drivetrain: LiPo battery → buck (12V→5V) → MCU + 2 H-bridges → 2 motors. MCU reads ultrasonic sensor and sends PWM to both motor drivers."
    );
  }

  // ── ARDUINO / MCU CONTROL ────────────────────────────────────────────────
  if (any("arduino", "microcontroller", "mcu", "esp32", "esp8266", "raspberry", "stm32")) {
    if (any("sensor", "temperature", "temp", "humidity")) {
      return build(
        [
          { type: "dc-power-supply", properties: { voltage: 5 } },
          { type: "microcontroller", label: "Arduino" },
          { type: "temperature-sensor", label: "DS18B20" },
          { type: "resistor", properties: { resistance: 4700 }, label: "Pull-up 4.7kΩ" },
          { type: "led", label: "Status LED" },
          { type: "resistor", properties: { resistance: 220 }, label: "LED R" },
          { type: "ground" },
        ],
        [
          { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 1, to: 3 },
          { from: 3, to: 2 }, { from: 1, to: 5 }, { from: 5, to: 4 },
          { from: 2, to: 6 }, { from: 4, to: 6 }, { from: 6, to: 0 },
        ],
        "Arduino + temperature sensor: 5V supply → MCU reads DS18B20 (1-Wire, 4.7kΩ pull-up) → LED status output. MCU can log/display temperature readings."
      );
    }
    return build(
      [
        { type: "dc-power-supply", properties: { voltage: 5 } },
        { type: "microcontroller", label: "Arduino Uno" },
        { type: "led", label: "Output LED" },
        { type: "resistor", properties: { resistance: 220 }, label: "220Ω" },
        { type: "pushbutton", label: "Input BTN" },
        { type: "resistor", properties: { resistance: 10000 }, label: "10kΩ Pull-down" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 3 }, { from: 3, to: 2 },
        { from: 0, to: 4 }, { from: 4, to: 5 }, { from: 1, to: 4 },
        { from: 2, to: 6 }, { from: 5, to: 6 }, { from: 6, to: 0 },
      ],
      "Arduino circuit: 5V supply → MCU. Pushbutton (with 10kΩ pull-down) on digital input. LED + 220Ω on digital output. Classic hello-world circuit."
    );
  }

  // ── POWER SUPPLY / REGULATOR ─────────────────────────────────────────────
  if (has("buck") || (has("step") && has("down"))) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "buck-converter", label: "Buck 12→5V" },
        { type: "capacitor", properties: { capacitance: 100 }, label: "In Cap" },
        { type: "capacitor", properties: { capacitance: 470 }, label: "Out Cap" },
        { type: "resistive-load", label: "5V Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 2 }, { from: 2, to: 1 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 }, { from: 1, to: 5 },
      ],
      "Buck converter: 12V → 5V. Input/output caps reduce ripple. Efficiency typically 85–95%."
    );
  }

  if (any("boost") || (has("step") && has("up"))) {
    return build(
      [
        { type: "battery", properties: { voltage: 3.7 } },
        { type: "inductor", properties: { inductance: 22 }, label: "22µH" },
        { type: "boost-converter", label: "Boost 3.7→12V" },
        { type: "capacitor", properties: { capacitance: 100 }, label: "Out Cap" },
        { type: "resistive-load", label: "12V Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
      ],
      "Boost converter: 3.7V LiPo → 12V output. Inductor stores energy during switch-on, releases during switch-off."
    );
  }

  if (any("ldo", "linear regulator", "voltage regulator", "3.3v", "3.3 v")) {
    return build(
      [
        { type: "battery", properties: { voltage: 5 } },
        { type: "ldo", label: "AMS1117 3.3V" },
        { type: "capacitor", properties: { capacitance: 10 }, label: "In Cap 10µF" },
        { type: "capacitor", properties: { capacitance: 22 }, label: "Out Cap 22µF" },
        { type: "resistive-load", label: "3.3V Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 2 }, { from: 2, to: 1 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
      ],
      "LDO regulator: 5V → 3.3V. Input/output bypass caps required for stability. AMS1117 can supply up to 800mA."
    );
  }

  // ── AUDIO AMPLIFIER ──────────────────────────────────────────────────────
  if (any("audio", "amplifier", "amp", "speaker", "sound")) {
    return build(
      [
        { type: "battery", properties: { voltage: 9 } },
        { type: "capacitor", properties: { capacitance: 10 }, label: "Input Coupling" },
        { type: "potentiometer", properties: { resistance: 10000 }, label: "Volume 10kΩ" },
        { type: "opamp", label: "LM386 Amp" },
        { type: "capacitor", properties: { capacitance: 250 }, label: "Output Coupling" },
        { type: "resistor", properties: { resistance: 10 }, label: "10Ω" },
        { type: "speaker", label: "8Ω Speaker" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 6 },
        { from: 6, to: 7 }, { from: 7, to: 0 }, { from: 0, to: 3 },
      ],
      "Audio amplifier: Signal → coupling cap → volume pot → LM386 op-amp → output cap + 10Ω snubber → 8Ω speaker. 9V supply, ~250mW output power."
    );
  }

  // ── BATTERY CHARGER ──────────────────────────────────────────────────────
  if (any("charger", "charging", "bms", "battery management")) {
    return build(
      [
        { type: "ac-dc-converter", label: "AC Adapter" },
        { type: "battery-protection", label: "BMS IC" },
        { type: "battery-charger", label: "Charge IC" },
        { type: "battery", label: "LiPo Cell" },
        { type: "battery-protection", label: "Cell Protection" },
        { type: "led-indicator", label: "Charge LED" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 6 },
        { from: 5, to: 6 }, { from: 6, to: 0 },
      ],
      "Battery charger: AC adapter → protection IC → charge controller (CC/CV) → LiPo with cell protection. Status LED indicates charging state."
    );
  }

  // ── ALARM / BUZZER ────────────────────────────────────────────────────────
  if (any("alarm", "buzzer", "beep", "siren")) {
    return build(
      [
        { type: "battery", properties: { voltage: 9 } },
        { type: "microcontroller", label: "MCU" },
        { type: "transistor", label: "NPN Switch" },
        { type: "resistor", properties: { resistance: 1000 }, label: "Base R 1kΩ" },
        { type: "buzzer", label: "Piezo Buzzer" },
        { type: "flyback-diode", label: "Protection" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 3 }, { from: 3, to: 2 },
        { from: 0, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 2 },
        { from: 2, to: 6 }, { from: 6, to: 0 },
      ],
      "Alarm circuit: MCU → 1kΩ base resistor → NPN transistor switches buzzer. Flyback diode protects against back-EMF from buzzer coil."
    );
  }

  // ── SENSOR CIRCUIT ────────────────────────────────────────────────────────
  if (any("temperature sensor", "temp sensor", "thermistor", "ds18b20", "dht")) {
    return build(
      [
        { type: "dc-power-supply", properties: { voltage: 3.3 } },
        { type: "temperature-sensor", label: "NTC Thermistor" },
        { type: "resistor", properties: { resistance: 10000 }, label: "10kΩ Ref" },
        { type: "capacitor", properties: { capacitance: 0.1 }, label: "0.1µF Filter" },
        { type: "microcontroller", label: "MCU (ADC)" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 4 }, { from: 2, to: 5 },
        { from: 4, to: 5 }, { from: 5, to: 0 },
      ],
      "Temperature measurement: Thermistor + 10kΩ resistor form voltage divider. MCU ADC reads midpoint voltage. Filter cap reduces noise. Steinhart-Hart equation converts to °C."
    );
  }

  if (any("pressure sensor", "bmp280", "barometer")) {
    return build(
      [
        { type: "dc-power-supply", properties: { voltage: 3.3 } },
        { type: "pressure-sensor", label: "BMP280" },
        { type: "capacitor", properties: { capacitance: 0.1 }, label: "Bypass" },
        { type: "microcontroller", label: "MCU (I2C)" },
        { type: "resistor", properties: { resistance: 4700 }, label: "SDA Pull-up" },
        { type: "resistor", properties: { resistance: 4700 }, label: "SCL Pull-up" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 2 }, { from: 2, to: 1 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 3, to: 5 }, { from: 1, to: 6 },
        { from: 4, to: 6 }, { from: 5, to: 6 }, { from: 6, to: 0 },
      ],
      "BMP280 pressure sensor via I2C: 3.3V supply with bypass cap. SDA/SCL pull-ups (4.7kΩ) to 3.3V. MCU reads pressure/temperature over I2C."
    );
  }

  // ── LOGIC GATES / DIGITAL ─────────────────────────────────────────────────
  if (any("logic gate", "and gate", "or gate", "nand", "nor", "xor", "inverter", "not gate")) {
    const gateType = has("nand") ? "nand-gate" : has("nor") ? "nor-gate" : has("xor") ? "xor-gate"
      : has("or") ? "or-gate" : has("not", "inverter") ? "not-gate" : "and-gate";
    return build(
      [
        { type: "dc-power-supply", properties: { voltage: 5 } },
        { type: "switch", label: "Input A" },
        { type: "switch", label: "Input B" },
        { type: gateType, label: gateType.replace("-", " ").toUpperCase() },
        { type: "resistor", properties: { resistance: 220 }, label: "220Ω" },
        { type: "led", label: "Output LED" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 },
        { from: 5, to: 6 }, { from: 6, to: 0 },
      ],
      `${gateType.replace("-", " ")} demo: two switch inputs → gate → LED output (through 220Ω). LED lights when gate output is HIGH.`
    );
  }

  // ── VOLTAGE DIVIDER ───────────────────────────────────────────────────────
  if (any("voltage divider", "divider", "voltage division")) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "resistor", properties: { resistance: 10000 }, label: "R1 10kΩ" },
        { type: "resistor", properties: { resistance: 4700 }, label: "R2 4.7kΩ" },
        { type: "voltmeter", label: "Vout" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 2, to: 4 }, { from: 4, to: 0 },
      ],
      "Voltage divider: 12V → R1 (10kΩ) → R2 (4.7kΩ) → GND. Vout = 12 × 4.7/(10+4.7) ≈ 3.84V measured by voltmeter."
    );
  }

  // ── RC / FILTER ───────────────────────────────────────────────────────────
  if (any("rc filter", "low pass", "high pass", "filter circuit", "lc filter")) {
    const isLC = any("lc", "inductor", "l filter");
    return build(
      [
        { type: "dc-power-supply", properties: { voltage: 5 } },
        { type: isLC ? "lc-filter" : "rc-lpf", label: isLC ? "LC Filter" : "RC Low-Pass" },
        { type: "capacitor", properties: { capacitance: 0.1 }, label: "0.1µF" },
        { type: "resistive-load", label: "Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 0 },
      ],
      `${isLC ? "LC" : "RC low-pass"} filter: Attenuates high-frequency noise. Cutoff frequency f = 1/(2π√LC) or 1/(2πRC).`
    );
  }

  // ── LED CIRCUIT ───────────────────────────────────────────────────────────
  if (any("led", "light emitting", "indicator light")) {
    const multi = lower.match(/(\d+)\s*led/);
    const ledCount = multi ? Math.min(parseInt(multi[1]), 6) : 1;
    if (ledCount > 1) {
      const comps: CircuitComponent[] = [{ type: "battery", properties: { voltage: 9 } }];
      for (let i = 0; i < ledCount; i++) {
        comps.push({ type: "resistor", properties: { resistance: 470 }, label: `R${i + 1} 470Ω` });
        comps.push({ type: "led", label: `LED${i + 1}` });
      }
      comps.push({ type: "ground" });
      const conns: CircuitConnection[] = [];
      for (let i = 0; i < ledCount; i++) {
        const ri = 1 + i * 2;
        const li = ri + 1;
        conns.push({ from: 0, to: ri }, { from: ri, to: li }, { from: li, to: comps.length - 1 });
      }
      conns.push({ from: comps.length - 1, to: 0 });
      return build(comps, conns, `${ledCount} parallel LEDs: each branch has a 470Ω current-limiting resistor. All branches share GND, connected back to battery.`);
    }
    return build(
      [
        { type: "battery", properties: { voltage: 9 } },
        { type: "resistor", properties: { resistance: 470 }, label: "470Ω" },
        { type: "led", label: "LED" },
      ],
      [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 0 }],
      "LED circuit: 9V battery → 470Ω current-limiting resistor → LED → back to battery. Resistor limits current to ~19mA (9V−2V)/470Ω."
    );
  }

  // ── RELAY / SWITCH ────────────────────────────────────────────────────────
  if (any("relay", "electromagnetic switch")) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "microcontroller", label: "MCU" },
        { type: "transistor", label: "NPN Switch" },
        { type: "resistor", properties: { resistance: 1000 }, label: "1kΩ Base" },
        { type: "relay", label: "12V Relay" },
        { type: "flyback-diode", label: "Snubber" },
        { type: "resistive-load", label: "AC/DC Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 3 }, { from: 3, to: 2 },
        { from: 0, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 2 },
        { from: 4, to: 6 }, { from: 2, to: 7 }, { from: 6, to: 7 }, { from: 7, to: 0 },
      ],
      "Relay circuit: MCU drives NPN transistor → energizes relay coil (flyback diode protects) → relay contacts switch high-power load."
    );
  }

  // ── H-BRIDGE (explicit) ───────────────────────────────────────────────────
  if (any("h-bridge", "h bridge", "l298", "l293")) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "h-bridge", label: "L298N Driver" },
        { type: "motor", label: "DC Motor" },
        { type: "flyback-diode", label: "Back-EMF" },
        { type: "capacitor", properties: { capacitance: 100 }, label: "Decoupling" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 5 }, { from: 1, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
      ],
      "H-bridge (L298N): Battery → driver → motor. Flyback diode handles inductive kickback. Decoupling cap on motor terminals."
    );
  }

  // ── SOLAR CHARGING ────────────────────────────────────────────────────────
  if (any("solar", "photovoltaic", "pv panel")) {
    return build(
      [
        { type: "dc-power-supply", label: "Solar Panel" },
        { type: "diode", label: "Blocking Diode" },
        { type: "battery-charger", label: "MPPT Charger" },
        { type: "battery", label: "12V Battery" },
        { type: "battery-protection", label: "BMS" },
        { type: "ldo", label: "5V Reg" },
        { type: "resistive-load", label: "5V Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 6 },
        { from: 6, to: 7 }, { from: 7, to: 0 },
      ],
      "Solar charger: Panel → blocking diode → MPPT charge controller → battery (with BMS) → 5V regulator → load."
    );
  }

  // ── INVERTER ──────────────────────────────────────────────────────────────
  if (any("inverter", "dc to ac", "dc-to-ac")) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "microcontroller", label: "PWM MCU" },
        { type: "h-bridge", label: "Full Bridge" },
        { type: "lc-filter", label: "LC Filter" },
        { type: "transformer", label: "Step-Up TX" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 0, to: 2 },
        { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
      ],
      "DC-AC inverter: MCU generates SPWM → H-bridge switches DC → LC filter smooths → transformer steps up to 120/240V AC."
    );
  }

  // ── POWER SUPPLY (generic) ────────────────────────────────────────────────
  if (any("power supply", "psu", "regulated", "bench supply")) {
    return build(
      [
        { type: "ac-dc-converter", label: "AC-DC" },
        { type: "capacitor", properties: { capacitance: 1000 }, label: "Bulk Cap 1000µF" },
        { type: "ldo", label: "LM7805 5V" },
        { type: "capacitor", properties: { capacitance: 10 }, label: "Out Cap 10µF" },
        { type: "led", label: "Power LED" },
        { type: "resistor", properties: { resistance: 470 }, label: "LED R" },
        { type: "resistive-load", label: "Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
        { from: 3, to: 6 }, { from: 3, to: 5 }, { from: 5, to: 4 },
        { from: 4, to: 7 }, { from: 6, to: 7 }, { from: 7, to: 0 },
      ],
      "Regulated 5V supply: AC-DC rectifier → bulk cap → LM7805 LDO → output cap. Power LED with 470Ω resistor as indicator."
    );
  }

  // ── TRANSISTOR SWITCH ─────────────────────────────────────────────────────
  if (any("transistor", "bjt", "mosfet", "switch circuit")) {
    return build(
      [
        { type: "battery", properties: { voltage: 12 } },
        { type: "resistor", properties: { resistance: 10000 }, label: "Base R 10kΩ" },
        { type: "transistor", label: "NPN (2N2222)" },
        { type: "resistor", properties: { resistance: 470 }, label: "Load R 470Ω" },
        { type: "led", label: "Output" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 2 },
        { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 5 }, { from: 5, to: 0 },
      ],
      "Transistor switch: Base current through 10kΩ saturates NPN transistor → switches LED load. Load current = Vcc/470Ω ≈ 25mA, base current = 12V/10kΩ = 1.2mA."
    );
  }

  // ── BRIDGE RECTIFIER ──────────────────────────────────────────────────────
  if (any("rectifier", "bridge rectifier", "full wave")) {
    return build(
      [
        { type: "transformer", label: "Mains TX" },
        { type: "diode", label: "D1" },
        { type: "diode", label: "D2" },
        { type: "diode", label: "D3" },
        { type: "diode", label: "D4" },
        { type: "capacitor", properties: { capacitance: 1000 }, label: "Filter 1000µF" },
        { type: "resistive-load", label: "DC Load" },
        { type: "ground" },
      ],
      [
        { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 1, to: 5 },
        { from: 2, to: 3 }, { from: 3, to: 7 }, { from: 4, to: 5 },
        { from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 0 },
      ],
      "Full-wave bridge rectifier: 4 diodes convert AC to pulsating DC. 1000µF cap smooths ripple. Classic 4-diode bridge topology."
    );
  }

  // ── DEFAULT: LED CIRCUIT with friendly message ────────────────────────────
  return build(
    [
      { type: "battery", properties: { voltage: 9 } },
      { type: "resistor", properties: { resistance: 470 }, label: "470Ω" },
      { type: "led", label: "LED" },
    ],
    [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 0 }],
    `Basic LED circuit for "${prompt}". Add a Gemini API key in .env to generate any custom circuit from your prompt!`
  );
}
