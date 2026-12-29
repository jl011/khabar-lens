import { describe, expect, it } from "vitest";

import { aggregateWordScores, buildSegments } from "@/lib/analyze";

describe("word-level attribution", () => {
  it("sums every piece scored for the same word into one value", () => {
    const totals = aggregateWordScores([
      { word: "Shocking", score: 0.4 },
      { word: "shocking!", score: 0.2 },
      { word: "confirmed", score: -0.3 },
    ]);

    expect(totals.get("shocking")).toBeCloseTo(0.6);
    expect(totals.get("confirmed")).toBeCloseTo(-0.3);
  });

  it("attaches scores to matching words in the text, punctuation and Hindi included", () => {
    const segments = buildSegments("SHOCKING: वायरस खत्म!", [
      { word: "shocking", score: 0.5 },
      { word: "खत्म", score: 0.7 },
    ]);

    expect(segments.map((s) => s.text).join("")).toBe("SHOCKING: वायरस खत्म!");
    expect(segments.find((s) => s.text === "SHOCKING:")?.score).toBe(0.5);
    expect(segments.find((s) => s.text === "वायरस")?.score).toBe(0);
    expect(segments.find((s) => s.text === "खत्म!")?.score).toBe(0.7);
  });
});
