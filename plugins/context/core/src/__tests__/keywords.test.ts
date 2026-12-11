import { expect, test } from "vitest";
import { ACTION_HANDLERS_KEY, DATA_HANDLERS_KEY } from "../handlers/keywords";

test("reserved handler keys keep their published names", () => {
  expect(DATA_HANDLERS_KEY).toBe("$dataHandlers");
  expect(ACTION_HANDLERS_KEY).toBe("$actionHandlers");
});
