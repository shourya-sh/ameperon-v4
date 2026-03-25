// =============================================================================
// Amperon API Server — single backend serving web, KiCad plugin, and bridge
// =============================================================================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { circuitRoutes } from "./routes/circuit";
import { bridgeRoutes } from "./routes/bridge";

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT ?? "3001", 10);

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------

app.use(cors());
app.use(express.json({ limit: "5mb" }));

// Request logging
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

app.use("/api/circuit", circuitRoutes);
app.use("/api/bridge", bridgeRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", version: "0.1.0", timestamp: new Date().toISOString() });
});

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------

app.listen(PORT, () => {
  console.log(`\n⚡ Amperon API server running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
  console.log(`   Gemini: ${process.env.GEMINI_API_KEY ? "configured" : "NOT configured (local fallback)"}\n`);
});

export default app;
