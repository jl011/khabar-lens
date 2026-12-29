import { describe, expect, it, vi } from "vitest";

import { OwnKeyError, ownKeyConfig, requestOwnKeyAnalysis } from "@/lib/own-key.server";

describe("own AI key outside Lovable", () => {
  it("is off when no key is set", () => {
    expect(ownKeyConfig({})).toBeNull();
    expect(ownKeyConfig({ GEMINI_API_KEY: "  " })).toBeNull();
  });

  it("prefers a Gemini key and lets the model be overridden", () => {
    expect(ownKeyConfig({ GEMINI_API_KEY: "g" })?.model).toBe("gemini-3.5-flash-lite");
    const config = ownKeyConfig({ GEMINI_API_KEY: "g", OPENAI_API_KEY: "o", GEMINI_MODEL: "gemini-x" });
    expect(config?.provider).toBe("gemini");
    expect(config?.model).toBe("gemini-x");
    expect(ownKeyConfig({ OPENAI_API_KEY: "o" })?.provider).toBe("openai");
  });

  it("sends the text with the key and returns the model's JSON text", async () => {
    const fetchImpl = vi.fn(async () =>
      new Response(JSON.stringify({ choices: [{ message: { content: '{"a":1}' } }] }), { status: 200 }),
    );
    const config = ownKeyConfig({ GEMINI_API_KEY: "secret-key" });
    if (!config) throw new Error("expected config");
    const out = await requestOwnKeyAnalysis(config, "rules", "some news", { type: "object" }, fetchImpl as unknown as typeof fetch);
    expect(out).toBe('{"a":1}');
    const call = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(call[0]).toContain("generativelanguage.googleapis.com");
    expect((call[1].headers as Record<string, string>)["Authorization"]).toBe("Bearer secret-key");
    expect(JSON.parse(String(call[1].body)).messages[1].content).toBe("some news");
  });

  it("reports a rejected key by status", async () => {
    const fetchImpl = vi.fn(async () => new Response("bad key", { status: 401 }));
    const config = ownKeyConfig({ OPENAI_API_KEY: "k" });
    if (!config) throw new Error("expected config");
    await expect(
      requestOwnKeyAnalysis(config, "r", "t", {}, fetchImpl as unknown as typeof fetch),
    ).rejects.toMatchObject({ status: 401 } satisfies Partial<OwnKeyError>);
  });
});
