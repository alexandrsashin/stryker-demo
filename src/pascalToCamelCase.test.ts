import { describe, it, expect } from "vitest";
import { pascalToCamelCase } from "./pascalToCamelCase";

describe("pascalToCamelCase", () => {
  it("empty string should return empty string", () => {
    expect(pascalToCamelCase("")).toBe("");
  });

  it("should convert PascalCase to camelCase", () => {
    expect(pascalToCamelCase("PascalCase")).toBe("pascalCase");
  });
});
