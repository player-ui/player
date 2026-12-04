import { describe, test, expect } from "vitest";
import { HandlerRegistry } from "../handlers/HandlerRegistry";
import { UnknownHandlerError } from "../handlers/UnknownHandlerError";
import type { ActionHandler } from "../handlers/types";

describe("HandlerRegistry", () => {
  test("returns a registered handler by id", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const a = () => "a";
    registry.register("o", [{ id: "a", handler: a }]);
    expect(registry.require("a")).toBe(a);
  });

  test("throws UnknownHandlerError for an unknown id", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    expect(() => registry.require("x")).toThrow(UnknownHandlerError);
    expect(() => registry.require("x")).toThrow(
      expect.objectContaining({ id: "x" }),
    );
  });

  test("an owner can register several handlers", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const a = () => "a";
    const b = () => "b";
    registry.register("o", [
      { id: "a", handler: a },
      { id: "b", handler: b },
    ]);
    expect(registry.require("a")).toBe(a);
    expect(registry.require("b")).toBe(b);
  });

  test("registering again replaces the owner's earlier handlers", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const a = () => "a";
    const b = () => "b";
    const a2 = () => "a2";
    registry.register("o", [
      { id: "a", handler: a },
      { id: "b", handler: b },
    ]);
    registry.register("o", [{ id: "a", handler: a2 }]);
    expect(registry.require("a")).toBe(a2);
    expect(() => registry.require("b")).toThrow(UnknownHandlerError);
  });

  test("release removes the owner's handlers", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    registry.register("o", [{ id: "a", handler: () => "a" }]);
    registry.release("o");
    expect(() => registry.require("a")).toThrow(UnknownHandlerError);
  });

  test("a later owner replaces an earlier one with the same id", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const first = () => "first";
    const second = () => "second";
    registry.register("A", [{ id: "x", handler: first }]);
    registry.register("B", [{ id: "x", handler: second }]);
    expect(registry.require("x")).toBe(second);
  });

  test("releasing the earlier owner leaves the later owner's handler", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const second = () => "second";
    registry.register("A", [{ id: "x", handler: () => "first" }]);
    registry.register("B", [{ id: "x", handler: second }]);
    registry.release("A");
    expect(registry.require("x")).toBe(second);
  });

  test("re-registering the earlier owner does not remove ids taken over by a later owner", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const second = () => "second";
    const aY = () => "aY";
    registry.register("A", [{ id: "x", handler: () => "first" }]);
    registry.register("B", [{ id: "x", handler: second }]);
    registry.register("A", [{ id: "y", handler: aY }]);
    expect(registry.require("x")).toBe(second);
    expect(registry.require("y")).toBe(aY);
  });

  test("an owner re-taking an id keeps it after the other owner releases", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const a2 = () => "a2";
    registry.register("A", [{ id: "x", handler: () => "a1" }]);
    registry.register("B", [{ id: "x", handler: () => "b" }]);
    registry.register("A", [{ id: "x", handler: a2 }]);
    registry.release("B");
    expect(registry.require("x")).toBe(a2);
    registry.release("A");
    expect(() => registry.require("x")).toThrow(UnknownHandlerError);
  });

  test("clear removes every handler", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    registry.register("o", [{ id: "a", handler: () => "a" }]);
    registry.register("p", [{ id: "b", handler: () => "b" }]);
    registry.clear();
    expect(() => registry.require("a")).toThrow(UnknownHandlerError);
    expect(() => registry.require("b")).toThrow(UnknownHandlerError);
  });

  test("releasing an unknown owner is a no-op", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const a = () => "a";
    registry.register("o", [{ id: "a", handler: a }]);
    expect(() => registry.release("nobody")).not.toThrow();
    expect(registry.require("a")).toBe(a);
  });

  test("a duplicate id within one register call resolves to the last entry", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    const last = () => "last";
    registry.register("o", [
      { id: "a", handler: () => "first" },
      { id: "a", handler: last },
    ]);
    expect(registry.require("a")).toBe(last);
    registry.release("o");
    expect(() => registry.require("a")).toThrow(UnknownHandlerError);
  });

  test("registering no entries clears the owner's earlier handlers", () => {
    const registry = new HandlerRegistry<ActionHandler>();
    registry.register("o", [{ id: "a", handler: () => "a" }]);
    registry.register("o", []);
    expect(() => registry.require("a")).toThrow(UnknownHandlerError);
  });
});
