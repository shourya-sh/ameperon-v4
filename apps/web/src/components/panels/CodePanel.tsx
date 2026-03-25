// =============================================================================
// CodePanel — reusable code viewer with line numbers, syntax highlighting, copy
// Used for both HDL and KiCad output tabs
// =============================================================================

import { useState, useCallback } from "react";

interface CodePanelProps {
  title: string;
  code: string;
  language: "hdl" | "kicad";
  emptyIcon: string;
  emptyText: string;
  emptyHint: string;
}

// Basic syntax highlighting for HDL (Verilog-like)
function highlightHDL(line: string): string {
  // Comments
  if (line.trimStart().startsWith("//")) {
    return `<span class="comment">${escHtml(line)}</span>`;
  }

  let result = escHtml(line);

  // Keywords
  result = result.replace(
    /\b(module|endmodule|input|output|inout|wire|reg|assign|parameter)\b/g,
    '<span class="kw">$1</span>'
  );

  // Types / primitives
  result = result.replace(
    /\b(resistor|capacitor|inductor|diode|led|dc_motor|buzzer|vsource|opamp|npn|pmos|nmos|comparator|mcu|buck_conv|boost_conv|ldo_reg|h_bridge|relay|switch|pushbutton|fuse|lamp|speaker|and_gate|or_gate|not_gate|temp_sensor|pressure_sensor|current_sensor|solenoid_drv|stepper_drv|ac_dc_conv|buck_boost|potentiometer|tvs_diode|voltmeter|ammeter|e_stop|gnd_symbol)\b/g,
    '<span class="type">$1</span>'
  );

  // .pin(net) connections
  result = result.replace(/\.(\w+)\(/g, '.<span class="prop">$1</span>(');

  // Numbers
  result = result.replace(/\b(\d+\.?\d*)(k|M|u|n|p)?(?=[Ω°FHV\s,;)])/g, '<span class="num">$1$2</span>');

  // #(.value(...)) parameters
  result = result.replace(/#\(/g, '<span class="op">#</span>(');

  return result;
}

// Basic syntax highlighting for KiCad S-expressions
function highlightKicad(line: string): string {
  // Comments
  if (line.trimStart().startsWith("//")) {
    return `<span class="comment">${escHtml(line)}</span>`;
  }

  let result = escHtml(line);

  // S-expression keywords
  result = result.replace(
    /\b(kicad_sch|version|generator|generator_version|paper|lib_symbols|symbol|lib_id|at|unit|in_bom|on_board|dnp|uuid|property|effects|font|size|hide|pin_names|offset|wire|pts|xy|net_label)\b/g,
    '<span class="kw">$1</span>'
  );

  // Quoted strings
  result = result.replace(/&quot;([^&]*)&quot;/g, '<span class="str">"$1"</span>');

  // Numbers
  result = result.replace(/\b(\d+\.?\d*)\b/g, '<span class="num">$1</span>');

  return result;
}

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function CodePanel({ title, code, language, emptyIcon, emptyText, emptyHint }: CodePanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [code]);

  if (!code) {
    return (
      <div className="code-panel">
        <div className="code-empty">
          <span style={{ fontSize: 32, opacity: 0.3 }}>{emptyIcon}</span>
          <p>{emptyText}</p>
          <span>{emptyHint}</span>
        </div>
      </div>
    );
  }

  const lines = code.split("\n");
  const highlight = language === "hdl" ? highlightHDL : highlightKicad;

  return (
    <div className="code-panel">
      <div className="code-header">
        <span className="code-header-title">{title}</span>
        <button
          className={`code-copy-btn ${copied ? "copied" : ""}`}
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <CheckIcon /> Copied
            </>
          ) : (
            <>
              <CopyIcon /> Copy
            </>
          )}
        </button>
      </div>
      <div className="code-content">
        {lines.map((line, i) => (
          <div key={i} className="code-line">
            <span className="code-line-number">{i + 1}</span>
            <span
              className="code-line-text"
              dangerouslySetInnerHTML={{ __html: highlight(line) }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
