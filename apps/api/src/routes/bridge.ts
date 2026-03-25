// =============================================================================
// Local Bridge Routes — enables Frontend ↔ KiCad communication
// =============================================================================

import { Router } from "express";
import type { Circuit } from "@amperon/schema";

export const bridgeRoutes = Router();

// In-memory store for the current circuit being worked on.
// KiCad plugin polls this; frontend pushes to it.
let currentCircuit: Circuit | null = null;
let lastKicadSchematic: string | null = null;

// ---------------------------------------------------------------------------
// POST /api/bridge/push — frontend pushes a circuit for KiCad to pick up
// ---------------------------------------------------------------------------

bridgeRoutes.post("/push", (req, res) => {
  const { circuit, kicadSchematic } = req.body;
  if (!circuit) {
    res.status(400).json({ error: "Missing 'circuit' in body" });
    return;
  }
  currentCircuit = circuit;
  lastKicadSchematic = kicadSchematic ?? null;
  res.json({ status: "ok", message: "Circuit pushed to bridge" });
});

// ---------------------------------------------------------------------------
// GET /api/bridge/pull — KiCad plugin pulls the latest circuit
// ---------------------------------------------------------------------------

bridgeRoutes.get("/pull", (_req, res) => {
  if (!currentCircuit) {
    res.status(204).json({ status: "empty", message: "No circuit available" });
    return;
  }
  res.json({
    circuit: currentCircuit,
    kicadSchematic: lastKicadSchematic,
  });
});

// ---------------------------------------------------------------------------
// GET /api/bridge/pull/kicad — pull just the .kicad_sch content
// ---------------------------------------------------------------------------

bridgeRoutes.get("/pull/kicad", (_req, res) => {
  if (!lastKicadSchematic) {
    res.status(204).send("");
    return;
  }
  res.setHeader("Content-Type", "text/plain");
  res.send(lastKicadSchematic);
});

// ---------------------------------------------------------------------------
// DELETE /api/bridge/clear — clear the bridge state
// ---------------------------------------------------------------------------

bridgeRoutes.delete("/clear", (_req, res) => {
  currentCircuit = null;
  lastKicadSchematic = null;
  res.json({ status: "ok", message: "Bridge cleared" });
});

// ---------------------------------------------------------------------------
// GET /api/bridge/status — check bridge status
// ---------------------------------------------------------------------------

bridgeRoutes.get("/status", (_req, res) => {
  res.json({
    hasCircuit: currentCircuit !== null,
    circuitName: currentCircuit?.metadata?.name ?? null,
  });
});
