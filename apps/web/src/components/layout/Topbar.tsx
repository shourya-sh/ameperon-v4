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
      <div className="topbar-brand">
        <svg className="topbar-logo" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          <path d="M8 16L13 10L19 22L24 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        </svg>
        <span className="topbar-name">Amperon</span>
        <span className="topbar-tag">v2</span>
      </div>

      {hasCircuit && (
        <div className="topbar-status">
          <span className="topbar-comp-count">{nodes.length} components</span>
        </div>
      )}

      <div className="topbar-actions">
        <button className="topbar-btn" disabled={!hasCircuit} onClick={handleExport}>
          <DownloadIcon /> Export JSON
        </button>
      </div>
    </header>
  );
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  );
}
