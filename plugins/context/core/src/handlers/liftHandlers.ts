import type { AssetContext } from "../asset-descriptor";
import { liftEntries } from "./liftEntries";
import { ACTION_HANDLERS_KEY, DATA_HANDLERS_KEY } from "./keywords";
import type { ActionHandlerEntry, DataHandlerEntry } from "./types";

/** The result of lifting the reserved handler keys off an asset entry. */
export type LiftedHandlers = {
  /** The entry without the reserved handler keys. */
  entry: AssetContext;
  dataHandlers: DataHandlerEntry[];
  actionHandlers: ActionHandlerEntry[];
  /** Count of malformed handler items (or non-array reserved values) dropped. */
  invalid: number;
};

/**
 * Split the reserved handler keys off `entry`. The input is not mutated.
 * A reserved key that is not an array counts as one invalid item.
 */
export function liftHandlers(entry: AssetContext): LiftedHandlers {
  const rest: AssetContext = { ...entry };
  delete rest[DATA_HANDLERS_KEY];
  delete rest[ACTION_HANDLERS_KEY];

  const data = liftEntries<DataHandlerEntry>(entry[DATA_HANDLERS_KEY]);
  const action = liftEntries<ActionHandlerEntry>(entry[ACTION_HANDLERS_KEY]);

  return {
    entry: rest,
    dataHandlers: data.handlers,
    actionHandlers: action.handlers,
    invalid: data.invalid + action.invalid,
  };
}
