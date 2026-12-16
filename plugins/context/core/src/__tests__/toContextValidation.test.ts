import { test, expect } from "vitest";
import { toContextValidation } from "../toContextValidation";

test("projects only the serializable validation fields", () => {
  const response = {
    severity: "error" as const,
    message: "Required",
    displayTarget: "field" as const,
    blocking: true,
    extra: "dropped",
  };

  expect(toContextValidation(response)).toStrictEqual({
    severity: "error",
    message: "Required",
    displayTarget: "field",
    blocking: true,
  });
});

test("leaves optional fields undefined when absent", () => {
  expect(
    toContextValidation({ severity: "warning", message: "Careful" }),
  ).toStrictEqual({
    severity: "warning",
    message: "Careful",
    displayTarget: undefined,
    blocking: undefined,
  });
});
