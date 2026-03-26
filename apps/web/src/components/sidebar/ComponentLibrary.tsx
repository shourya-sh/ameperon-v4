// =============================================================================
// Component Library Sidebar — collapsible categories with colored icon thumbnails
// =============================================================================

import { useState, useEffect } from "react";
import { fetchComponents } from "../../lib/api";
import { CATEGORY_COLORS } from "../../lib/graphBuilder";

interface Comp { type: string; name: string; category: string; connections: number; }

const CATEGORY_LABELS: Record<string, string> = {
  power: "Power Sources", passive: "Passive", output: "Output",
  driver: "Drivers", analog: "Analog", digital: "Digital",
  sensor: "Sensors", switch: "Switches", protection: "Protection",
  measurement: "Measurement", communication: "Communication",
};

const CATEGORY_ICONS: Record<string, string> = {
  power: "M13 2L4 14h6l-1 8 9-12h-6l1-8z",
  passive: "M4 12h2l2-4 4 8 2-4h6",
  output: "M12 2a7 7 0 00-3 13.3V17h6v-1.7A7 7 0 0012 2z",
  driver: "M4 6h16M4 12h16M4 18h16",
  analog: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z",
  digital: "M4 6h4v4H4zM12 6h4v4h-4zM4 14h4v4H4zM12 14h4v4h-4z",
  sensor: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4",
  switch: "M4 12h6M14 8l6 4-6 4",
  protection: "M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z",
  measurement: "M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2",
  communication: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z",
};

/** Mini schematic SVG icon for a category */
function CategoryThumb({ category, size = 40 }: { category: string; size?: number }) {
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.default;
  const iconPath = CATEGORY_ICONS[category] ?? CATEGORY_ICONS.digital;
  return (
    <div
      className="comp-thumb"
      style={{
        width: size,
        height: size,
        background: `${color}18`,
        borderRadius: 6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg
        width={size * 0.5}
        height={size * 0.5}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={iconPath} />
      </svg>
    </div>
  );
}

/** Small category header icon */
function CategoryHeaderIcon({ category }: { category: string }) {
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.default;
  const iconPath = CATEGORY_ICONS[category] ?? CATEGORY_ICONS.digital;
  return (
    <div
      className="comp-cat-icon"
      style={{
        width: 20,
        height: 20,
        background: `${color}22`,
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg
        width={12}
        height={12}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={iconPath} />
      </svg>
    </div>
  );
}

export function ComponentLibrary() {
  const [components, setComponents] = useState<Comp[]>([]);
  const [filter, setFilter] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [sidebarOpen, setSidebarOpen] = useState(true);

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

  const toggleCategory = (cat: string) => {
    setCollapsed((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  /** Extract short abbreviation from component type */
  const abbrev = (type: string) =>
    type
      .split("-")
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 4);

  if (!sidebarOpen) {
    return (
      <aside className="component-library component-library-collapsed">
        <button
          className="comp-lib-toggle comp-lib-toggle-closed"
          onClick={() => setSidebarOpen(true)}
          title="Expand sidebar"
        >
          <ChevronRight />
        </button>
      </aside>
    );
  }

  return (
    <aside className="component-library">
      <button
        className="comp-lib-toggle"
        onClick={() => setSidebarOpen(false)}
        title="Collapse sidebar"
      >
        <ChevronLeft />
      </button>

      <div className="comp-lib-header">
        <span className="comp-lib-title">Components</span>
      </div>

      <div className="comp-lib-search">
        <div className="comp-lib-search-wrap">
          <SearchIcon />
          <input
            className="comp-lib-input"
            placeholder="Search components..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="comp-lib-list">
        {grouped.map(({ cat, label, items }) => (
          <div key={cat} className="comp-group">
            <button
              className="comp-group-header"
              onClick={() => toggleCategory(cat)}
            >
              <CategoryHeaderIcon category={cat} />
              <span className="comp-group-label">{label}</span>
              <span className="comp-group-count">{items.length}</span>
              <span className={`comp-group-chevron ${collapsed[cat] ? "comp-group-chevron-collapsed" : ""}`}>
                <ChevronDown />
              </span>
            </button>

            {!collapsed[cat] && (
              <div className="comp-group-items">
                {items.map((c) => (
                  <div
                    key={c.type}
                    className="comp-item"
                    draggable
                    title={`${c.name} (${c.connections} connections)`}
                  >
                    <CategoryThumb category={c.category} size={40} />
                    <div className="comp-item-info">
                      <span className="comp-item-name">{c.name}</span>
                      <span className="comp-item-abbrev">{abbrev(c.type)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

/* ── Inline SVG icons ─────────────────────────────────────────────────── */

function SearchIcon() {
  return (
    <svg className="comp-lib-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
