import { defineContextKey } from "../key";

/** Calls the data handler registered under an id with a value. */
export const callDataHandlerContextKey = defineContextKey<
  (id: string, value: unknown) => unknown
>("player.handlers.callData", "Call a data handler by id");

/** Calls the action handler registered under an id. */
export const callActionHandlerContextKey = defineContextKey<
  (id: string) => unknown
>("player.handlers.callAction", "Call an action handler by id");
