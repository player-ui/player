import { describe, test, expect, vi, beforeEach } from "vitest";
import { liftEntries } from "../handlers/liftEntries";
import { isHandlerEntry } from "../handlers/isHandlerEntry";

vi.mock("../handlers/isHandlerEntry", () => ({ isHandlerEntry: vi.fn() }));

const good = { id: "g", handler: () => 1 };
const bad = { id: 5 };

describe("liftEntries", () => {
  beforeEach(() => {
    vi.mocked(isHandlerEntry).mockReset();
    vi.mocked(isHandlerEntry).mockImplementation((value) => value === good);
  });

  test("keeps the well-formed entries and counts the rest", () => {
    expect(liftEntries([good, bad])).toStrictEqual({
      handlers: [good],
      invalid: 1,
    });
    expect(isHandlerEntry).toHaveBeenCalledTimes(2);
  });

  test("treats an absent value as empty without checking", () => {
    expect(liftEntries(undefined)).toStrictEqual({ handlers: [], invalid: 0 });
    expect(isHandlerEntry).not.toHaveBeenCalled();
  });

  test("counts a non-array value as one invalid item", () => {
    expect(liftEntries("nope")).toStrictEqual({ handlers: [], invalid: 1 });
    expect(isHandlerEntry).not.toHaveBeenCalled();
  });
});
