import { describe, test, expect } from "vitest";
import { isHandlerEntry } from "../handlers/isHandlerEntry";

describe("isHandlerEntry", () => {
  test("accepts an id and a function", () => {
    expect(isHandlerEntry({ id: "a", handler: () => 1 })).toBe(true);
  });

  test("rejects a missing id, a non-string id, a missing handler and a non-function handler", () => {
    expect(isHandlerEntry({ handler: () => 1 })).toBe(false);
    expect(isHandlerEntry({ id: 1, handler: () => 1 })).toBe(false);
    expect(isHandlerEntry({ id: "a" })).toBe(false);
    expect(isHandlerEntry({ id: "a", handler: "nope" })).toBe(false);
  });

  test("rejects null and non-objects", () => {
    expect(isHandlerEntry(null)).toBe(false);
    expect(isHandlerEntry(undefined)).toBe(false);
    expect(isHandlerEntry("a")).toBe(false);
    expect(isHandlerEntry(3)).toBe(false);
  });
});
