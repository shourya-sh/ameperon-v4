// =============================================================================
// Component SVG Symbols — industry-standard schematic symbols
// Each symbol is a self-contained SVG string rendered inside React Flow nodes.
// Stroke colour is injected at render time via CSS currentColor.
// =============================================================================

export interface SymbolDef {
  svg: string;       // raw SVG content (no outer <svg> tag)
  viewBox: string;
  label?: string;
}

const S: Record<string, SymbolDef> = {

  // ── RESISTOR ─────────────────────────────────────────────────────────────
  resistor: {
    viewBox: "0 0 80 30",
    svg: `
      <line x1="0" y1="15" x2="15" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="15" y="7" width="50" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="65" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── CAPACITOR ────────────────────────────────────────────────────────────
  capacitor: {
    viewBox: "0 0 60 40",
    svg: `
      <line x1="0" y1="20" x2="25" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="25" y1="5" x2="25" y2="35" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="35" y1="5" x2="35" y2="35" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="35" y1="20" x2="60" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── INDUCTOR ─────────────────────────────────────────────────────────────
  inductor: {
    viewBox: "0 0 100 30",
    svg: `
      <line x1="0" y1="15" x2="10" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M10,15 a8,8 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M26,15 a8,8 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M42,15 a8,8 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M58,15 a8,8 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="74" y1="15" x2="100" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── DIODE ────────────────────────────────────────────────────────────────
  diode: {
    viewBox: "0 0 80 36",
    svg: `
      <line x1="0" y1="18" x2="24" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <polygon points="24,6 24,30 56,18" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="56" y1="6" x2="56" y2="30" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── FLYBACK DIODE ────────────────────────────────────────────────────────
  "flyback-diode": {
    viewBox: "0 0 80 36",
    svg: `
      <line x1="0" y1="18" x2="24" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <polygon points="24,6 24,30 56,18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <line x1="56" y1="6" x2="56" y2="30" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="40" y="36" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">FBK</text>
    `,
  },

  // ── TVS DIODE ────────────────────────────────────────────────────────────
  "tvs-diode": {
    viewBox: "0 0 80 36",
    svg: `
      <line x1="0" y1="18" x2="24" y2="18" stroke="currentColor" stroke-width="2"/>
      <polygon points="24,6 24,30 56,18" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M50,6 L56,6 L56,30 L62,30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="36" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">TVS</text>
    `,
  },

  // ── LED ──────────────────────────────────────────────────────────────────
  led: {
    viewBox: "0 0 90 44",
    svg: `
      <line x1="0" y1="20" x2="24" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <polygon points="24,8 24,32 56,20" fill="currentColor" stroke="currentColor" stroke-width="1.5"/>
      <line x1="56" y1="8" x2="56" y2="32" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="20" x2="90" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="60" y1="6" x2="70" y2="0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" marker-end="url(#arr)"/>
      <line x1="65" y1="12" x2="75" y2="6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    `,
  },

  // ── BATTERY ──────────────────────────────────────────────────────────────
  battery: {
    viewBox: "0 0 80 40",
    svg: `
      <line x1="0" y1="20" x2="28" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="28" y1="8" x2="28" y2="32" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="36" y1="12" x2="36" y2="28" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="44" y1="8" x2="44" y2="32" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="52" y1="12" x2="52" y2="28" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="52" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="24" y="7" fill="currentColor" font-size="8" font-family="monospace">+</text>
      <text x="47" y="7" fill="currentColor" font-size="8" font-family="monospace">−</text>
    `,
  },

  // ── GROUND ───────────────────────────────────────────────────────────────
  ground: {
    viewBox: "0 0 40 40",
    svg: `
      <line x1="20" y1="0" x2="20" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="4" y1="16" x2="36" y2="16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="9" y1="22" x2="31" y2="22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="14" y1="28" x2="26" y2="28" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── SWITCH ───────────────────────────────────────────────────────────────
  switch: {
    viewBox: "0 0 80 36",
    svg: `
      <line x1="0" y1="26" x2="20" y2="26" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="22" cy="26" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="25" y1="24" x2="55" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="57" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="60" y1="12" x2="80" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── PUSHBUTTON ───────────────────────────────────────────────────────────
  pushbutton: {
    viewBox: "0 0 70 44",
    svg: `
      <line x1="0" y1="30" x2="20" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="23" cy="30" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="47" cy="30" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="50" y1="30" x2="70" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="23" y1="22" x2="47" y2="22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="35" y1="8" x2="35" y2="22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="27" y="5" width="16" height="6" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/>
    `,
  },

  // ── MOTOR ────────────────────────────────────────────────────────────────
  motor: {
    viewBox: "0 0 70 70",
    svg: `
      <circle cx="35" cy="35" r="28" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="35" y="31" text-anchor="middle" fill="currentColor" font-size="14" font-weight="bold" font-family="monospace">M</text>
      <path d="M28,40 Q35,34 42,40" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="7" y1="35" x2="0" y2="35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="63" y1="35" x2="70" y2="35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── BUZZER ───────────────────────────────────────────────────────────────
  buzzer: {
    viewBox: "0 0 70 70",
    svg: `
      <rect x="10" y="15" width="36" height="40" rx="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M46,20 Q62,35 46,50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M46,27 Q56,35 46,43" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="0" y1="28" x2="10" y2="28" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="28" y="38" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">BZ</text>
    `,
  },

  // ── SPEAKER ──────────────────────────────────────────────────────────────
  speaker: {
    viewBox: "0 0 80 60",
    svg: `
      <rect x="4" y="20" width="22" height="20" rx="1" fill="none" stroke="currentColor" stroke-width="2"/>
      <polygon points="26,20 50,5 50,55 26,40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M54,18 Q64,30 54,42" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M58,12 Q72,30 58,48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="0" y1="26" x2="4" y2="26" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="34" x2="4" y2="34" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── TRANSISTOR (NPN) ─────────────────────────────────────────────────────
  transistor: {
    viewBox: "0 0 70 70",
    svg: `
      <line x1="28" y1="15" x2="28" y2="55" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="0" y1="35" x2="28" y2="35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="28" y1="25" x2="55" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="28" y1="45" x2="55" y2="60" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <polygon points="42,52 55,60 48,47" fill="currentColor" stroke="currentColor" stroke-width="1"/>
      <line x1="55" y1="10" x2="55" y2="0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="55" y1="60" x2="55" y2="70" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="20" y="37" fill="currentColor" font-size="7" font-family="monospace">B</text>
    `,
  },

  // ── OP-AMP ───────────────────────────────────────────────────────────────
  opamp: {
    viewBox: "0 0 80 60",
    svg: `
      <polygon points="10,5 10,55 70,30" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="17" y="22" fill="currentColor" font-size="9" font-family="monospace">+</text>
      <text x="17" y="46" fill="currentColor" font-size="9" font-family="monospace">−</text>
    `,
  },

  // ── COMPARATOR ───────────────────────────────────────────────────────────
  comparator: {
    viewBox: "0 0 80 60",
    svg: `
      <polygon points="10,5 10,55 70,30" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="17" y="22" fill="currentColor" font-size="9" font-family="monospace">+</text>
      <text x="17" y="46" fill="currentColor" font-size="9" font-family="monospace">−</text>
      <text x="56" y="20" fill="currentColor" font-size="8" font-family="monospace">CMP</text>
    `,
  },

  // ── H-BRIDGE ─────────────────────────────────────────────────────────────
  "h-bridge": {
    viewBox: "0 0 80 60",
    svg: `
      <rect x="10" y="8" width="60" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">H</text>
      <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">BRIDGE</text>
      <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── RELAY ────────────────────────────────────────────────────────────────
  relay: {
    viewBox: "0 0 80 70",
    svg: `
      <rect x="10" y="8" width="28" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="14" y1="14" x2="34" y2="14" stroke="currentColor" stroke-width="1.5"/>
      <line x1="14" y1="18" x2="34" y2="18" stroke="currentColor" stroke-width="1.5"/>
      <line x1="14" y1="22" x2="34" y2="22" stroke="currentColor" stroke-width="1.5"/>
      <text x="24" y="20" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">~</text>
      <line x1="0" y1="14" x2="10" y2="14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="22" x2="10" y2="22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="38" y1="18" x2="50" y2="18" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2,2"/>
      <line x1="50" y1="50" x2="70" y2="38" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="70" cy="38" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="70" y1="38" x2="80" y2="38" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="50" y1="50" x2="50" y2="62" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── MICROCONTROLLER ──────────────────────────────────────────────────────
  microcontroller: {
    viewBox: "0 0 90 80",
    svg: `
      <rect x="20" y="8" width="50" height="64" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="45" y="36" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">MCU</text>
      <text x="45" y="48" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">µC</text>
      <line x1="0" y1="20" x2="20" y2="20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="0" y1="32" x2="20" y2="32" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="0" y1="44" x2="20" y2="44" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="0" y1="56" x2="20" y2="56" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="70" y1="20" x2="90" y2="20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="70" y1="32" x2="90" y2="32" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="70" y1="44" x2="90" y2="44" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="70" y1="56" x2="90" y2="56" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    `,
  },

  // ── AND GATE ─────────────────────────────────────────────────────────────
  "and-gate": {
    viewBox: "0 0 80 60",
    svg: `
      <path d="M10,5 L40,5 Q70,5 70,30 Q70,55 40,55 L10,55 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="32" y="34" fill="currentColor" font-size="9" font-family="monospace">&amp;</text>
    `,
  },

  // ── OR GATE ──────────────────────────────────────────────────────────────
  "or-gate": {
    viewBox: "0 0 80 60",
    svg: `
      <path d="M10,5 Q30,5 55,30 Q30,55 10,55 Q25,30 10,5 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <line x1="0" y1="18" x2="16" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="42" x2="16" y2="42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="55" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="30" y="34" fill="currentColor" font-size="9" font-family="monospace">≥1</text>
    `,
  },

  // ── NOT GATE ─────────────────────────────────────────────────────────────
  "not-gate": {
    viewBox: "0 0 80 50",
    svg: `
      <polygon points="10,5 60,25 10,45" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="64" cy="25" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="0" y1="25" x2="10" y2="25" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="68" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <text x="28" y="29" fill="currentColor" font-size="9" font-family="monospace">1</text>
    `,
  },

  // ── BUCK CONVERTER ───────────────────────────────────────────────────────
  "buck-converter": {
    viewBox: "0 0 90 60",
    svg: `
      <rect x="10" y="8" width="70" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="45" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">BUCK</text>
      <text x="45" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">STEP-DOWN</text>
      <polygon points="56,20 66,30 56,40" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="80" y1="20" x2="90" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="80" y1="40" x2="90" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── BOOST CONVERTER ──────────────────────────────────────────────────────
  "boost-converter": {
    viewBox: "0 0 90 60",
    svg: `
      <rect x="10" y="8" width="70" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="45" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">BOOST</text>
      <text x="45" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">STEP-UP</text>
      <polygon points="24,20 34,30 24,40" fill="currentColor" stroke="currentColor" stroke-width="1"/>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="80" y1="20" x2="90" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="80" y1="40" x2="90" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  "buck-boost-converter": {
    viewBox: "0 0 100 60",
    svg: `
      <rect x="10" y="8" width="80" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="50" y="28" text-anchor="middle" fill="currentColor" font-size="8" font-weight="bold" font-family="monospace">BUCK-BOOST</text>
      <text x="50" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">STEP UP/DOWN</text>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="90" y1="20" x2="100" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="90" y1="40" x2="100" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  ldo: {
    viewBox: "0 0 80 60",
    svg: `
      <rect x="10" y="8" width="60" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">LDO</text>
      <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">REG</text>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  "dc-power-supply": {
    viewBox: "0 0 80 60",
    svg: `
      <rect x="10" y="8" width="60" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="26" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">DC</text>
      <text x="40" y="38" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">SUPPLY</text>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  "ac-dc-converter": {
    viewBox: "0 0 90 60",
    svg: `
      <rect x="10" y="8" width="70" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="45" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">AC/DC</text>
      <text x="45" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">CONVERTER</text>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="80" y1="20" x2="90" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="80" y1="40" x2="90" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── POTENTIOMETER ────────────────────────────────────────────────────────
  potentiometer: {
    viewBox: "0 0 80 40",
    svg: `
      <line x1="0" y1="20" x2="15" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="15" y="10" width="50" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="65" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="40" y1="0" x2="40" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <polygon points="36,8 40,0 44,8" fill="currentColor"/>
    `,
  },

  // ── FUSE ─────────────────────────────────────────────────────────────────
  fuse: {
    viewBox: "0 0 80 30",
    svg: `
      <line x1="0" y1="15" x2="15" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="15" y="7" width="50" height="16" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="20" y1="15" x2="60" y2="15" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="65" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  polyfuse: {
    viewBox: "0 0 80 30",
    svg: `
      <line x1="0" y1="15" x2="15" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="15" y="7" width="50" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="19" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">PTC</text>
      <line x1="65" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── VOLTMETER ────────────────────────────────────────────────────────────
  voltmeter: {
    viewBox: "0 0 70 70",
    svg: `
      <circle cx="35" cy="35" r="28" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="35" y="40" text-anchor="middle" fill="currentColor" font-size="14" font-weight="bold" font-family="monospace">V</text>
      <line x1="7" y1="35" x2="0" y2="35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="63" y1="35" x2="70" y2="35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── AMMETER ──────────────────────────────────────────────────────────────
  ammeter: {
    viewBox: "0 0 70 70",
    svg: `
      <circle cx="35" cy="35" r="28" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="35" y="40" text-anchor="middle" fill="currentColor" font-size="14" font-weight="bold" font-family="monospace">A</text>
      <line x1="7" y1="35" x2="0" y2="35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="63" y1="35" x2="70" y2="35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── LIGHTBULB ────────────────────────────────────────────────────────────
  lightbulb: {
    viewBox: "0 0 60 70",
    svg: `
      <circle cx="30" cy="28" r="22" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="22" y1="50" x2="22" y2="62" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="38" y1="50" x2="38" y2="62" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="22" y1="56" x2="38" y2="56" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="22" y1="62" x2="38" y2="62" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M22,28 Q30,18 38,28" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="30" y1="0" x2="30" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── TEMPERATURE SENSOR ───────────────────────────────────────────────────
  "temperature-sensor": {
    viewBox: "0 0 80 60",
    svg: `
      <rect x="10" y="8" width="60" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="26" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">°C</text>
      <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">TEMP</text>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="30" x2="10" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  "pressure-sensor": {
    viewBox: "0 0 80 60",
    svg: `
      <rect x="10" y="8" width="60" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="26" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">P</text>
      <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">PRESS</text>
      <path d="M20,20 Q40,14 60,20" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  "current-sensor": {
    viewBox: "0 0 80 30",
    svg: `
      <line x1="0" y1="15" x2="10" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="10" y="5" width="60" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="40" y="19" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">CS</text>
      <line x1="70" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── TRANSFORMER ──────────────────────────────────────────────────────────
  transformer: {
    viewBox: "0 0 80 60",
    svg: `
      <path d="M10,15 a8,5 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M10,23 a8,5 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M10,31 a8,5 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="26" y1="12" x2="26" y2="38" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="54" y1="12" x2="54" y2="38" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M54,15 a8,5 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M54,23 a8,5 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M54,31 a8,5 0 0,1 16,0" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="32" x2="10" y2="32" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="32" x2="80" y2="32" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },

  // ── GENERIC BLOCK (fallback) ──────────────────────────────────────────────
  _default: {
    viewBox: "0 0 80 50",
    svg: `
      <rect x="10" y="8" width="60" height="34" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="0" y1="25" x2="10" y2="25" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <line x1="70" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
  },
};

export function getSymbol(type: string): SymbolDef {
  return S[type] ?? S._default;
}

export default S;
