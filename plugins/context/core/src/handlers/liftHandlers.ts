import type { AssetContext } from "../asset-descriptor";
import { isHandlerEntry } from "./isHandlerEntry";
import { ACTION_HANDLERS_KEY, DATA_HANDLERS_KEY } from "./keywords";
import type { HandlerEntry } from "./types";

/** The result of lifting the reserved handler keys off an asset entry. */
export type LiftedHandlers = {
  /** The entry without the reserved handler keys. */
  entry: AssetContext;
  dataHandlers: HandlerEntry[];
  actionHandlers: HandlerEntry[];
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

  let invalid = 0;
  const lift = (value: unknown): HandlerEntry[] => {
    if (value === undefined) {
      return [];
    }

    if (!Array.isArray(value)) {
      invalid += 1;
      return [];
    }

    const kept: HandlerEntry[] = [];
    for (const item of value) {
      if (isHandlerEntry(item)) {
        kept.push(item);
      } else {
        invalid += 1;
      }
    }

    return kept;
  };

  const dataHandlers = lift(entry[DATA_HANDLERS_KEY]);
  const actionHandlers = lift(entry[ACTION_HANDLERS_KEY]);

  return { entry: rest, dataHandlers, actionHandlers, invalid };
}
