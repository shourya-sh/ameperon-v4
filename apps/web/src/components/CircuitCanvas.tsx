import { useRef, useEffect, useState } from "react";
import styles from "./CircuitCanvas.module.css";

interface RenderPin {
  id: string;
  name: string;
  x: number;
  y: number;
  netId: string | null;
}

interface RenderNode {
  id: string;
  type: string;
  designator: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  pins: RenderPin[];
  metadata: Record<string, string>;
}

interface RenderWire {
  id: string;
  netName: string;
  points: { x: number; y: number }[];
  pins: { nodeId: string; pinId: string }[];
}

interface RenderCircuit {
  id: string;
  name: string;
  description: string;
  nodes: RenderNode[];
  wires: RenderWire[];
  bounds: { width: number; height: number };
}

interface Props {
  renderData: RenderCircuit | null;
  loading: boolean;
}

// ---------------------------------------------------------------------------
// Component colour coding
// ---------------------------------------------------------------------------

const TYPE_COLORS: Record<string, { fill: string; stroke: string; text: string }> = {
  resistor:          { fill: "#1e1e3a", stroke: "#f5a623", text: "#f5a623" },
  capacitor:         { fill: "#1e1e3a", stroke: "#50e3c2", text: "#50e3c2" },
  inductor:          { fill: "#1e1e3a", stroke: "#b8e994", text: "#b8e994" },
  diode:             { fill: "#1e1e3a", stroke: "#ff6b9d", text: "#ff6b9d" },
  led:               { fill: "#1e2a1e", stroke: "#00d68f", text: "#00d68f" },
  mosfet_n:          { fill: "#1e1e3a", stroke: "#7b68ee", text: "#7b68ee" },
  mosfet_p:          { fill: "#1e1e3a", stroke: "#dda0dd", text: "#dda0dd" },
  ground:            { fill: "#111118", stroke: "#606080", text: "#606080" },
  power_supply:      { fill: "#1a1a0e", stroke: "#ffd700", text: "#ffd700" },
  voltage_regulator: { fill: "#1e1e3a", stroke: "#6c5ce7", text: "#6c5ce7" },
  default:           { fill: "#1e1e3a", stroke: "#9898b0", text: "#9898b0" },
};

// ---------------------------------------------------------------------------
// SVG component shapes
// ---------------------------------------------------------------------------

