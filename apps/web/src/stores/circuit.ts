// =============================================================================
// Circuit Store — Zustand state for the React Flow canvas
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

  setNodes: (nodes: Node<ComponentMeta>[]) => void;
  setEdges: (edges: Edge[]) => void;
  setGenerating: (v: boolean) => void;
  setResult: (nodes: Node<ComponentMeta>[], edges: Edge[], message: string) => void;
  setError: (e: string | null) => void;
  clearCanvas: () => void;
}

export const useCircuitStore = create<CircuitState>((set) => ({
  nodes: [],
  edges: [],
  isGenerating: false,
  lastMessage: "",
  error: null,

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setError: (error) => set({ error }),
  setResult: (nodes, edges, lastMessage) =>
    set({ nodes, edges, lastMessage, isGenerating: false, error: null }),
  clearCanvas: () => set({ nodes: [], edges: [], lastMessage: "", error: null }),
}));
