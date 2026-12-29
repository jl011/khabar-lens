import { z } from "zod";

export const MAX_CHARS = 1500;

export const analyzeInputSchema = z.object({
  text: z
    .string()
    .trim()
    .min(10, { message: "Enter at least a sentence of news text." })
    .max(MAX_CHARS, { message: `Keep the text under ${MAX_CHARS} characters.` }),
});

export type WordScore = { word: string; score: number };

export type Analysis = {
  language: "English" | "Hindi" | "Mixed";
  /** Estimated probability that the text is fake, from 0 to 1. */
  fakeProbability: number;
  /** Influential words; a positive score pushes towards Fake, a negative one towards Real. */
  words: WordScore[];
  summary: string;
};

export type AnalyzeResult = { ok: true; analysis: Analysis } | { ok: false; error: string };

export type Segment = { text: string; score: number };

/** Lower-cases a word and drops surrounding punctuation, so "Shocking!" matches "shocking". */
export function normalizeWord(word: string): string {
  return word
    .normalize("NFC")
    .toLowerCase()
    .replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, "");
}

/**
 * Whole-word attribution, as in equation (1) of the report: every piece scored for
 * the same word is summed, so each whitespace-separated word gets one signed value.
 */
export function aggregateWordScores(words: WordScore[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const { word, score } of words) {
    for (const part of word.split(/\s+/)) {
      const key = normalizeWord(part);
      if (!key) continue;
      totals.set(key, (totals.get(key) ?? 0) + score);
    }
  }
  return totals;
}

/** Splits the text into words and gaps, attaching each word's summed score (0 when none). */
export function buildSegments(text: string, words: WordScore[]): Segment[] {
  const totals = aggregateWordScores(words);
  return text
    .split(/(\s+)/)
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, score: totals.get(normalizeWord(part)) ?? 0 }));
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
