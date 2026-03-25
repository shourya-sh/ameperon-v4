// =============================================================================
// Amperon Core Schema — The single source of truth for all circuit data.
// Every system (engine, HDL, translators, frontend) consumes these types.
// =============================================================================

// ---------------------------------------------------------------------------
// Component types
// ---------------------------------------------------------------------------

export type ComponentType =
  | "resistor"
  | "capacitor"
  | "inductor"
  | "diode"
  | "led"
  | "mosfet_n"
  | "mosfet_p"
  | "bjt_npn"
  | "bjt_pnp"
  | "op_amp"
  | "voltage_regulator"
  | "ic"
  | "connector"
  | "ground"
  | "power_supply";

export type PinDirection = "input" | "output" | "bidirectional" | "passive" | "power";

export interface Pin {
  id: string;
  name: string;
  direction: PinDirection;
  netId: string | null; // null = unconnected
}

export interface ComponentValue {
  nominal: number;
  unit: string;       // "Ω", "F", "H", "V", "A"
  tolerance?: number;  // percentage
  rating?: string;     // e.g. "50V", "0.5W"
}

export interface Component {
  id: string;
  type: ComponentType;
  designator: string;    // R1, C1, U1 …
  value?: ComponentValue;
  partNumber?: string;   // manufacturer part number
  footprint?: string;    // KiCad footprint string
  symbol?: string;       // KiCad symbol string
  pins: Pin[];
  metadata: Record<string, string>;
  position?: { x: number; y: number };   // layout hint
  rotation?: number;                      // degrees
}

// ---------------------------------------------------------------------------
// Net (electrical connection between pins)
// ---------------------------------------------------------------------------

export interface Net {
  id: string;
  name: string;            // e.g. "VIN", "GND", "SW_NODE"
  pins: { componentId: string; pinId: string }[];
}

// ---------------------------------------------------------------------------
// Circuit — top-level container
// ---------------------------------------------------------------------------

export type CircuitCategory =
  | "power_supply"
  | "amplifier"
  | "filter"
  | "digital"
  | "mixed_signal"
  | "passive"
  | "custom";

export interface CircuitMetadata {
  name: string;
  description: string;
  category: CircuitCategory;
  tags: string[];
  createdAt: string;       // ISO 8601
  version: string;
}

export interface Circuit {
  id: string;
  metadata: CircuitMetadata;
  components: Component[];
  nets: Net[];
}

// ---------------------------------------------------------------------------
// Agent intent — output of LLM parsing, input to circuit engine
// ---------------------------------------------------------------------------

export interface AgentIntent {
  intent: string;                          // e.g. "buck_converter"
  parameters: Record<string, number | string>;
  constraints: string[];
  rawPrompt: string;
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

export interface ValidationError {
  code: string;
  message: string;
  componentId?: string;
  netId?: string;
  severity: "error" | "warning";
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}
