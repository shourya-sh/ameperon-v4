// =============================================================================
// Circuit Builder — fluent API for constructing valid circuits deterministically
// =============================================================================

import type { Circuit, Component, Net, Pin, PinDirection, ComponentType, ComponentValue, CircuitCategory } from "@amperon/schema";
import { v4 as uuid } from "./uuid";

export class CircuitBuilder {
  private components: Component[] = [];
  private nets: Net[] = [];
  private designatorCounters: Record<string, number> = {};
  private name: string;
  private description: string;
  private category: CircuitCategory;

  constructor(name: string, description: string, category: CircuitCategory) {
    this.name = name;
    this.description = description;
    this.category = category;
  }

  // -------------------------------------------------------------------------
  // Designator allocation
  // -------------------------------------------------------------------------

  private nextDesignator(prefix: string): string {
    const count = (this.designatorCounters[prefix] ?? 0) + 1;
    this.designatorCounters[prefix] = count;
    return `${prefix}${count}`;
  }

  // -------------------------------------------------------------------------
  // Component creation helpers
  // -------------------------------------------------------------------------

  addComponent(
    type: ComponentType,
    designatorPrefix: string,
    pins: { name: string; direction: PinDirection }[],
    value?: ComponentValue,
    meta?: Record<string, string>
  ): Component {
    const compId = uuid();
    const component: Component = {
      id: compId,
      type,
      designator: this.nextDesignator(designatorPrefix),
      value,
      pins: pins.map((p) => ({
        id: uuid(),
        name: p.name,
        direction: p.direction,
        netId: null,
      })),
      metadata: meta ?? {},
    };
    this.components.push(component);
    return component;
  }

  addResistor(ohms: number, rating?: string): Component {
    return this.addComponent("resistor", "R", [
      { name: "1", direction: "passive" },
      { name: "2", direction: "passive" },
    ], { nominal: ohms, unit: "Ω", rating });
  }

  addCapacitor(farads: number, rating?: string): Component {
    return this.addComponent("capacitor", "C", [
      { name: "pos", direction: "passive" },
      { name: "neg", direction: "passive" },
    ], { nominal: farads, unit: "F", rating });
  }

  addInductor(henries: number, rating?: string): Component {
    return this.addComponent("inductor", "L", [
      { name: "in", direction: "passive" },
      { name: "out", direction: "passive" },
    ], { nominal: henries, unit: "H", rating });
  }

  addDiode(): Component {
    return this.addComponent("diode", "D", [
      { name: "anode", direction: "passive" },
      { name: "cathode", direction: "passive" },
    ]);
  }

  addLed(color?: string): Component {
    return this.addComponent("led", "D", [
      { name: "anode", direction: "passive" },
      { name: "cathode", direction: "passive" },
    ], undefined, color ? { color } : {});
  }

  addNMosfet(): Component {
    return this.addComponent("mosfet_n", "M", [
      { name: "gate", direction: "input" },
      { name: "drain", direction: "bidirectional" },
      { name: "source", direction: "bidirectional" },
    ]);
  }

  addPMosfet(): Component {
    return this.addComponent("mosfet_p", "M", [
      { name: "gate", direction: "input" },
      { name: "drain", direction: "bidirectional" },
      { name: "source", direction: "bidirectional" },
    ]);
  }

  addGround(): Component {
    return this.addComponent("ground", "GND", [
      { name: "gnd", direction: "power" },
    ]);
  }

  addPowerSupply(voltage: number): Component {
    return this.addComponent("power_supply", "V", [
      { name: "pos", direction: "power" },
      { name: "neg", direction: "power" },
    ], { nominal: voltage, unit: "V" });
  }

  addVoltageRegulator(partNumber?: string): Component {
    return this.addComponent("voltage_regulator", "U", [
      { name: "VIN", direction: "input" },
      { name: "VOUT", direction: "output" },
      { name: "GND", direction: "power" },
      { name: "EN", direction: "input" },
      { name: "FB", direction: "input" },
    ], undefined, partNumber ? { partNumber } : {});
  }

  // -------------------------------------------------------------------------
  // Net creation
  // -------------------------------------------------------------------------

  connect(netName: string, ...pinRefs: { component: Component; pinName: string }[]): Net {
    const netId = uuid();
    const pins: Net["pins"] = [];

    for (const ref of pinRefs) {
      const pin = ref.component.pins.find((p) => p.name === ref.pinName);
      if (!pin) {
        throw new Error(
          `Pin "${ref.pinName}" not found on component ${ref.component.designator}`
        );
      }
      pin.netId = netId;
      pins.push({ componentId: ref.component.id, pinId: pin.id });
    }

    const net: Net = { id: netId, name: netName, pins };
    this.nets.push(net);
    return net;
  }

  // -------------------------------------------------------------------------
  // Build
  // -------------------------------------------------------------------------

  build(): Circuit {
    return {
      id: uuid(),
      metadata: {
        name: this.name,
        description: this.description,
        category: this.category,
        tags: [],
        createdAt: new Date().toISOString(),
        version: "1.0.0",
      },
      components: this.components,
      nets: this.nets,
    };
  }
}
