import { pushToBridge } from "../lib/api";
import type { GenerateResponse } from "../lib/api";
import styles from "./Toolbar.module.css";

interface Props {
  result: GenerateResponse | null;
}

export function Toolbar({ result }: Props) {
  const handleDownloadKicad = () => {
    if (!result?.kicadSchematic) return;
    const blob = new Blob([result.kicadSchematic], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${result.circuit?.metadata?.name ?? "circuit"}.kicad_sch`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApplyToKicad = async () => {
    if (!result?.circuit) return;
    try {
      await pushToBridge(result.circuit, result.kicadSchematic);
      alert("Circuit pushed to KiCad bridge. Switch to KiCad and use the Amperon plugin to load it.");
    } catch {
      alert("Bridge not reachable. Make sure the Amperon KiCad plugin is running.");
    }
  };

  const hasResult = !!result;

  return (
    <header className={styles.toolbar}>
      <div className={styles.brand}>
        <svg className={styles.logo} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          <path d="M8 16 L13 10 L19 22 L24 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        </svg>
        <span className={styles.brandName}>Amperon</span>
        <span className={styles.brandTag}>v2</span>
      </div>

      <div className={styles.status}>
        {hasResult && (
          <span className={styles.circuitName}>
            {result.circuit?.metadata?.name}
          </span>
        )}
        {hasResult && (
          <span className={`${styles.badge} ${result.validation?.valid ? styles.badgeOk : styles.badgeError}`}>
            {result.validation?.valid ? "Valid" : `${result.validation?.errors?.length} errors`}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        <button
          className={styles.btn}
          disabled={!hasResult}
          onClick={handleDownloadKicad}
          title="Download .kicad_sch file"
        >
          <DownloadIcon />
          Export KiCad
        </button>
        <button
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={!hasResult}
          onClick={handleApplyToKicad}
          title="Send circuit to KiCad via local bridge"
        >
          <KicadIcon />
          Apply to KiCad
        </button>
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

function KicadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <path d="M7 8h10M7 12h6M7 16h8" />
    </svg>
  );
}
