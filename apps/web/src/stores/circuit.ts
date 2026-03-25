// =============================================================================
// Circuit Store — Zustand state for the React Flow canvas + HDL/KiCad output
// =============================================================================

import { create } from "zustand";
import type { Node, Edge } from "reactflow";

export interface ComponentMeta {
  type: string;
  label?: string;
  properties?: Record<string, string | number>;
  category?: string;
}

export interface CircuitState {
  nodes: Node<ComponentMeta>[];
  edges: Edge[];
  isGenerating: boolean;
  lastMessage: string;
  error: string | null;
  hdl: string;
  kicadSchematic: string;

  setNodes: (nodes: Node<ComponentMeta>[]) => void;
  setEdges: (edges: Edge[]) => void;
  setGenerating: (v: boolean) => void;
  setResult: (nodes: Node<ComponentMeta>[], edges: Edge[], message: string, hdl: string, kicadSchematic: string) => void;
  setError: (e: string | null) => void;
  clearCanvas: () => void;
}

export const useCircuitStore = create<CircuitState>((set) => ({
  nodes: [],
  edges: [],
  isGenerating: false,
  lastMessage: "",
  error: null,
  hdl: "",
  kicadSchematic: "",

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setError: (error) => set({ error }),
  setResult: (nodes, edges, lastMessage, hdl, kicadSchematic) =>
    set({ nodes, edges, lastMessage, hdl, kicadSchematic, isGenerating: false, error: null }),
  clearCanvas: () => set({ nodes: [], edges: [], lastMessage: "", hdl: "", kicadSchematic: "", error: null }),
}));
