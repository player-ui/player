import type { DataController } from "@player-ui/player";
import type { GetDataAction } from "./state-plugin";

/**
 * Bind a get-data action to a concrete data controller. String bindings go
 * through the controller, which applies the binding parser (nested and query
 * segments), default values and formatting.
 */
export const createGetDataAction =
  (dataController: Pick<DataController, "get">): GetDataAction =>
  (binding, options) =>
    dataController.get(binding, options);
