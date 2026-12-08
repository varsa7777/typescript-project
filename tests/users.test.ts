import { describe, it, expect } from "vitest";
import { createUser } from "../src/users";

describe("Users", () => {
  it("should create a user", () => {
    const user = {
      id: 1,
      name: "Alice",
      email: "alice@example.com"
    };

    expect(createUser(user)).toEqual(user);
  });
});