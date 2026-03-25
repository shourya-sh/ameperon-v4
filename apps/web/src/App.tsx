// =============================================================================
// Amperon App Root
// =============================================================================

import { useState } from "react";
import { ChatPanel } from "./components/ChatPanel";
import { CircuitCanvas } from "./components/CircuitCanvas";
import { HDLPanel } from "./components/HDLPanel";
import { Toolbar } from "./components/Toolbar";
import type { GenerateResponse } from "./lib/api";
import styles from "./styles/App.module.css";

export type ActiveTab = "canvas" | "hdl" | "kicad";

export function App() {
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>("canvas");

  return (
    <div className={styles.app}>
      <Toolbar result={result} />
      <div className={styles.workspace}>
        <ChatPanel
          onResult={setResult}
          onLoading={setLoading}
          loading={loading}
        />
        <main className={styles.main}>
          <div className={styles.tabBar}>
            <button
              className={`${styles.tab} ${activeTab === "canvas" ? styles.tabActive : ""}`}
              onClick={() => setActiveTab("canvas")}
            >
              Circuit
            </button>
            <button
              className={`${styles.tab} ${activeTab === "hdl" ? styles.tabActive : ""}`}
              onClick={() => setActiveTab("hdl")}
            >
              HDL
            </button>
            <button
              className={`${styles.tab} ${activeTab === "kicad" ? styles.tabActive : ""}`}
              onClick={() => setActiveTab("kicad")}
            >
              KiCad
            </button>
          </div>
          <div className={styles.panel}>
            {activeTab === "canvas" && (
              <CircuitCanvas renderData={result?.renderData ?? null} loading={loading} />
            )}
            {activeTab === "hdl" && (
              <HDLPanel hdl={result?.hdl ?? null} />
            )}
            {activeTab === "kicad" && (
              <HDLPanel hdl={result?.kicadSchematic ?? null} language="kicad" />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
