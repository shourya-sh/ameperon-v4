export interface SymbolDef {
  svg: string;   // full SVG including outer <svg> tag
  viewBox: string;
}

const S: Record<string, SymbolDef> = {

  // ── POWER ─────────────────────────────────────────────────────────────────

  battery: {
    viewBox: "0 0 100 40",
    svg: `<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="20" x2="28" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="28" y1="8" x2="28" y2="32" stroke="currentColor" stroke-width="4"/>
  <line x1="36" y1="13" x2="36" y2="27" stroke="currentColor" stroke-width="1.5"/>
  <line x1="44" y1="8" x2="44" y2="32" stroke="currentColor" stroke-width="4"/>
  <line x1="52" y1="13" x2="52" y2="27" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="8" x2="60" y2="32" stroke="currentColor" stroke-width="4"/>
  <line x1="68" y1="13" x2="68" y2="27" stroke="currentColor" stroke-width="1.5"/>
  <line x1="76" y1="8" x2="76" y2="32" stroke="currentColor" stroke-width="4"/>
  <line x1="76" y1="20" x2="100" y2="20" stroke="currentColor" stroke-width="2"/>
  <text x="30" y="7" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">+</text>
  <text x="38" y="37" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">−</text>
</svg>`,
  },

  ground: {
    viewBox: "0 0 50 40",
    svg: `<svg viewBox="0 0 50 40" xmlns="http://www.w3.org/2000/svg">
  <line x1="25" y1="0" x2="25" y2="14" stroke="currentColor" stroke-width="2"/>
  <line x1="6" y1="14" x2="44" y2="14" stroke="currentColor" stroke-width="2"/>
  <line x1="11" y1="21" x2="39" y2="21" stroke="currentColor" stroke-width="2"/>
  <line x1="17" y1="28" x2="33" y2="28" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "dc-power-supply": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="24" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">DC</text>
  <text x="40" y="36" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">SUPPLY</text>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="6" font-family="monospace">VIN</text>
  <text x="7" y="39" fill="currentColor" font-size="6" font-family="monospace">GND</text>
  <text x="57" y="15" fill="currentColor" font-size="6" font-family="monospace">VOUT</text>
  <text x="57" y="39" fill="currentColor" font-size="6" font-family="monospace">GND</text>
</svg>`,
  },

  "ac-dc-converter": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="22" text-anchor="middle" fill="currentColor" font-size="8" font-weight="bold" font-family="monospace">AC/DC</text>
  <path d="M26,34 Q30,28 34,34 Q38,40 42,34" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="44" y1="34" x2="52" y2="34" stroke="currentColor" stroke-width="1.5"/>
  <line x1="44" y1="31" x2="52" y2="31" stroke="currentColor" stroke-width="1"/>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="6" font-family="monospace">L</text>
  <text x="7" y="39" fill="currentColor" font-size="6" font-family="monospace">N</text>
  <text x="57" y="15" fill="currentColor" font-size="6" font-family="monospace">VOUT</text>
  <text x="57" y="39" fill="currentColor" font-size="6" font-family="monospace">GND</text>
</svg>`,
  },

  "buck-converter": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="22" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">BUCK</text>
  <text x="40" y="33" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">STEP-DOWN</text>
  <polygon points="32,42 44,36 44,48" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="44" y1="42" x2="52" y2="42" stroke="currentColor" stroke-width="1.5"/>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="6" font-family="monospace">VIN</text>
  <text x="7" y="39" fill="currentColor" font-size="6" font-family="monospace">GND</text>
  <text x="57" y="27" fill="currentColor" font-size="6" font-family="monospace">VOUT</text>
</svg>`,
  },

  "boost-converter": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="22" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">BOOST</text>
  <text x="40" y="33" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">STEP-UP</text>
  <polygon points="30,42 46,36 46,48" fill="currentColor" stroke="currentColor" stroke-width="1"/>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="6" font-family="monospace">VIN</text>
  <text x="7" y="39" fill="currentColor" font-size="6" font-family="monospace">GND</text>
  <text x="57" y="27" fill="currentColor" font-size="6" font-family="monospace">VOUT</text>
