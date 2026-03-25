import { useState } from "react";
import { Topbar } from "./components/layout/Topbar";
import { ComponentLibrary } from "./components/sidebar/ComponentLibrary";
import { CircuitCanvas } from "./components/canvas/CircuitCanvas";
import { ChatPanel } from "./components/chat/ChatPanel";
import { CodePanel } from "./components/panels/CodePanel";
import { useCircuitStore } from "./stores/circuit";
import "./styles/global.css";

type CanvasTab = "circuit" | "hdl" | "kicad";

export function App() {
  const [activeTab, setActiveTab] = useState<CanvasTab>("circuit");
  const { hdl, kicadSchematic } = useCircuitStore();

  return (
    <div className="app">
      <Topbar />
      <div className="workspace">
        <ComponentLibrary />
        <main className="canvas-area">
          {/* Tab bar */}
          <div className="canvas-tabs">
            <button
              className={`canvas-tab ${activeTab === "circuit" ? "active" : ""}`}
              onClick={() => setActiveTab("circuit")}
            >
              ⚡ Circuit
            </button>
            <button
              className={`canvas-tab ${activeTab === "hdl" ? "active" : ""}`}
              onClick={() => setActiveTab("hdl")}
            >
              {"</>"} HDL Code
            </button>
            <button
              className={`canvas-tab ${activeTab === "kicad" ? "active" : ""}`}
              onClick={() => setActiveTab("kicad")}
            >
              📐 KiCad
            </button>
          </div>

          {/* Tab content */}
          <div style={{ flex: 1, overflow: "hidden" }}>
            {activeTab === "circuit" && <CircuitCanvas />}
            {activeTab === "hdl" && (
              <CodePanel
                title="circuit.v — HDL Output"
                code={hdl}
                language="hdl"
                emptyIcon="</>"
                emptyText="HDL code will appear here"
                emptyHint="Generate a circuit to see the Verilog-like HDL representation"
              />
            )}
            {activeTab === "kicad" && (
              <CodePanel
                title="circuit.kicad_sch — KiCad Schematic"
                code={kicadSchematic}
                language="kicad"
                emptyIcon="📐"
                emptyText="KiCad schematic will appear here"
                emptyHint="Generate a circuit to see the .kicad_sch output"
              />
            )}
          </div>
        </main>
        <ChatPanel />
      </div>
    </div>
  );
}
