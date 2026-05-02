export type AiProvider = {
  provider: "gemini" | "openai";
  apiKey: string;
  model: string;
};

const GEMINI_TYPE_MAP: Record<string, string> = {
  object: "OBJECT",
  array: "ARRAY",
  string: "STRING",
  number: "NUMBER",
  integer: "INTEGER",
  boolean: "BOOLEAN",
};

export function getGeminiProvider(): AiProvider | null {
  const geminiKey = process.env.GEMINI_API?.trim() || process.env.GEMINI_API_KEY?.trim();

  return geminiKey
    ? {
        provider: "gemini",
        apiKey: geminiKey,
        model: process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash",
      }
    : null;
}

export function getConfiguredProvider(): AiProvider | null {
  const preferredProvider = process.env.AI_PROVIDER?.trim().toLowerCase();
  const geminiProvider = getGeminiProvider();
  const openAiKey =
    process.env.OPENAI_API?.trim() ||
    process.env.OPENAI_API_KEY?.trim() ||
    process.env.AI_API_KEY?.trim();

  const openAiProvider =
    openAiKey
      ? {
          provider: "openai" as const,
          apiKey: openAiKey,
          model:
            process.env.OPENAI_MODEL?.trim() ||
            process.env.AI_API_MODEL?.trim() ||
            "gpt-5-mini",
        }
      : null;

  if (preferredProvider === "openai" && openAiProvider) {
    return openAiProvider;
  }

  if (preferredProvider === "gemini" && geminiProvider) {
    return geminiProvider;
  }

  return geminiProvider ?? openAiProvider;
}

function parseJsonResponse(rawText: string) {
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");

  return JSON.parse(cleaned) as unknown;
}

function toGeminiSchema(schema: unknown): unknown {
  if (Array.isArray(schema)) {
    return schema.map((entry) => toGeminiSchema(entry));
  }

  if (!schema || typeof schema !== "object") {
    return schema;
  }

  return Object.fromEntries(
    Object.entries(schema)
      .filter(([key]) => key !== "additionalProperties")
      .map(([key, value]) => {
        if (key === "type" && typeof value === "string") {
          return [key, GEMINI_TYPE_MAP[value] ?? value];
        }

        return [key, toGeminiSchema(value)];
      }),
  );
}

async function callGeminiJson<T>({
  provider,
  prompt,
  instructions,
  responseSchema,
}: {
  provider: AiProvider;
  prompt: string;
  instructions: string;
  responseSchema?: Record<string, unknown>;
}) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${provider.model}:generateContent?key=${provider.apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: instructions }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          ...(responseSchema ? { responseSchema: toGeminiSchema(responseSchema) } : {}),
        },
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini request failed with ${response.status}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!text) {
    throw new Error("Gemini returned no text payload");
  }

  return parseJsonResponse(text) as T;
}

async function callOpenAiJson<T>({
  provider,
  prompt,
  instructions,
}: {
  provider: AiProvider;
  prompt: string;
  instructions: string;
}) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${provider.apiKey}`,
    },
    body: JSON.stringify({
      model: provider.model,
      reasoning: { effort: "low" },
      instructions,
      input: prompt,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with ${response.status}`);
  }

  const data = (await response.json()) as {
    output_text?: string;
    output?: Array<{
      content?: Array<{ text?: string }>;
    }>;
  };
  const outputText =
    data.output_text?.trim() ||
    data.output
      ?.flatMap((item) => item.content ?? [])
      .map((part) => part.text ?? "")
      .join("")
      .trim();

  if (!outputText) {
    throw new Error("OpenAI returned no text payload");
  }

  return parseJsonResponse(outputText) as T;
}

export async function callProviderJson<T>({
  provider,
  prompt,
  instructions,
  responseSchema,
}: {
  provider: AiProvider;
  prompt: string;
  instructions: string;
  responseSchema?: Record<string, unknown>;
}) {
  return provider.provider === "gemini"
    ? callGeminiJson<T>({
        provider,
        prompt,
        instructions,
        responseSchema,
      })
    : callOpenAiJson<T>({
        provider,
        prompt,
        instructions,
      });
}
