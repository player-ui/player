import { test, expect } from "vitest";
import { nameOfContextKey } from "../key";
import {
  callActionHandlerContextKey,
  callDataHandlerContextKey,
} from "../handlers/keys";

test("keys have stable names native consumers can read by", () => {
  expect(nameOfContextKey(callDataHandlerContextKey)).toBe(
    "player.handlers.callData",
  );
  expect(nameOfContextKey(callActionHandlerContextKey)).toBe(
    "player.handlers.callAction",
  );
});
