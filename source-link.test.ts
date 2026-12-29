import { describe, expect, it } from "vitest";
import { sourceLinkSchema } from "@/lib/source-link";

describe("optional source link", () => {
  it("allows no source", () => {
    expect(sourceLinkSchema.parse("  ")).toBe("");
  });
  it("accepts and trims a complete web link", () => {
    expect(sourceLinkSchema.parse(" https://www.nasa.gov/article?ref=news ")).toBe("https://www.nasa.gov/article?ref=news");
    expect(sourceLinkSchema.safeParse("http://example.com/news").success).toBe(true);
  });
  it("rejects unsafe protocols, incomplete links and embedded credentials", () => {
    for (const value of ["javascript:alert(1)", "data:text/html,test", "example.com", "https://user:password@example.com"]) {
      expect(sourceLinkSchema.safeParse(value).success).toBe(false);
    }
  });
  it("rejects oversized links", () => {
    expect(sourceLinkSchema.safeParse(`https://example.com/${"a".repeat(2048)}`).success).toBe(false);
  });
});