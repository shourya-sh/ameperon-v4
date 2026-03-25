// =============================================================================
// Component Library Sidebar
// =============================================================================

import { useState, useEffect } from "react";
import { fetchComponents } from "../../lib/api";
import { CATEGORY_COLORS } from "../../lib/graphBuilder";

interface Comp { type: string; name: string; category: string; connections: number; }

const CATEGORY_LABELS: Record<string, string> = {
  power: "Power", passive: "Passive", output: "Output",
  driver: "Drivers", analog: "Analog", digital: "Digital",
  sensor: "Sensors", switch: "Switches", protection: "Protection",
  measurement: "Measurement",
};

export function ComponentLibrary() {
  const [components, setComponents] = useState<Comp[]>([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchComponents().then(setComponents).catch(() => {});
  }, []);

  const filtered = components.filter(
    (c) =>
      c.name.toLowerCase().includes(filter.toLowerCase()) ||
      c.category.toLowerCase().includes(filter.toLowerCase())
  );

  const grouped = Object.entries(CATEGORY_LABELS).map(([cat, label]) => ({
    cat,
    label,
    items: filtered.filter((c) => c.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <aside className="component-library">
      <div className="comp-lib-header">
        <span className="comp-lib-title">Components</span>
      </div>
      <div className="comp-lib-search">
        <input
          className="comp-lib-input"
          placeholder="Search…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="comp-lib-list">
        {grouped.map(({ cat, label, items }) => (
          <div key={cat} className="comp-group">
            <div className="comp-group-label">{label}</div>
            {items.map((c) => (
              <div
                key={c.type}
                className="comp-item"
                draggable
                title={`${c.name} (${c.connections} connections)`}
                style={{ borderLeftColor: CATEGORY_COLORS[c.category] ?? "#9898b0" }}
              >
                <span
                  className="comp-item-dot"
                  style={{ background: CATEGORY_COLORS[c.category] ?? "#9898b0" }}
                />
                <span className="comp-item-name">{c.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}
