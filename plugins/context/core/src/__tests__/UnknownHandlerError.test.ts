import { test, expect } from "vitest";
import { UnknownHandlerError } from "../handlers/UnknownHandlerError";

test("carries the id and a readable message", () => {
  const error = new UnknownHandlerError("a1");
  expect(error).toBeInstanceOf(Error);
  expect(error.name).toBe("UnknownHandlerError");
  expect(error.id).toBe("a1");
  expect(error.message).toBe('No handler registered for id "a1"');
});
