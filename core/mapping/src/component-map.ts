// =============================================================================
// Component Mapping — single source for KiCad symbols, footprints, and SPICE models
// =============================================================================

import type { ComponentType } from "@amperon/schema";

export interface ComponentMapping {
  kicadSymbol: string;
  kicadFootprint: string;
  spiceModel?: string;
  description: string;
}

// ---------------------------------------------------------------------------
// Default mappings — KiCad 8.x library conventions
// ---------------------------------------------------------------------------

const COMPONENT_MAP: Record<ComponentType, ComponentMapping> = {
  resistor: {
    kicadSymbol: "Device:R",
    kicadFootprint: "Resistor_SMD:R_0603_1608Metric",
    spiceModel: "R",
    description: "Resistor",
  },
  capacitor: {
    kicadSymbol: "Device:C",
    kicadFootprint: "Capacitor_SMD:C_0603_1608Metric",
    spiceModel: "C",
    description: "Capacitor",
  },
  inductor: {
    kicadSymbol: "Device:L",
    kicadFootprint: "Inductor_SMD:L_0805_2012Metric",
    spiceModel: "L",
    description: "Inductor",
  },
  diode: {
    kicadSymbol: "Device:D",
    kicadFootprint: "Diode_SMD:D_SOD-123",
    spiceModel: "D",
    description: "Diode",
  },
  led: {
    kicadSymbol: "Device:LED",
    kicadFootprint: "LED_SMD:LED_0603_1608Metric",
    spiceModel: "D",
    description: "LED",
  },
  mosfet_n: {
    kicadSymbol: "Device:Q_NMOS_GDS",
    kicadFootprint: "Package_TO_SOT_SMD:SOT-23",
    description: "N-Channel MOSFET",
  },
  mosfet_p: {
    kicadSymbol: "Device:Q_PMOS_GDS",
    kicadFootprint: "Package_TO_SOT_SMD:SOT-23",
    description: "P-Channel MOSFET",
  },
  bjt_npn: {
    kicadSymbol: "Device:Q_NPN_BCE",
    kicadFootprint: "Package_TO_SOT_SMD:SOT-23",
    description: "NPN BJT",
  },
  bjt_pnp: {
    kicadSymbol: "Device:Q_PNP_BCE",
    kicadFootprint: "Package_TO_SOT_SMD:SOT-23",
    description: "PNP BJT",
  },
  op_amp: {
    kicadSymbol: "Amplifier_Operational:LM358",
    kicadFootprint: "Package_SO:SOIC-8_3.9x4.9mm_P1.27mm",
    description: "Operational Amplifier",
  },
  voltage_regulator: {
    kicadSymbol: "Regulator_Linear:LM7805_TO220",
    kicadFootprint: "Package_TO_SOT_THT:TO-220-3_Vertical",
    description: "Voltage Regulator",
  },
  ic: {
    kicadSymbol: "Device:IC",
    kicadFootprint: "Package_SO:SOIC-8_3.9x4.9mm_P1.27mm",
    description: "Integrated Circuit",
  },
  connector: {
    kicadSymbol: "Connector:Conn_01x02_Pin",
    kicadFootprint: "Connector_PinHeader_2.54mm:PinHeader_1x02_P2.54mm_Vertical",
    description: "Connector",
  },
  ground: {
    kicadSymbol: "power:GND",
    kicadFootprint: "",
    description: "Ground Symbol",
  },
  power_supply: {
    kicadSymbol: "power:VCC",
    kicadFootprint: "",
    description: "Power Supply",
  },
};

export function getMapping(type: ComponentType): ComponentMapping {
  return COMPONENT_MAP[type];
}

export function getAllMappings(): Record<ComponentType, ComponentMapping> {
  return { ...COMPONENT_MAP };
}
