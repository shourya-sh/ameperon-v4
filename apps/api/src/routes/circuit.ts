// =============================================================================
// Circuit API Routes
// =============================================================================

import { Router } from "express";
import type { AgentIntent } from "@amperon/schema";
import { validateCircuit } from "@amperon/schema";
import { buildCircuit, getAvailableTemplates } from "@amperon/circuit";
import { generateHDL } from "@amperon/hdl";
import { parseIntent, parseIntentLocal } from "@amperon/agent";
import { generateKicadSchematic } from "@amperon/translator-kicad";
import { toRenderCircuit } from "@amperon/translator-json";

export const circuitRoutes = Router();

// ---------------------------------------------------------------------------
// POST /api/circuit/generate — full pipeline: prompt → circuit → all outputs
// ---------------------------------------------------------------------------

circuitRoutes.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "Missing 'prompt' in request body" });
      return;
    }

    // Step 1: Parse intent (Gemini if available, else local fallback)
    let intent: AgentIntent;
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "your_gemini_api_key_here") {
      try {
        intent = await parseIntent(prompt, apiKey);
      } catch (err) {
        console.warn("Gemini failed, falling back to local parser:", err);
        intent = parseIntentLocal(prompt);
      }
    } else {
      intent = parseIntentLocal(prompt);
    }

    // Step 2: Build circuit (deterministic engine)
    const { circuit, validation } = buildCircuit(intent);

    // Step 3: Generate HDL
    const hdl = generateHDL(circuit);

    // Step 4: Generate outputs
    const kicadSchematic = generateKicadSchematic(circuit);
    const renderData = toRenderCircuit(circuit);

    res.json({
      intent,
      circuit,
      validation,
      hdl,
      kicadSchematic,
      renderData,
    });
  } catch (err: any) {
    console.error("Circuit generation error:", err);
    res.status(500).json({ error: err.message ?? "Internal server error" });
  }
});

// ---------------------------------------------------------------------------
// POST /api/circuit/from-intent — build from pre-parsed intent
// ---------------------------------------------------------------------------

circuitRoutes.post("/from-intent", (req, res) => {
  try {
    const intent = req.body as AgentIntent;
    if (!intent.intent) {
      res.status(400).json({ error: "Missing 'intent' field" });
      return;
    }

    const { circuit, validation } = buildCircuit(intent);
    const hdl = generateHDL(circuit);
    const kicadSchematic = generateKicadSchematic(circuit);
    const renderData = toRenderCircuit(circuit);

    res.json({ circuit, validation, hdl, kicadSchematic, renderData });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------------------------------------------------------------------
// POST /api/circuit/validate — validate a circuit schema
// ---------------------------------------------------------------------------

circuitRoutes.post("/validate", (req, res) => {
  try {
    const result = validateCircuit(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// ---------------------------------------------------------------------------
// GET /api/circuit/templates — list available templates
// ---------------------------------------------------------------------------

circuitRoutes.get("/templates", (_req, res) => {
  res.json({ templates: getAvailableTemplates() });
});

// ---------------------------------------------------------------------------
// POST /api/circuit/export/kicad — export circuit to .kicad_sch
// ---------------------------------------------------------------------------

circuitRoutes.post("/export/kicad", (req, res) => {
  try {
    const kicad = generateKicadSchematic(req.body);
    res.setHeader("Content-Type", "application/x-kicad-schematic");
    res.setHeader("Content-Disposition", 'attachment; filename="amperon-circuit.kicad_sch"');
    res.send(kicad);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------------------------------------------------------------------
// POST /api/circuit/hdl — generate HDL from circuit
// ---------------------------------------------------------------------------

circuitRoutes.post("/hdl", (req, res) => {
  try {
    const hdl = generateHDL(req.body);
    res.json({ hdl });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});
