// Direct provider path when the site owner sets GEMINI_API_KEY or OPENAI_API_KEY
// (in Lovable Secrets or in another host's environment variables such as Netlify).

export type OwnKeyConfig = { provider: "gemini" | "openai"; url: string; apiKey: string; model: string };

type Env = Record<string, string | undefined>;

export function ownKeyConfig(env: Env): OwnKeyConfig | null {
  const gemini = env["GEMINI_API_KEY"]?.trim();
  if (gemini) {
    return {
      provider: "gemini",
      url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      apiKey: gemini,
      model: env["GEMINI_MODEL"]?.trim() || "gemini-3.5-flash-lite",
    };
  }
  const openai = env["OPENAI_API_KEY"]?.trim();
  if (openai) {
    return {
      provider: "openai",
      url: "https://api.openai.com/v1/chat/completions",
      apiKey: openai,
      model: env["OPENAI_MODEL"]?.trim() || "gpt-6-astra",
    };
  }
  return null;
}

export class OwnKeyError extends Error {
  constructor(public status: number) {
    super(`Own-key analysis request failed with status ${status}`);
  }
}

/** Returns the model's JSON text. Throws OwnKeyError on a non-OK provider response. */
export async function requestOwnKeyAnalysis(
  config: OwnKeyConfig,
  instructions: string,
  text: string,
  schema: Record<string, unknown>,
  fetchImpl: typeof fetch = fetch,
): Promise<string> {
  const response = await fetchImpl(config.url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: "system", content: instructions },
        { role: "user", content: text },
      ],
      response_format: {
        type: "json_schema",
        json_schema: { name: "news_analysis", strict: true, schema },
      },
    }),
  });
  if (!response.ok) {
    const body = (await response.text()).replaceAll(config.apiKey, "[redacted]");
    console.error(`Own-key analysis failed [${config.provider} ${response.status}]: ${body.slice(0, 500)}`);
    throw new OwnKeyError(response.status);
  }
  const payload = (await response.json()) as { choices?: { message?: { content?: unknown } }[] };
  const content = payload.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new OwnKeyError(response.status);
  return content;
}
