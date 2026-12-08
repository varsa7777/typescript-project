import { describe, it, expect } from "vitest";
import { createPost } from "../src/posts";

describe("Posts", () => {
  it("should create a post", () => {
    const post = {
      id: 1,
      title: "My first post",
      content: "Hello world",
      userId: 1
    };

    expect(createPost(post)).toEqual(post);
  });
});