</svg>`,
  },

  "buck-boost-converter": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="19" text-anchor="middle" fill="currentColor" font-size="7" font-weight="bold" font-family="monospace">BUCK-BOOST</text>
  <text x="40" y="29" text-anchor="middle" fill="currentColor" font-size="6" font-family="monospace">STEP UP/DOWN</text>
  <polygon points="24,44 32,38 32,50" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="44,44 52,38 52,50" fill="currentColor" stroke="currentColor" stroke-width="1"/>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="6" font-family="monospace">VIN</text>
  <text x="7" y="39" fill="currentColor" font-size="6" font-family="monospace">GND</text>
  <text x="57" y="27" fill="currentColor" font-size="6" font-family="monospace">VOUT</text>
</svg>`,
  },

  ldo: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">LDO</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">REGULATOR</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "battery-charger": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="22" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">BATTERY</text>
  <text x="40" y="33" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">CHARGER</text>
  <polygon points="38,38 42,38 39,44 43,44 37,52 39,46 35,46" fill="currentColor" stroke="none"/>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "battery-protection": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="22" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">BATTERY</text>
  <text x="40" y="33" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">PROTECTION</text>
  <path d="M40,37 L34,40 L34,46 Q34,52 40,55 Q46,52 46,46 L46,40 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── PASSIVE ───────────────────────────────────────────────────────────────

  resistor: {
    viewBox: "0 0 80 30",
    svg: `<svg viewBox="0 0 80 30" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="15" x2="16" y2="15" stroke="currentColor" stroke-width="2"/>
  <rect x="16" y="8" width="48" height="14" rx="2" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="64" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  capacitor: {
    viewBox: "0 0 60 40",
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="20" x2="26" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="26" y1="4" x2="26" y2="36" stroke="currentColor" stroke-width="3"/>
  <line x1="34" y1="4" x2="34" y2="36" stroke="currentColor" stroke-width="3"/>
  <line x1="34" y1="20" x2="60" y2="20" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  inductor: {
    viewBox: "0 0 100 30",
    svg: `<svg viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="15" x2="14" y2="15" stroke="currentColor" stroke-width="2"/>
  <path d="M14,15 Q18,4 22,15 Q26,4 30,15 Q34,4 38,15 Q42,4 46,15 Q50,4 54,15 Q58,4 62,15 Q66,4 70,15 Q74,4 78,15 Q82,4 86,15" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="86" y1="15" x2="100" y2="15" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  potentiometer: {
    viewBox: "0 0 80 50",
    svg: `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="20" x2="16" y2="20" stroke="currentColor" stroke-width="2"/>
  <rect x="16" y="13" width="48" height="14" rx="2" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="64" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="40" y1="27" x2="40" y2="38" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="36,38 44,38 40,44" fill="currentColor" stroke="none"/>
  <line x1="40" y1="44" x2="40" y2="50" stroke="currentColor" stroke-width="1.5"/>
</svg>`,
  },

  fuse: {
    viewBox: "0 0 80 30",
    svg: `<svg viewBox="0 0 80 30" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="15" x2="18" y2="15" stroke="currentColor" stroke-width="2"/>
  <ellipse cx="40" cy="15" rx="22" ry="10" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="18" y1="15" x2="62" y2="15" stroke="currentColor" stroke-width="2"/>
  <line x1="62" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  polyfuse: {
    viewBox: "0 0 80 30",
    svg: `<svg viewBox="0 0 80 30" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="15" x2="18" y2="15" stroke="currentColor" stroke-width="2"/>
  <ellipse cx="40" cy="15" rx="22" ry="10" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="18" y1="15" x2="62" y2="15" stroke="currentColor" stroke-width="2"/>
  <line x1="62" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="19" text-anchor="middle" fill="currentColor" font-size="7" font-weight="bold" font-family="monospace">PTC</text>
</svg>`,
  },

  // ── PROTECTION ────────────────────────────────────────────────────────────

  diode: {
    viewBox: "0 0 80 36",
    svg: `<svg viewBox="0 0 80 36" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="18" x2="26" y2="18" stroke="currentColor" stroke-width="2"/>
  <polygon points="26,6 26,30 54,18" fill="currentColor" stroke="currentColor" stroke-width="1.5"/>
  <line x1="54" y1="6" x2="54" y2="30" stroke="currentColor" stroke-width="2.5"/>
  <line x1="54" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "flyback-diode": {
    viewBox: "0 0 80 36",
    svg: `<svg viewBox="0 0 80 36" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="18" x2="26" y2="18" stroke="currentColor" stroke-width="2"/>
  <polygon points="26,6 26,30 54,18" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="54" y1="6" x2="54" y2="30" stroke="currentColor" stroke-width="2.5"/>
  <line x1="54" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="8" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">FBK</text>
</svg>`,
  },

  "tvs-diode": {
    viewBox: "0 0 80 36",
    svg: `<svg viewBox="0 0 80 36" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="18" x2="26" y2="18" stroke="currentColor" stroke-width="2"/>
  <polygon points="26,6 26,30 54,18" fill="currentColor" stroke="currentColor" stroke-width="1.5"/>
  <line x1="54" y1="6" x2="60" y2="6" stroke="currentColor" stroke-width="2.5"/>
  <line x1="54" y1="6" x2="54" y2="30" stroke="currentColor" stroke-width="2.5"/>
  <line x1="48" y1="30" x2="54" y2="30" stroke="currentColor" stroke-width="2.5"/>
  <line x1="54" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "reverse-polarity": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">REV</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">POL</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── OUTPUT ────────────────────────────────────────────────────────────────

  led: {
    viewBox: "0 0 90 44",
    svg: `<svg viewBox="0 0 90 44" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="22" x2="26" y2="22" stroke="currentColor" stroke-width="2"/>
  <polygon points="26,10 26,34 54,22" fill="currentColor" stroke="currentColor" stroke-width="1.5"/>
  <line x1="54" y1="10" x2="54" y2="34" stroke="currentColor" stroke-width="2.5"/>
  <line x1="54" y1="22" x2="90" y2="22" stroke="currentColor" stroke-width="2"/>
  <line x1="58" y1="10" x2="66" y2="2" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="66,2 62,3 65,6" fill="currentColor"/>
  <line x1="64" y1="14" x2="72" y2="6" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="72,6 68,7 71,10" fill="currentColor"/>
</svg>`,
  },

  "led-indicator": {
    viewBox: "0 0 60 60",
    svg: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="20" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="30" y="34" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">LED</text>
  <line x1="0" y1="30" x2="10" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="50" y1="30" x2="60" y2="30" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  lightbulb: {
    viewBox: "0 0 60 60",
    svg: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="24" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="16" y1="16" x2="44" y2="44" stroke="currentColor" stroke-width="2"/>
  <line x1="44" y1="16" x2="16" y2="44" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="30" x2="6" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="54" y1="30" x2="60" y2="30" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  buzzer: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="35" y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">BZ</text>
  <path d="M50,22 Q56,30 50,38" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M54,18 Q62,30 54,42" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  speaker: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="20" width="18" height="20" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <polygon points="28,20 48,6 48,54 28,40" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <path d="M54,18 Q62,30 54,42" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M58,12 Q70,30 58,48" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="0" y1="26" x2="10" y2="26" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="34" x2="10" y2="34" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  motor: {
    viewBox: "0 0 80 80",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="30" fill="#1a1f2e" stroke="currentColor" stroke-width="2.5"/>
  <text x="40" y="36" text-anchor="middle" fill="currentColor" font-size="18" font-weight="bold" font-family="monospace">M</text>
  <path d="M30,46 Q40,40 50,46" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2.5"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2.5"/>
</svg>`,
  },

  "stepper-motor": {
    viewBox: "0 0 80 80",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="44" cy="40" r="28" fill="#1a1f2e" stroke="currentColor" stroke-width="2.5"/>
  <text x="44" y="36" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">STEP</text>
  <text x="44" y="47" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">M</text>
  <line x1="0" y1="26" x2="16" y2="26" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="16" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="54" x2="16" y2="54" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "servo-motor": {
    viewBox: "0 0 80 80",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="44" cy="40" r="28" fill="#1a1f2e" stroke="currentColor" stroke-width="2.5"/>
  <text x="44" y="36" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">SERVO</text>
  <text x="44" y="47" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">M</text>
  <line x1="0" y1="26" x2="16" y2="26" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="16" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="54" x2="16" y2="54" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "resistive-load": {
    viewBox: "0 0 80 30",
    svg: `<svg viewBox="0 0 80 30" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="15" x2="16" y2="15" stroke="currentColor" stroke-width="2"/>
  <rect x="16" y="8" width="48" height="14" rx="2" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="24" y1="15" x2="28" y2="8" stroke="currentColor" stroke-width="1.5"/>
  <line x1="28" y1="8" x2="32" y2="22" stroke="currentColor" stroke-width="1.5"/>
  <line x1="32" y1="22" x2="36" y2="8" stroke="currentColor" stroke-width="1.5"/>
  <line x1="36" y1="8" x2="40" y2="22" stroke="currentColor" stroke-width="1.5"/>
  <line x1="40" y1="22" x2="44" y2="8" stroke="currentColor" stroke-width="1.5"/>
  <line x1="44" y1="8" x2="48" y2="22" stroke="currentColor" stroke-width="1.5"/>
  <line x1="48" y1="22" x2="52" y2="15" stroke="currentColor" stroke-width="1.5"/>
  <line x1="64" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "inductive-load": {
    viewBox: "0 0 100 40",
    svg: `<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="20" x2="14" y2="20" stroke="currentColor" stroke-width="2"/>
  <path d="M14,20 Q18,10 22,20 Q26,10 30,20 Q34,10 38,20 Q42,10 46,20 Q50,10 54,20 Q58,10 62,20 Q66,10 70,20 Q74,10 78,20" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="14" y1="26" x2="78" y2="26" stroke="currentColor" stroke-width="2"/>
  <line x1="14" y1="29" x2="78" y2="29" stroke="currentColor" stroke-width="2"/>
  <line x1="78" y1="20" x2="100" y2="20" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── DRIVERS ───────────────────────────────────────────────────────────────

  "h-bridge": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="27" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">H</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">BRIDGE</text>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="6" font-family="monospace">VCC</text>
  <text x="7" y="39" fill="currentColor" font-size="6" font-family="monospace">GND</text>
  <text x="57" y="15" fill="currentColor" font-size="6" font-family="monospace">M+</text>
  <text x="57" y="39" fill="currentColor" font-size="6" font-family="monospace">M-</text>
</svg>`,
  },

  "half-bridge": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">HALF</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">BRIDGE</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "low-side-switch": {
    viewBox: "0 0 70 70",
    svg: `<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
  <line x1="10" y1="20" x2="30" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="30" y1="14" x2="30" y2="56" stroke="currentColor" stroke-width="3"/>
  <line x1="36" y1="20" x2="54" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="54" y1="20" x2="54" y2="50" stroke="currentColor" stroke-width="2"/>
  <line x1="36" y1="50" x2="60" y2="50" stroke="currentColor" stroke-width="2"/>
  <line x1="36" y1="14" x2="36" y2="56" stroke="currentColor" stroke-width="2"/>
  <polygon points="30,20 36,17 36,23" fill="currentColor"/>
  <polygon points="30,50 36,47 36,53" fill="currentColor"/>
  <line x1="42" y1="32" x2="54" y2="32" stroke="currentColor" stroke-width="2"/>
  <line x1="54" y1="32" x2="54" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="32" x2="42" y2="32" stroke="currentColor" stroke-width="2"/>
  <line x1="10" y1="50" x2="10" y2="60" stroke="currentColor" stroke-width="2"/>
  <line x1="60" y1="50" x2="60" y2="60" stroke="currentColor" stroke-width="2"/>
  <text x="35" y="68" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">N-FET</text>
</svg>`,
  },

  "high-side-switch": {
    viewBox: "0 0 70 70",
    svg: `<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
  <line x1="10" y1="20" x2="30" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="30" y1="14" x2="30" y2="56" stroke="currentColor" stroke-width="3"/>
  <line x1="36" y1="20" x2="54" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="54" y1="20" x2="54" y2="50" stroke="currentColor" stroke-width="2"/>
  <line x1="36" y1="50" x2="60" y2="50" stroke="currentColor" stroke-width="2"/>
  <line x1="36" y1="14" x2="36" y2="56" stroke="currentColor" stroke-width="2"/>
  <polygon points="36,20 30,17 30,23" fill="currentColor"/>
  <polygon points="36,50 30,47 30,53" fill="currentColor"/>
  <line x1="42" y1="32" x2="54" y2="32" stroke="currentColor" stroke-width="2"/>
  <line x1="54" y1="32" x2="54" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="32" x2="42" y2="32" stroke="currentColor" stroke-width="2"/>
  <line x1="10" y1="50" x2="10" y2="60" stroke="currentColor" stroke-width="2"/>
  <line x1="60" y1="50" x2="60" y2="60" stroke="currentColor" stroke-width="2"/>
  <text x="35" y="68" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">P-FET</text>
</svg>`,
  },

  "solenoid-driver": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">SOL</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">DRV</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "stepper-driver": {
    viewBox: "0 0 80 70",
    svg: `<svg viewBox="0 0 80 70" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="60" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">STEP</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">DRV</text>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="35" x2="10" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="28" x2="80" y2="28" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="52" x2="80" y2="52" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="6" font-family="monospace">VCC</text>
  <text x="7" y="32" fill="currentColor" font-size="6" font-family="monospace">GND</text>
  <text x="57" y="15" fill="currentColor" font-size="6" font-family="monospace">A+</text>
  <text x="57" y="25" fill="currentColor" font-size="6" font-family="monospace">A-</text>
  <text x="57" y="39" fill="currentColor" font-size="6" font-family="monospace">B+</text>
  <text x="57" y="49" fill="currentColor" font-size="6" font-family="monospace">B-</text>
</svg>`,
  },

  relay: {
    viewBox: "0 0 90 60",
    svg: `<svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="5" y="30" width="30" height="20" rx="2" fill="#1a1f2e" stroke="currentColor" stroke-width="1.5"/>
  <line x1="9" y1="35" x2="13" y2="35" stroke="currentColor" stroke-width="1"/>
  <line x1="13" y1="35" x2="13" y2="45" stroke="currentColor" stroke-width="1"/>
  <line x1="13" y1="45" x2="9" y2="45" stroke="currentColor" stroke-width="1"/>
  <line x1="17" y1="35" x2="21" y2="35" stroke="currentColor" stroke-width="1"/>
  <line x1="21" y1="35" x2="21" y2="45" stroke="currentColor" stroke-width="1"/>
  <line x1="21" y1="45" x2="17" y2="45" stroke="currentColor" stroke-width="1"/>
  <line x1="25" y1="35" x2="29" y2="35" stroke="currentColor" stroke-width="1"/>
  <line x1="29" y1="35" x2="29" y2="45" stroke="currentColor" stroke-width="1"/>
  <line x1="29" y1="45" x2="25" y2="45" stroke="currentColor" stroke-width="1"/>
  <line x1="0" y1="40" x2="5" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="35" y1="40" x2="45" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="45" y1="12" x2="45" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="55" y1="12" x2="85" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="55" y1="12" x2="55" y2="0" stroke="currentColor" stroke-width="2"/>
  <line x1="85" y1="20" x2="85" y2="0" stroke="currentColor" stroke-width="2"/>
  <circle cx="55" cy="12" r="2.5" fill="currentColor"/>
  <circle cx="85" cy="20" r="2.5" fill="currentColor"/>
</svg>`,
  },

  "solid-state-relay": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="34" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">SSR</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  transformer: {
    viewBox: "0 0 100 50",
    svg: `<svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="15" x2="14" y2="15" stroke="currentColor" stroke-width="2"/>
  <path d="M14,15 Q17,8 20,15 Q23,8 26,15 Q29,8 32,15 Q35,8 38,15" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="14" y1="35" x2="14" y2="15" stroke="currentColor" stroke-width="1"/>
  <line x1="38" y1="15" x2="38" y2="35" stroke="currentColor" stroke-width="1"/>
  <line x1="0" y1="35" x2="14" y2="35" stroke="currentColor" stroke-width="2"/>
  <path d="M14,35 Q17,28 20,35 Q23,28 26,35 Q29,28 32,35 Q35,28 38,35" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="44" y1="5" x2="44" y2="45" stroke="currentColor" stroke-width="3"/>
  <line x1="48" y1="5" x2="48" y2="45" stroke="currentColor" stroke-width="3"/>
  <line x1="54" y1="15" x2="54" y2="35" stroke="currentColor" stroke-width="1"/>
  <line x1="78" y1="15" x2="78" y2="35" stroke="currentColor" stroke-width="1"/>
  <path d="M54,15 Q57,8 60,15 Q63,8 66,15 Q69,8 72,15 Q75,8 78,15" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="78" y1="15" x2="100" y2="15" stroke="currentColor" stroke-width="2"/>
  <path d="M54,35 Q57,28 60,35 Q63,28 66,35 Q69,28 72,35 Q75,28 78,35" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="78" y1="35" x2="100" y2="35" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── ANALOG ────────────────────────────────────────────────────────────────

  opamp: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <polygon points="10,5 10,55 70,30" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <text x="18" y="24" fill="currentColor" font-size="9" font-family="monospace">+</text>
  <text x="18" y="42" fill="currentColor" font-size="9" font-family="monospace">−</text>
</svg>`,
  },

  comparator: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <polygon points="10,5 10,55 66,30" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <circle cx="69" cy="30" r="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="72" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <text x="18" y="24" fill="currentColor" font-size="9" font-family="monospace">+</text>
  <text x="18" y="42" fill="currentColor" font-size="9" font-family="monospace">−</text>
  <text x="38" y="34" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">CMP</text>
</svg>`,
  },

  "instrumentation-amplifier": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <polygon points="10,5 10,55 70,30" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <text x="18" y="24" fill="currentColor" font-size="9" font-family="monospace">+</text>
  <text x="18" y="42" fill="currentColor" font-size="9" font-family="monospace">−</text>
  <text x="38" y="28" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">IN</text>
  <text x="38" y="38" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">AMP</text>
</svg>`,
  },

  transistor: {
    viewBox: "0 0 70 70",
    svg: `<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
  <line x1="20" y1="15" x2="20" y2="55" stroke="currentColor" stroke-width="3"/>
  <line x1="0" y1="35" x2="20" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="20" y1="22" x2="44" y2="10" stroke="currentColor" stroke-width="2"/>
  <line x1="20" y1="48" x2="44" y2="60" stroke="currentColor" stroke-width="2"/>
  <polygon points="36,57 44,60 40,52" fill="currentColor"/>
  <line x1="44" y1="10" x2="44" y2="0" stroke="currentColor" stroke-width="2"/>
  <line x1="44" y1="60" x2="44" y2="70" stroke="currentColor" stroke-width="2"/>
  <text x="52" y="38" fill="currentColor" font-size="8" font-family="monospace">NPN</text>
</svg>`,
  },

  "analog-mux": {
    viewBox: "0 0 80 80",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="70" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="38" text-anchor="middle" fill="currentColor" font-size="11" font-weight="bold" font-family="monospace">MUX</text>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="30" x2="10" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="54" x2="10" y2="54" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
  <text x="7" y="15" fill="currentColor" font-size="5" font-family="monospace">IN0</text>
  <text x="7" y="27" fill="currentColor" font-size="5" font-family="monospace">IN1</text>
  <text x="7" y="39" fill="currentColor" font-size="5" font-family="monospace">IN2</text>
  <text x="7" y="51" fill="currentColor" font-size="5" font-family="monospace">IN3</text>
  <text x="57" y="37" fill="currentColor" font-size="5" font-family="monospace">OUT</text>
</svg>`,
  },

  "rc-lpf": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">RC</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">LPF</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "lc-filter": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">LC</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">FILTER</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── DIGITAL ───────────────────────────────────────────────────────────────

  microcontroller: {
    viewBox: "0 0 80 100",
    svg: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="90" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="48" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">MCU</text>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="30" x2="10" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="54" x2="10" y2="54" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="66" x2="10" y2="66" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="78" x2="10" y2="78" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="54" x2="80" y2="54" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="66" x2="80" y2="66" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="78" x2="80" y2="78" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  microprocessor: {
    viewBox: "0 0 80 100",
    svg: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="90" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="48" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">CPU</text>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="30" x2="10" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="54" x2="10" y2="54" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="66" x2="10" y2="66" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="78" x2="10" y2="78" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="54" x2="80" y2="54" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="66" x2="80" y2="66" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="78" x2="80" y2="78" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  fpga: {
    viewBox: "0 0 80 100",
    svg: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="90" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="48" text-anchor="middle" fill="currentColor" font-size="11" font-weight="bold" font-family="monospace">FPGA</text>
  <line x1="0" y1="16" x2="10" y2="16" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="26" x2="10" y2="26" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="36" x2="10" y2="36" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="46" x2="10" y2="46" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="56" x2="10" y2="56" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="66" x2="10" y2="66" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="76" x2="10" y2="76" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="86" x2="10" y2="86" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="16" x2="80" y2="16" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="26" x2="80" y2="26" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="36" x2="80" y2="36" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="46" x2="80" y2="46" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="56" x2="80" y2="56" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="66" x2="80" y2="66" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="76" x2="80" y2="76" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="86" x2="80" y2="86" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "clock-oscillator": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="24" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">XTAL</text>
  <path d="M22,38 L28,38 L28,30 L34,30 L34,38 L40,38 L40,30 L46,30 L46,38 L52,38 L52,30 L58,30 L58,38" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "reset-supervisor": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">RESET</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">SUP</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "gpio-expander": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">GPIO</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">EXP</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "and-gate": {
    viewBox: "0 0 80 50",
    svg: `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
  <path d="M10,5 L40,5 Q70,5 70,25 Q70,45 40,45 L10,45 Z" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="15" x2="10" y2="15" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="35" x2="10" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "or-gate": {
    viewBox: "0 0 80 50",
    svg: `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
  <path d="M10,5 Q25,5 40,5 Q65,5 70,25 Q65,45 40,45 Q25,45 10,45 Q22,25 10,5 Z" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="15" x2="14" y2="15" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="35" x2="14" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "not-gate": {
    viewBox: "0 0 80 50",
    svg: `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
  <polygon points="10,5 10,45 66,25" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <circle cx="69" cy="25" r="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="25" x2="10" y2="25" stroke="currentColor" stroke-width="2"/>
  <line x1="72" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "nand-gate": {
    viewBox: "0 0 80 50",
    svg: `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
  <path d="M10,5 L38,5 Q64,5 64,25 Q64,45 38,45 L10,45 Z" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <circle cx="67" cy="25" r="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="15" x2="10" y2="15" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="35" x2="10" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "nor-gate": {
    viewBox: "0 0 80 50",
    svg: `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
  <path d="M10,5 Q25,5 38,5 Q62,5 64,25 Q62,45 38,45 Q25,45 10,45 Q22,25 10,5 Z" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <circle cx="67" cy="25" r="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="15" x2="14" y2="15" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="35" x2="14" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "xor-gate": {
    viewBox: "0 0 80 50",
    svg: `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
  <path d="M14,5 Q29,5 44,5 Q68,5 70,25 Q68,45 44,45 Q29,45 14,45 Q26,25 14,5 Z" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <path d="M8,5 Q20,25 8,45" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="15" x2="16" y2="15" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="35" x2="16" y2="35" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── SWITCHES ──────────────────────────────────────────────────────────────

  switch: {
    viewBox: "0 0 80 30",
    svg: `<svg viewBox="0 0 80 30" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="15" x2="20" y2="15" stroke="currentColor" stroke-width="2"/>
  <circle cx="20" cy="15" r="3" fill="currentColor"/>
  <line x1="22" y1="12" x2="56" y2="6" stroke="currentColor" stroke-width="2"/>
  <circle cx="58" cy="15" r="3" fill="currentColor"/>
  <line x1="58" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  pushbutton: {
    viewBox: "0 0 80 40",
    svg: `<svg viewBox="0 0 80 40" xmlns="http://www.w3.org/2000/svg">
  <line x1="0" y1="30" x2="26" y2="30" stroke="currentColor" stroke-width="2"/>
  <circle cx="26" cy="30" r="3" fill="currentColor"/>
  <line x1="26" y1="26" x2="26" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="18" y1="18" x2="34" y2="18" stroke="currentColor" stroke-width="2.5"/>
  <line x1="46" y1="26" x2="46" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="38" y1="18" x2="54" y2="18" stroke="currentColor" stroke-width="2.5"/>
  <circle cx="46" cy="30" r="3" fill="currentColor"/>
  <line x1="46" y1="30" x2="80" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="36" y1="8" x2="36" y2="14" stroke="currentColor" stroke-width="2"/>
  <circle cx="36" cy="6" r="4" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "e-stop": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="40" cy="20" rx="22" ry="12" fill="#1a1f2e" stroke="currentColor" stroke-width="2.5"/>
  <text x="40" y="24" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">STOP</text>
  <line x1="40" y1="32" x2="40" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="10" y1="48" x2="30" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="50" y1="42" x2="70" y2="48" stroke="currentColor" stroke-width="2"/>
  <circle cx="10" cy="50" r="3" fill="currentColor"/>
  <circle cx="70" cy="50" r="3" fill="currentColor"/>
  <line x1="0" y1="50" x2="10" y2="50" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="50" x2="80" y2="50" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── SENSORS ───────────────────────────────────────────────────────────────

  "temperature-sensor": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="60" height="50" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="21" text-anchor="middle" fill="currentColor" font-size="8" font-weight="bold" font-family="monospace">TEMP</text>
  <text x="40" y="31" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">SENSOR</text>
  <circle cx="40" cy="46" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="40" y1="34" x2="40" y2="41" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "pressure-sensor": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="8" font-weight="bold" font-family="monospace">PRES</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">SENSOR</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "current-sensor": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="8" font-weight="bold" font-family="monospace">CURR</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">SENSR</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "voltage-sensor": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="8" font-weight="bold" font-family="monospace">VOLT</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">SENSR</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "analog-sensor": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">ANA</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">SENSOR</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "digital-sensor": {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">DIG</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="7" font-family="monospace">SENSOR</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── MEASUREMENT ───────────────────────────────────────────────────────────

  voltmeter: {
    viewBox: "0 0 60 60",
    svg: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="24" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="30" y="35" text-anchor="middle" fill="currentColor" font-size="16" font-weight="bold" font-family="monospace">V</text>
  <line x1="0" y1="30" x2="6" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="54" y1="30" x2="60" y2="30" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  ammeter: {
    viewBox: "0 0 60 60",
    svg: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="24" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="30" y="35" text-anchor="middle" fill="currentColor" font-size="16" font-weight="bold" font-family="monospace">A</text>
  <line x1="0" y1="30" x2="6" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="54" y1="30" x2="60" y2="30" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── COMMUNICATION ─────────────────────────────────────────────────────────

  uart: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="34" text-anchor="middle" fill="currentColor" font-size="11" font-weight="bold" font-family="monospace">UART</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  rs485: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="34" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">RS485</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  can: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="28" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold" font-family="monospace">CAN</text>
  <text x="40" y="40" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace">BUS</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  spi: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">SPI</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  i2c: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">I2C</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  ethernet: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">ETH</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── CONNECTORS ────────────────────────────────────────────────────────────

  connector: {
    viewBox: "0 0 60 80",
    svg: `<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="5" width="40" height="70" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="30" y="40" text-anchor="middle" fill="currentColor" font-size="9" font-weight="bold" font-family="monospace">CON</text>
  <line x1="0" y1="18" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="30" x2="10" y2="30" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="42" x2="10" y2="42" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="54" x2="10" y2="54" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="66" x2="10" y2="66" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  "terminal-block": {
    viewBox: "0 0 60 50",
    svg: `<svg viewBox="0 0 60 50" xmlns="http://www.w3.org/2000/svg">
  <rect x="5" y="5" width="50" height="40" rx="2" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <circle cx="20" cy="25" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="40" cy="25" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="17" y1="22" x2="23" y2="28" stroke="currentColor" stroke-width="1"/>
  <line x1="23" y1="22" x2="17" y2="28" stroke="currentColor" stroke-width="1"/>
  <line x1="37" y1="22" x2="43" y2="28" stroke="currentColor" stroke-width="1"/>
  <line x1="43" y1="22" x2="37" y2="28" stroke="currentColor" stroke-width="1"/>
  <line x1="0" y1="25" x2="5" y2="25" stroke="currentColor" stroke-width="2"/>
  <line x1="55" y1="25" x2="60" y2="25" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },

  // ── DEFAULT / FALLBACK ────────────────────────────────────────────────────

  _default: {
    viewBox: "0 0 80 60",
    svg: `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="60" height="44" rx="3" fill="#1a1f2e" stroke="currentColor" stroke-width="2"/>
  <text x="40" y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="bold" font-family="monospace">IC</text>
  <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="20" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="70" y1="40" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
</svg>`,
  },
};

export function getSymbol(type: string): SymbolDef {
  return S[type] ?? S._default;
}