function ComponentShape({ node }: { node: RenderNode }) {
  const colors = TYPE_COLORS[node.type] ?? TYPE_COLORS.default;
  const w = node.width;
  const h = node.height;
  const hw = w / 2;
  const hh = h / 2;

  const renderBody = () => {
    switch (node.type) {
      case "resistor":
        return (
          <>
            <line x1={-hw} y1={0} x2={-hw + 10} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
            <rect x={-hw + 10} y={-hh + 4} width={w - 20} height={h - 8} rx="3"
              fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
            <line x1={hw - 10} y1={0} x2={hw} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
          </>
        );
      case "capacitor":
        return (
          <>
            <line x1={-hw} y1={0} x2={-4} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
            <line x1={-4} y1={-hh + 4} x2={-4} y2={hh - 4} stroke={colors.stroke} strokeWidth="2.5" />
            <line x1={4} y1={-hh + 4} x2={4} y2={hh - 4} stroke={colors.stroke} strokeWidth="2.5" />
            <line x1={4} y1={0} x2={hw} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
          </>
        );
      case "inductor":
        return (
          <>
            <line x1={-hw} y1={0} x2={-hw + 8} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M ${-hw + 8 + i * 12} 0 a 6 6 0 0 1 12 0`}
                fill="none" stroke={colors.stroke} strokeWidth="1.5"
              />
            ))}
            <line x1={hw - 8} y1={0} x2={hw} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
          </>
        );
      case "diode":
      case "led":
        return (
          <>
            <line x1={-hw} y1={0} x2={hw} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
            <polygon
              points={`${-hw + 8},${-hh + 4} ${-hw + 8},${hh - 4} ${hw - 8},0`}
              fill={node.type === "led" ? colors.stroke + "33" : colors.fill}
              stroke={colors.stroke} strokeWidth="1.5"
            />
            <line x1={hw - 8} y1={-hh + 4} x2={hw - 8} y2={hh - 4} stroke={colors.stroke} strokeWidth="2" />
            {node.type === "led" && (
              <>
                <line x1={hw - 4} y1={-hh + 2} x2={hw + 4} y2={-hh - 4} stroke={colors.stroke} strokeWidth="1.5" strokeLinecap="round" />
                <line x1={hw - 1} y1={-hh + 2} x2={hw + 7} y2={-hh - 2} stroke={colors.stroke} strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </>
        );
      case "mosfet_n":
      case "mosfet_p":
        return (
          <>
            <rect x={-hw + 4} y={-hh + 4} width={w - 8} height={h - 8} rx="4"
              fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
            <text x={0} y={5} textAnchor="middle" fill={colors.text} fontSize="10" fontFamily="monospace">
              {node.type === "mosfet_n" ? "NMOS" : "PMOS"}
            </text>
          </>
        );
      case "ground":
        return (
          <>
            <line x1={0} y1={-hh + 4} x2={0} y2={0} stroke={colors.stroke} strokeWidth="1.5" />
            <line x1={-10} y1={0} x2={10} y2={0} stroke={colors.stroke} strokeWidth="2" />
            <line x1={-6} y1={5} x2={6} y2={5} stroke={colors.stroke} strokeWidth="2" />
            <line x1={-2} y1={10} x2={2} y2={10} stroke={colors.stroke} strokeWidth="2" />
          </>
        );
      case "power_supply":
        return (
          <>
            <circle cx={0} cy={0} r={hh - 4} fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
            <text x={0} y={-4} textAnchor="middle" fill={colors.text} fontSize="8" fontWeight="bold">+</text>
            <text x={0} y={8} textAnchor="middle" fill={colors.text} fontSize="8">−</text>
          </>
        );
      default:
        return (
          <rect x={-hw + 4} y={-hh + 4} width={w - 8} height={h - 8} rx="4"
            fill={colors.fill} stroke={colors.stroke} strokeWidth="1.5" />
        );
    }
  };

  return (
    <g transform={`translate(${node.x},${node.y}) rotate(${node.rotation})`}>
      {renderBody()}
      {/* Designator */}
      <text
        x={0} y={-hh - 6}
        textAnchor="middle"
        fill={colors.text}
        fontSize="10"
        fontFamily="var(--font-mono)"
        fontWeight="600"
      >
        {node.designator}
      </text>
      {/* Value */}
      <text
        x={0} y={hh + 14}
        textAnchor="middle"
        fill={colors.stroke}
        fontSize="9"
        fontFamily="var(--font-mono)"
      >
        {node.label}
      </text>
    </g>
  );
}

// ---------------------------------------------------------------------------
// Main canvas
// ---------------------------------------------------------------------------

const NET_COLORS = [
  "#6c5ce7", "#00d68f", "#f5a623", "#ff6b9d",
  "#50e3c2", "#7b68ee", "#ffd700", "#ff9f43",
];

export function CircuitCanvas({ renderData, loading }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [transform, setTransform] = useState({ x: 20, y: 20, scale: 1 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredNet, setHoveredNet] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; text: string } | null>(null);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const scaleFactor = e.deltaY < 0 ? 1.1 : 0.9;
    setTransform((t) => ({
      ...t,
      scale: Math.max(0.2, Math.min(4, t.scale * scaleFactor)),
    }));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setDragging(true);
    setDragStart({ x: e.clientX - transform.x, y: e.clientY - transform.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    setTransform((t) => ({
      ...t,
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    }));
  };

  const handleMouseUp = () => setDragging(false);

  const fitToScreen = () => {
    if (!renderData || !svgRef.current) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    const scaleX = (svgRect.width - 80) / renderData.bounds.width;
    const scaleY = (svgRect.height - 80) / renderData.bounds.height;
    const scale = Math.min(scaleX, scaleY, 2);
    setTransform({
      x: (svgRect.width - renderData.bounds.width * scale) / 2,
      y: (svgRect.height - renderData.bounds.height * scale) / 2,
      scale,
    });
  };

  useEffect(() => {
    if (renderData) fitToScreen();
  }, [renderData]);

  if (loading) {
    return (
      <div className={styles.canvas}>
        <div className={styles.placeholder}>
          <div className={styles.loadingRing} />
          <p>Generating circuit…</p>
        </div>
      </div>
    );
  }

  if (!renderData) {
    return (
      <div className={styles.canvas}>
        <div className={styles.placeholder}>
          <svg className={styles.placeholderIcon} viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M20 32 L26 24 L34 40 L40 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="3" fill="currentColor" />
          </svg>
          <p>Your circuit will appear here</p>
          <span>Type a prompt in the left panel to get started</span>
        </div>
      </div>
    );
  }

  const netColorMap = new Map<string, string>();
  renderData.wires.forEach((w, i) => {
    netColorMap.set(w.netName, NET_COLORS[i % NET_COLORS.length]);
  });

  return (
    <div className={styles.canvas}>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: dragging ? "grabbing" : "grab" }}
      >
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.5" fill="var(--border)" />
          </pattern>
        </defs>

        {/* Background grid */}
        <rect width="100%" height="100%" fill="url(#grid)" />

        <g transform={`translate(${transform.x},${transform.y}) scale(${transform.scale})`}>
          {/* Wires */}
          {renderData.wires.map((wire) => {
            const color = netColorMap.get(wire.netName) ?? "#6c5ce7";
            const isHovered = hoveredNet === wire.netName;
            if (wire.points.length < 2) return null;
            const points = wire.points.map((p) => `${p.x},${p.y}`).join(" ");
            return (
              <g key={wire.id}>
                <polyline
                  points={points}
                  fill="none"
                  stroke={color}
                  strokeWidth={isHovered ? 2.5 : 1.5}
                  strokeOpacity={isHovered ? 1 : 0.55}
                  strokeDasharray={wire.netName === "GND" ? "none" : "none"}
                  onMouseEnter={() => setHoveredNet(wire.netName)}
                  onMouseLeave={() => setHoveredNet(null)}
                  style={{ cursor: "pointer" }}
                />
                {/* Net label at midpoint */}
                {wire.points.length >= 2 && (
                  <text
                    x={(wire.points[0].x + wire.points[wire.points.length - 1].x) / 2}
                    y={(wire.points[0].y + wire.points[wire.points.length - 1].y) / 2 - 6}
                    fill={color}
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    textAnchor="middle"
                    opacity={isHovered ? 1 : 0.6}
                  >
                    {wire.netName}
                  </text>
                )}
              </g>
            );
          })}

          {/* Components */}
          {renderData.nodes.map((node) => (
            <g
              key={node.id}
              onMouseEnter={(e) =>
                setTooltip({
                  x: e.clientX + 10,
                  y: e.clientY - 10,
                  text: `${node.designator}: ${node.label}`,
                })
              }
              onMouseLeave={() => setTooltip(null)}
              style={{ cursor: "default" }}
            >
              <ComponentShape node={node} />
            </g>
          ))}
        </g>
      </svg>

      {/* Controls */}
      <div className={styles.controls}>
        <button className={styles.ctrlBtn} onClick={fitToScreen} title="Fit to screen">⊡</button>
        <button className={styles.ctrlBtn} onClick={() => setTransform((t) => ({ ...t, scale: Math.min(4, t.scale * 1.2) }))} title="Zoom in">+</button>
        <button className={styles.ctrlBtn} onClick={() => setTransform((t) => ({ ...t, scale: Math.max(0.2, t.scale / 1.2) }))} title="Zoom out">−</button>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div className={styles.tooltip} style={{ left: tooltip.x, top: tooltip.y }}>
          {tooltip.text}
        </div>
      )}

      {/* Circuit info */}
      <div className={styles.info}>
        <strong>{renderData.name}</strong>
        <span>{renderData.nodes.length} components · {renderData.wires.length} nets</span>
      </div>
    </div>
  );
}
