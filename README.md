# Amperon v2 — AI-Native Circuit Design Platform

> **"Cursor for circuits"** — describe a circuit in plain English, get back a
> validated schematic, HDL representation, and KiCad-ready file.

---

## What it does

You type:
```
Design a 12V to 5V buck converter with overcurrent protection
```

Amperon returns:
- A **validated circuit** (component list + netlist)
- A **Verilog-inspired HDL** representation
- A **.kicad_sch** file ready to open in KiCad 8
- A **visual canvas** rendered in the browser

---

## Architecture

```
User Prompt
    │
    ▼
┌──────────────┐
│  Agent Layer │  ← Gemini parses natural language → structured intent
│  (LLM only)  │     { intent, parameters, constraints }
└──────┬───────┘
       │ AgentIntent (JSON)
       ▼
┌──────────────────┐
│  Circuit Engine  │  ← DETERMINISTIC — no LLM. Builds valid circuits.
│  (source of      │     Templates: buck, LED, divider…
│   truth)         │     Electrical rule checks
└──────┬───────────┘
       │ Circuit (schema)
       ▼
┌──────────────┐
│  HDL Layer   │  ← Canonical intermediate representation (Verilog-like)
└──────┬───────┘
       │
       ├──────────────────────────────────┐
       ▼                                  ▼
┌─────────────────┐             ┌──────────────────┐
│  KiCad          │             │  Frontend JSON   │
│  Translator     │             │  Translator      │
│  (.kicad_sch)   │             │  (React canvas)  │
└─────────────────┘             └──────────────────┘
```

**Non-negotiable rule:** The LLM **never** writes circuit files. It only parses
intent. All correctness comes from the deterministic Circuit Engine.

---

## Monorepo Structure

```
amperon/
├── apps/
│   ├── web/                  # React frontend (Vite + TypeScript)
│   ├── api/                  # Express API server
│   └── kicad-plugin/         # KiCad 8 Python Action Plugin
│
├── core/
│   ├── schema/               # Shared types + Zod validation
│   ├── circuit/              # Deterministic circuit engine + templates
│   ├── hdl/                  # HDL generator/parser
│   ├── agent/                # Gemini intent parser + local fallback
│   └── mapping/              # KiCad symbol/footprint registry
│
├── translators/
│   ├── kicad/                # Circuit → .kicad_sch
│   ├── json/                 # Circuit → frontend render format
│   └── spice/                # Circuit → SPICE (future)
│
└── infra/
    ├── config/
    └── db/
```

---

## Quick Start

### 1. Clone & install

```bash
git clone <repo>
cd amperon
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env — add your GEMINI_API_KEY (optional; local fallback works without it)
```

### 3. Run

```bash
npm run dev          # starts both API (port 3001) and web (port 3000)
```

Or individually:
```bash
npm run dev:api      # API server only
npm run dev:web      # Web frontend only
```

