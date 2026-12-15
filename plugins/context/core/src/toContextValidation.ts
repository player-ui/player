import type { ValidationResponse } from "@player-ui/player";
import type { ContextValidation } from "./state-plugin";

/** Project a validation response to the serializable `ContextValidation` shape. */
export const toContextValidation = (
  validation: ValidationResponse,
): ContextValidation => ({
  severity: validation.severity,
  message: validation.message,
  displayTarget: validation.displayTarget,
  blocking: validation.blocking,
});
