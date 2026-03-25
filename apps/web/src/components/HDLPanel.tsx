import { useState } from "react";
import styles from "./HDLPanel.module.css";

interface Props {
  hdl: string | null;
  language?: "hdl" | "kicad";
}

// ---------------------------------------------------------------------------
// Syntax highlighting — pure CSS class tagging, no external dep
// ---------------------------------------------------------------------------

function highlight(code: string, language: "hdl" | "kicad"): string {
  if (language === "kicad") {
    return code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/("([^"\\]|\\.)*")/g, '<span class="str">$1</span>')
      .replace(/\b(kicad_sch|symbol|wire|lib_id|lib_symbols|property|at|uuid|pts|xy|net_label|paper)\b/g, '<span class="kw">$1</span>');
  }

  return code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/(\/\/.*)/g, '<span class="comment">$1</span>')
    .replace(/\b(module|endmodule|input|output|inout|wire|reg|assign|always|begin|end|parameter|localparam)\b/g, '<span class="kw">$1</span>')
    .replace(/\b(resistor|capacitor|inductor|diode|led|nmos|pmos|npn|pnp|opamp|vreg|vsource|gnd_symbol|ic|connector)\b/g, '<span class="type">$1</span>')
    .replace(/#\(([^)]*)\)/g, '<span class="param">#($1)</span>')
    .replace(/(\.[a-z_]+)\(/g, '<span class="pin">$1</span>(')
    .replace(/\b(\d+(?:\.\d+)?(?:[munpkMGT])?[ΩFHVAkm]?)\b/g, '<span class="num">$1</span>');
}

export function HDLPanel({ hdl, language = "hdl" }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!hdl) return;
    navigator.clipboard.writeText(hdl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  if (!hdl) {
    return (
      <div className={styles.panel}>
        <div className={styles.empty}>
          <code className={styles.emptyCode}>
            {language === "hdl" ? "// HDL output will appear here" : "; KiCad schematic will appear here"}
          </code>
        </div>
      </div>
    );
  }

  const highlighted = highlight(hdl, language);
  const lines = highlighted.split("\n");

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.lang}>
          {language === "hdl" ? "SystemVerilog-inspired HDL" : "KiCad Schematic (v8)"}
        </span>
        <span className={styles.lineCount}>{lines.length} lines</span>
        <button className={styles.copyBtn} onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className={styles.scroller}>
        <table className={styles.codeTable}>
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className={styles.line}>
                <td className={styles.lineNum}>{i + 1}</td>
                <td
                  className={styles.lineCode}
                  dangerouslySetInnerHTML={{ __html: line || "&nbsp;" }}
                />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
