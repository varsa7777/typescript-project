import { describe, it, expect } from "vitest";
import { sayHello } from "../src/index";

describe("sayHello", () => {
  it("should return a greeting", () => {
    expect(sayHello("Alice")).toBe("Hello, Alice!");
  });
});