export type {
  ComponentType,
  PinDirection,
  Pin,
  ComponentValue,
  Component,
  Net,
  CircuitCategory,
  CircuitMetadata,
  Circuit,
  AgentIntent,
  ValidationError,
  ValidationResult,
} from "./types";

export {
  CircuitSchema,
  validateStructure,
  validateElectrical,
  validateCircuit,
} from "./validation";
