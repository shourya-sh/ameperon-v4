// =============================================================================
// Circuit API Routes — graph-based, works with any prompt
// =============================================================================

import { Router } from "express";
import { parseCircuitFromPrompt, parseCircuitLocal } from "@amperon/agent";

export const circuitRoutes = Router();

// ---------------------------------------------------------------------------
// POST /api/circuit/generate — prompt → circuit graph
// ---------------------------------------------------------------------------

circuitRoutes.post("/generate", async (req, res) => {
  try {
    const { prompt, history } = req.body;
    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "Missing 'prompt' in request body" });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    let result;

    if (apiKey && apiKey !== "your_gemini_api_key_here") {
      try {
        result = await parseCircuitFromPrompt(prompt, apiKey, history);
      } catch (err) {
        console.warn("Gemini failed, using local fallback:", err);
        result = parseCircuitLocal(prompt);
      }
    } else {
      result = parseCircuitLocal(prompt);
    }

    res.json(result);
  } catch (err: any) {
    console.error("Circuit generation error:", err);
    res.status(500).json({ error: err.message ?? "Internal server error" });
  }
});

// ---------------------------------------------------------------------------
// GET /api/circuit/components — list all supported component types
// ---------------------------------------------------------------------------

circuitRoutes.get("/components", (_req, res) => {
  res.json({ components: COMPONENT_LIST });
});

// ---------------------------------------------------------------------------
// Component catalogue (used by the sidebar)
// ---------------------------------------------------------------------------

const COMPONENT_LIST = [
  // Power
  { type: "battery",            name: "Battery",            category: "power",    connections: 2 },
  { type: "dc-power-supply",    name: "DC Power Supply",    category: "power",    connections: 2 },
  { type: "ac-dc-converter",    name: "AC-DC Converter",    category: "power",    connections: 4 },
  { type: "buck-converter",     name: "Buck Converter",     category: "power",    connections: 4 },
  { type: "boost-converter",    name: "Boost Converter",    category: "power",    connections: 4 },
  { type: "buck-boost-converter",name:"Buck-Boost",         category: "power",    connections: 4 },
  { type: "ldo",                name: "LDO Regulator",      category: "power",    connections: 3 },
  { type: "ground",             name: "Ground",             category: "power",    connections: 1 },
  // Passive
  { type: "resistor",           name: "Resistor",           category: "passive",  connections: 2 },
  { type: "capacitor",          name: "Capacitor",          category: "passive",  connections: 2 },
  { type: "inductor",           name: "Inductor",           category: "passive",  connections: 2 },
  { type: "potentiometer",      name: "Potentiometer",      category: "passive",  connections: 3 },
  { type: "fuse",               name: "Fuse",               category: "passive",  connections: 2 },
  // Switches
  { type: "switch",             name: "Switch",             category: "switch",   connections: 2 },
  { type: "pushbutton",         name: "Push Button",        category: "switch",   connections: 2 },
  { type: "relay",              name: "Relay",              category: "switch",   connections: 3 },
  { type: "e-stop",             name: "E-Stop",             category: "switch",   connections: 2 },
  // Output
  { type: "led",                name: "LED",                category: "output",   connections: 2 },
  { type: "motor",              name: "DC Motor",           category: "output",   connections: 2 },
  { type: "buzzer",             name: "Buzzer",             category: "output",   connections: 2 },
  { type: "speaker",            name: "Speaker",            category: "output",   connections: 2 },
  { type: "lightbulb",          name: "Light Bulb",         category: "output",   connections: 2 },
  // Drivers
  { type: "h-bridge",           name: "H-Bridge",           category: "driver",   connections: 4 },
  { type: "stepper-driver",     name: "Stepper Driver",     category: "driver",   connections: 4 },
  { type: "solenoid-driver",    name: "Solenoid Driver",    category: "driver",   connections: 2 },
  // Analog
  { type: "opamp",              name: "Op-Amp",             category: "analog",   connections: 5 },
  { type: "comparator",         name: "Comparator",         category: "analog",   connections: 3 },
  { type: "transistor",         name: "Transistor",         category: "analog",   connections: 3 },
  // Digital
  { type: "microcontroller",    name: "Microcontroller",    category: "digital",  connections: 8 },
  { type: "and-gate",           name: "AND Gate",           category: "digital",  connections: 3 },
  { type: "or-gate",            name: "OR Gate",            category: "digital",  connections: 3 },
  { type: "not-gate",           name: "NOT Gate",           category: "digital",  connections: 2 },
  // Sensors
  { type: "temperature-sensor", name: "Temp Sensor",        category: "sensor",   connections: 3 },
  { type: "pressure-sensor",    name: "Pressure Sensor",    category: "sensor",   connections: 3 },
  { type: "current-sensor",     name: "Current Sensor",     category: "sensor",   connections: 2 },
  // Protection
  { type: "diode",              name: "Diode",              category: "protection",connections: 2 },
  { type: "flyback-diode",      name: "Flyback Diode",      category: "protection",connections: 2 },
  { type: "tvs-diode",          name: "TVS Diode",          category: "protection",connections: 2 },
  // Measurement
  { type: "voltmeter",          name: "Voltmeter",          category: "measurement",connections: 2 },
  { type: "ammeter",            name: "Ammeter",            category: "measurement",connections: 2 },
];
