import { useCircuitStore } from "../../stores/circuit";

export function Topbar() {
  const { nodes, lastMessage } = useCircuitStore();
  const hasCircuit = nodes.length > 0;

  const handleExport = () => {
    if (!hasCircuit) return;
    const data = {
      nodes,
      message: lastMessage,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "amperon-circuit.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="topbar">
      {/* Left: brand */}
      <div className="topbar-brand">
        <svg className="topbar-logo" viewBox="0 0 24 24" fill="none">
          <path
            d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"
            fill="var(--accent)"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
        <span className="topbar-name">Amperon</span>
      </div>

      {/* Center: navigation tabs */}
      <nav className="topbar-nav">
        <button className="topbar-tab topbar-tab-active">Designer</button>
        <button className="topbar-tab">Projects</button>
        {hasCircuit && (
          <span className="topbar-project-label">Untitled Circuit</span>
        )}
      </nav>

      {/* Right: status + actions */}
      <div className="topbar-right">
        {hasCircuit && (
          <span className="topbar-comp-count">
            <ComponentCountIcon />
            {nodes.length}
          </span>
        )}
        <button className="topbar-btn" disabled={!hasCircuit} onClick={handleExport}>
          <DownloadIcon /> Export
        </button>
        <div className="topbar-avatar">U</div>
      </div>
    </header>
  );
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  );
}

function ComponentCountIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}
