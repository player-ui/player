import { describe, test, expect, vi, beforeEach } from "vitest";
import { liftHandlers } from "../handlers/liftHandlers";
import { isHandlerEntry } from "../handlers/isHandlerEntry";
import { ACTION_HANDLERS_KEY, DATA_HANDLERS_KEY } from "../handlers/keywords";

vi.mock("../handlers/isHandlerEntry", () => ({ isHandlerEntry: vi.fn() }));

const good = { id: "g", handler: () => 1 };
const other = { id: "o", handler: () => 2 };
const bad = { id: 5 };

describe("liftHandlers", () => {
  beforeEach(() => {
    vi.mocked(isHandlerEntry).mockReset();
    vi.mocked(isHandlerEntry).mockImplementation(
      (value) => value === good || value === other,
    );
  });

  test("splits both reserved keys from the entry", () => {
    const entry = {
      id: "a",
      type: "t",
      label: "x",
      [DATA_HANDLERS_KEY]: [good],
      [ACTION_HANDLERS_KEY]: [other],
    };
    const result = liftHandlers(entry);
    expect(result.entry).toStrictEqual({ id: "a", type: "t", label: "x" });
    expect(result.dataHandlers).toStrictEqual([good]);
    expect(result.actionHandlers).toStrictEqual([other]);
    expect(result.invalid).toBe(0);
    expect(isHandlerEntry).toHaveBeenCalledTimes(2);
  });

  test("does not mutate the input entry", () => {
    const entry = { id: "a", type: "t", [DATA_HANDLERS_KEY]: [good] };
    const copy = { ...entry };
    liftHandlers(entry);
    expect(entry).toStrictEqual(copy);
    expect(entry[DATA_HANDLERS_KEY]).toStrictEqual([good]);
  });

  test("returns empty lists when the entry has no reserved keys", () => {
    const result = liftHandlers({ id: "a", type: "t", label: "x" });
    expect(result.entry).toStrictEqual({ id: "a", type: "t", label: "x" });
    expect(result.dataHandlers).toStrictEqual([]);
    expect(result.actionHandlers).toStrictEqual([]);
    expect(result.invalid).toBe(0);
    expect(isHandlerEntry).not.toHaveBeenCalled();
  });

  test("drops a reserved key that is not an array", () => {
    const result = liftHandlers({
      id: "a",
      type: "t",
      [DATA_HANDLERS_KEY]: "junk",
    });
    expect(result.entry).toStrictEqual({ id: "a", type: "t" });
    expect(DATA_HANDLERS_KEY in result.entry).toBe(false);
    expect(result.dataHandlers).toStrictEqual([]);
    expect(result.invalid).toBe(1);
    expect(isHandlerEntry).not.toHaveBeenCalled();
  });

  test("keeps valid items and counts invalid ones", () => {
    const result = liftHandlers({
      id: "a",
      type: "t",
      [ACTION_HANDLERS_KEY]: [good, bad, other],
    });
    expect(result.actionHandlers).toStrictEqual([good, other]);
    expect(result.invalid).toBe(1);
    expect(isHandlerEntry).toHaveBeenCalledTimes(3);
    expect(isHandlerEntry).toHaveBeenCalledWith(bad);
  });
});