Open [http://localhost:3000](http://localhost:3000)

---

## API Reference

All endpoints live at `http://localhost:3001/api`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/circuit/generate` | Full pipeline: prompt → circuit + all outputs |
| `POST` | `/circuit/from-intent` | Build from pre-parsed `AgentIntent` |
| `POST` | `/circuit/validate` | Validate a circuit schema |
| `GET`  | `/circuit/templates` | List available circuit templates |
| `POST` | `/circuit/export/kicad` | Export circuit → `.kicad_sch` file download |
| `POST` | `/circuit/hdl` | Generate HDL from a circuit |
| `POST` | `/bridge/push` | Frontend → push circuit for KiCad pickup |
| `GET`  | `/bridge/pull` | KiCad plugin → pull latest circuit |
| `GET`  | `/bridge/pull/kicad` | Pull raw `.kicad_sch` content |
| `GET`  | `/bridge/status` | Check if a circuit is waiting |
| `GET`  | `/health` | Health check |

### Generate example

```bash
curl -X POST http://localhost:3001/api/circuit/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt": "12V to 5V buck converter with overcurrent protection"}'
```

Response shape:
```json
{
  "intent":  { "intent": "buck_converter", "parameters": {...}, "constraints": [...] },
  "circuit": { "id": "...", "metadata": {...}, "components": [...], "nets": [...] },
  "validation": { "valid": true, "errors": [] },
  "hdl": "module buck_converter (...) ... endmodule",
  "kicadSchematic": "(kicad_sch ...)",
  "renderData": { "nodes": [...], "wires": [...], "bounds": {...} }
}
```

---

## Supported Circuits (MVP)

| Circuit | Intent string | Key parameters |
|---------|---------------|----------------|
| LED Circuit | `led_circuit` | `supply_voltage`, `led_color`, `led_current` |
| Voltage Divider | `voltage_divider` | `input_voltage`, `output_voltage` |
| Buck Converter | `buck_converter` | `input_voltage`, `output_voltage`, `output_current` |

> Constraints: `overcurrent_protection`, `low_noise`

---

## Core Schema

The `Circuit` type is the contract between all systems:

```typescript
interface Circuit {
  id: string;
  metadata: CircuitMetadata;
  components: Component[];  // Each has id, type, designator, value, pins
  nets: Net[];              // Each net connects 2+ component pins
}
```

**Validation** runs two passes:
1. **Structural** — Zod schema check
2. **Electrical** — dangling pins, duplicate IDs, single-pin nets, floating power pins

---

## KiCad Plugin

See [`apps/kicad-plugin/README.md`](apps/kicad-plugin/README.md) for full
install instructions.

**Workflow:**
1. Open Amperon web UI, generate a circuit
2. Click **"Apply to KiCad"** in the toolbar
3. In KiCad, open **Tools → External Plugins → Amperon**
4. Click **"Load Circuit into KiCad"**

The plugin polls the bridge API (`/api/bridge`) and lights up when a circuit is ready.

---

## HDL Example

```verilog
// ======================================================================
// Buck Converter
// 12V to 5V buck converter @ 1A
// Generated by Amperon Circuit Engine
// ======================================================================

module buck_converter (
  input VIN,
  input GND
);

  wire SW;
  wire VOUT;

  nmos M1 (.gate(UNCONNECTED), .drain(VIN), .source(SW));
  diode D1 (.anode(GND), .cathode(SW));
  inductor #(.value(16.00uH)) L1 (.in(SW), .out(VOUT));
  capacitor #(.value(8.33uF)) C1 (.pos(VOUT), .neg(GND));
  resistor #(.value(50.00mΩ)) R1 (.1(VOUT), .2(VOUT));

endmodule
```

---

## Adding a New Circuit Template

1. Create `core/circuit/src/templates/my-circuit.ts`
2. Export a `buildMyCircuit(intent: AgentIntent): Circuit` function using `CircuitBuilder`
3. Register it in `core/circuit/src/engine.ts` templateRegistry
4. Update `core/agent/src/intent-parser.ts` local parser keyword detection

No changes needed in the API, frontend, or translators — everything flows through the schema.

---

## Roadmap

- [ ] Circuit optimization (component selection from real BOM databases)
- [ ] SPICE netlist export + simulation
- [ ] Auto-layout engine (proper KiCad wire routing)
- [ ] More templates: LDO, boost converter, op-amp filters, H-bridge
- [ ] Real-time editing (prompt refinement like Cursor)
- [ ] BOM cost analysis
- [ ] Circuit debugging assistant

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, CSS Modules |
| API | Node.js, Express 5, TypeScript |
| AI | Google Gemini 2.0 Flash |
| Schema | TypeScript, Zod |
| KiCad Plugin | Python 3, wxPython, pcbnew API |
| Monorepo | npm workspaces |

---

## Environment Variables

```env
GEMINI_API_KEY=your_key_here   # Optional — local fallback works without it
PORT=3001                       # API server port
BRIDGE_PORT=3002                # (reserved for future standalone bridge)
```

---

## License

MIT
