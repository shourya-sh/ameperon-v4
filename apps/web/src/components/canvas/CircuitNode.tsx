// =============================================================================
// CircuitNode — React Flow custom node with proper schematic SVG symbol
// =============================================================================

import { memo } from "react";
import { Handle, Position } from "reactflow";
import type { NodeProps } from "reactflow";
import { getSymbol } from "./symbols";
import { CATEGORY_COLORS } from "../../lib/graphBuilder";
import type { ComponentMeta } from "../../stores/circuit";

const CircuitNode = ({ data, selected }: NodeProps<ComponentMeta>) => {
  const { type, label, properties, category = "default" } = data;
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.default;
  const sym = getSymbol(type);

  // Format property display
  const propStr = properties
    ? Object.entries(properties)
        .slice(0, 1)
        .map(([, v]) => v)
        .join("")
    : "";

  const displayName = label ?? type.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div
      className="circuit-node"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        outline: selected ? `2px solid ${color}` : "none",
        outlineOffset: 6,
        borderRadius: 4,
        padding: "4px 2px",
      }}
    >
      {/* Input handle — left */}
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        style={{
          background: color,
          border: "2px solid #0d0d16",
          width: 10,
          height: 10,
          borderRadius: "50%",
          boxShadow: `0 0 6px ${color}66`,
        }}
      />

      {/* Top handle — for multi-pin components */}
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        style={{
          background: color,
          border: "2px solid #0d0d16",
          width: 8,
          height: 8,
          borderRadius: "50%",
          opacity: 0.6,
        }}
      />

      {/* SVG Symbol */}
      <svg
        viewBox={sym.viewBox}
        width={96}
        height={64}
        style={{ color, overflow: "visible" }}
        dangerouslySetInnerHTML={{ __html: sym.svg }}
      />

      {/* Label */}
      <div
        style={{
          background: "rgba(13,13,22,0.92)",
          border: `1px solid ${color}55`,
          borderRadius: 4,
          padding: "2px 8px",
          color,
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          fontWeight: 600,
          whiteSpace: "nowrap",
          letterSpacing: "0.4px",
        }}
      >
        {displayName}
        {propStr && (
          <span style={{ color: "#9898b0", marginLeft: 4, fontWeight: 400 }}>
            {propStr}
          </span>
        )}
      </div>

      {/* Bottom handle */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        style={{
          background: color,
          border: "2px solid #0d0d16",
          width: 8,
          height: 8,
          borderRadius: "50%",
          opacity: 0.6,
        }}
      />

      {/* Output handle — right */}
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{
          background: color,
          border: "2px solid #0d0d16",
          width: 10,
          height: 10,
          borderRadius: "50%",
          boxShadow: `0 0 6px ${color}66`,
        }}
      />
    </div>
  );
};

export default memo(CircuitNode);
