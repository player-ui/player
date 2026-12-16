import { test, expect, vitest } from "vitest";
import { createGetValidationAction } from "../createGetValidationAction";
import { toContextValidation } from "../toContextValidation";

vitest.mock("../toContextValidation", () => ({
  toContextValidation: vitest.fn((v: { message: string }) => ({
    message: `projected:${v.message}`,
  })),
}));

test("parses the binding read-only and projects each validation", () => {
  const parsed = { parsed: true };
  const parse = vitest.fn().mockReturnValue(parsed);
  const getValidationForBinding = vitest.fn().mockReturnValue({
    getAll: () => [{ message: "one" }, { message: "two" }],
  });
  const action = createGetValidationAction(
    { getValidationForBinding },
    { parse },
  );

  expect(action("a.b")).toStrictEqual([
    { message: "projected:one" },
    { message: "projected:two" },
  ]);
  expect(parse).toHaveBeenCalledTimes(1);
  expect(parse).toHaveBeenCalledWith("a.b", { readOnly: true });
  expect(getValidationForBinding).toHaveBeenCalledTimes(1);
  expect(getValidationForBinding).toHaveBeenCalledWith(parsed);
  expect(toContextValidation).toHaveBeenCalledTimes(2);
});

test("returns an empty array when the binding has no tracked validation", () => {
  const parse = vitest.fn().mockReturnValue({});
  const getValidationForBinding = vitest.fn().mockReturnValue(undefined);
  const action = createGetValidationAction(
    { getValidationForBinding },
    { parse },
  );

  vitest.mocked(toContextValidation).mockClear();

  expect(action("missing")).toStrictEqual([]);
  expect(parse).toHaveBeenCalledWith("missing", { readOnly: true });
  expect(getValidationForBinding).toHaveBeenCalledTimes(1);
  expect(toContextValidation).not.toHaveBeenCalled();
});
