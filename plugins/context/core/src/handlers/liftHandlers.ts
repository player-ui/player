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

  const [data, action] = [DATA_HANDLERS_KEY, ACTION_HANDLERS_KEY].map(
    (key): { handlers: HandlerEntry[]; invalid: number } => {
      const value = entry[key];
      if (value === undefined) {
        return { handlers: [], invalid: 0 };
      }

      if (!Array.isArray(value)) {
        return { handlers: [], invalid: 1 };
      }

      const handlers = value.filter((item): item is HandlerEntry =>
        isHandlerEntry(item),
      );
      return { handlers, invalid: value.length - handlers.length };
    },
  );

  return {
    entry: rest,
    dataHandlers: data.handlers,
    actionHandlers: action.handlers,
    invalid: data.invalid + action.invalid,
  };
}
