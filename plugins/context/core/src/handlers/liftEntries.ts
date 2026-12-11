import { isHandlerEntry } from "./isHandlerEntry";
import type { HandlerEntry } from "./types";

/**
 * Keep the well-formed entries of one reserved key's value. The caller picks
 * `Entry` from the key; a function's arity cannot be checked at runtime. A
 * value that is not an array counts as one invalid item.
 */
export function liftEntries<Entry extends HandlerEntry>(
  value: unknown,
): { handlers: Entry[]; invalid: number } {
  if (value === undefined) {
    return { handlers: [], invalid: 0 };
  }

  if (!Array.isArray(value)) {
    return { handlers: [], invalid: 1 };
  }

  const handlers = value.filter((item): item is Entry => isHandlerEntry(item));
  return { handlers, invalid: value.length - handlers.length };
}
