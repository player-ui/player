import { test, expect, vitest } from "vitest";
import { createGetDataAction } from "../createGetDataAction";

test("delegates the binding string and options to the data controller", () => {
  const get = vitest.fn().mockReturnValue("value");
  const action = createGetDataAction({ get });

  expect(action("foo.bar", { formatted: true })).toBe("value");
  expect(get).toHaveBeenCalledTimes(1);
  expect(get).toHaveBeenCalledWith("foo.bar", { formatted: true });
});

test("passes undefined options through when none are given", () => {
  const get = vitest.fn();
  const action = createGetDataAction({ get });

  expect(action("foo")).toBeUndefined();
  expect(get).toHaveBeenCalledTimes(1);
  expect(get).toHaveBeenCalledWith("foo", undefined);
});
