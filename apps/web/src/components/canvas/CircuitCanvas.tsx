// =============================================================================
// CircuitCanvas — React Flow powered schematic canvas
// =============================================================================

import { useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from "reactflow";
import type { Connection } from "reactflow";
import "reactflow/dist/style.css";
import { useCircuitStore } from "../../stores/circuit";
import CircuitNode from "./CircuitNode";
import { CATEGORY_COLORS } from "../../lib/graphBuilder";

const nodeTypes = { circuitNode: CircuitNode };

export function CircuitCanvas() {
  const { nodes: storeNodes, edges: storeEdges, isGenerating } = useCircuitStore();
  const setStoreEdges = useCircuitStore((s) => s.setEdges);

  const [nodes, , onNodesChange] = useNodesState(storeNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(storeEdges);

  // Sync store → local state when store changes
  const storeNodesKey = JSON.stringify(storeNodes.map((n) => n.id));
  const storeEdgesKey = JSON.stringify(storeEdges.map((e) => e.id));

  // Use store nodes/edges directly (controlled)
  const onConnect = useCallback(
    (connection: Connection) => {
      const newEdges = addEdge(
        { ...connection, type: "smoothstep", style: { stroke: "#22c55e", strokeWidth: 2 } },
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
        <p>Generating circuit…</p>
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
    <div style={{ width: "100%", height: "100%" }}>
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
        <Controls
          style={{
            background: "#161b22",
            border: "1px solid #30363d",
            borderRadius: 8,
          }}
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
    </div>
  );
}
