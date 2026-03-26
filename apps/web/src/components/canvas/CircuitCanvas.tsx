// =============================================================================
// CircuitCanvas — React Flow powered schematic canvas with bottom toolbar
// =============================================================================

import { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  BackgroundVariant,
} from "reactflow";
import type { Connection } from "reactflow";
import "reactflow/dist/style.css";
import { useCircuitStore } from "../../stores/circuit";
import CircuitNode from "./CircuitNode";
import { CATEGORY_COLORS } from "../../lib/graphBuilder";

const nodeTypes = { circuitNode: CircuitNode };

function CanvasToolbar() {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [gridVisible, setGridVisible] = useState(true);
  const { nodes: storeNodes, edges: storeEdges } = useCircuitStore();

  const handleDownloadSVG = () => {
    const svgEl = document.querySelector(".react-flow__renderer svg") as SVGElement | null;
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const blob = new Blob([svgStr], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "amperon-circuit.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  void storeNodes;
  void storeEdges;
  void gridVisible;

  return (
    <div className="canvas-toolbar">
      <button className="canvas-tool-btn" title="Zoom In" onClick={() => zoomIn()}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
        </svg>
      </button>
      <button className="canvas-tool-btn" title="Zoom Out" onClick={() => zoomOut()}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35M8 11h6" />
        </svg>
      </button>
      <button className="canvas-tool-btn" title="Fit View" onClick={() => fitView({ padding: 0.15 })}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M8 3H5a2 2 0 00-2 2v3M21 8V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3M16 21h3a2 2 0 002-2v-3" />
        </svg>
      </button>

      <div className="canvas-tool-sep" />

      <button
        className={`canvas-tool-btn ${gridVisible ? "canvas-tool-btn-active" : ""}`}
        title="Toggle Grid"
        onClick={() => setGridVisible((v) => !v)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
        </svg>
      </button>
      <button className="canvas-tool-btn" title="Delete Selected">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2" />
        </svg>
      </button>
      <button className="canvas-tool-btn" title="Undo">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 10h10a5 5 0 015 5v2M3 10l4-4M3 10l4 4" />
        </svg>
      </button>

      <div className="canvas-tool-sep" />

      <button className="canvas-tool-btn" title="Download SVG" onClick={handleDownloadSVG}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
      </button>
      <button className="canvas-tool-btn canvas-tool-btn-run" title="Run Simulation">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <polygon points="5,3 19,12 5,21" fill="white" />
        </svg>
        <span>Run</span>
      </button>
    </div>
  );
}

function CanvasInner() {
  const { nodes: storeNodes, edges: storeEdges, isGenerating } = useCircuitStore();
  const setStoreEdges = useCircuitStore((s) => s.setEdges);

  const [nodes, , onNodesChange] = useNodesState(storeNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(storeEdges);

  const storeNodesKey = JSON.stringify(storeNodes.map((n) => n.id));
  const storeEdgesKey = JSON.stringify(storeEdges.map((e) => e.id));

  const onConnect = useCallback(
    (connection: Connection) => {
      const newEdges = addEdge(
        { ...connection, type: "step", style: { stroke: "#22c55e", strokeWidth: 2 } },
        storeEdges
      );
      setStoreEdges(newEdges);
    },
    [storeEdges, setStoreEdges]
  );

  // Suppress unused var warnings
  void nodes;
  void edges;
  void onNodesChange;
  void onEdgesChange;
  void setEdges;
  void storeNodesKey;
  void storeEdgesKey;

  if (isGenerating) {
    return (
      <div className="circuit-canvas-loading">
        <div className="loading-ring" />
        <p>Generating circuit...</p>
      </div>
    );
  }

  if (storeNodes.length === 0) {
    return (
      <div className="circuit-canvas-empty">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" opacity="0.2">
          <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M18 32L24 22L34 42L40 32" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="4" fill="white" />
        </svg>
        <p>Your circuit will appear here</p>
        <span>Describe a circuit in the chat panel</span>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <ReactFlow
        nodes={storeNodes}
        edges={storeEdges}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.2}
        maxZoom={3}
        style={{ background: "#0d1117" }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#21262d"
        />
        <MiniMap
          style={{
            background: "#161b22",
            border: "1px solid #30363d",
            borderRadius: 8,
          }}
          nodeColor={(n) => {
            const cat = n.data?.category ?? "default";
            return CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.default;
          }}
          maskColor="rgba(0,0,0,0.6)"
        />
      </ReactFlow>
      <CanvasToolbar />
    </div>
  );
}

export function CircuitCanvas() {
  return (
    <ReactFlowProvider>
      <CanvasInner />
    </ReactFlowProvider>
  );
}
