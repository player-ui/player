import type { HandlerEntry } from "./types";

/** True for an object with a string `id` and a function `handler`. */
export function isHandlerEntry(value: unknown): value is HandlerEntry {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "handler" in value &&
    typeof value.handler === "function"
  );
}
