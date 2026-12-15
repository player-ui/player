import type { BindingParser, ValidationController } from "@player-ui/player";
import type { GetValidationAction } from "./state-plugin";
import { toContextValidation } from "./toContextValidation";

/**
 * Bind a get-validation action to a validation controller. The string binding
 * is parsed (read-only, so reads never write to the model) with the same
 * binding parser the view and data flow use.
 */
export const createGetValidationAction =
  (
    validationController: Pick<ValidationController, "getValidationForBinding">,
    parser: Pick<BindingParser, "parse">,
  ): GetValidationAction =>
  (binding) => {
    const all =
      validationController
        .getValidationForBinding(parser.parse(binding, { readOnly: true }))
        ?.getAll() ?? [];

    return all.map(toContextValidation);
  };
