import { ZodSchema } from "zod";
import type { LlmSettings } from "@/lib/schemas/llm";

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type JsonPromptOptions<T> = {
  settings?: LlmSettings;
  schema: ZodSchema<T>;
  messages: ChatMessage[];
  fallback: () => T | Promise<T>;
};

function extractJsonObject(raw: string) {
  const trimmed = raw.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) return trimmed;

  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fencedMatch?.[1]) return fencedMatch[1].trim();

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  throw new Error("Could not extract a JSON object from the model response.");
}

async function requestJsonCompletion(settings: LlmSettings, messages: ChatMessage[]) {
  const endpoint = `${settings.baseURL.replace(/\/$/, "")}/chat/completions`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${settings.apiKey}`
    },
    body: JSON.stringify({
      model: settings.model,
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`LLM request failed (${response.status}): ${details}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string") {
    throw new Error("LLM response did not include a JSON string payload.");
  }

  return content;
}

export async function runPrompt<T>(producer: () => T | Promise<T>): Promise<T> {
  return await producer();
}

export async function runJsonPrompt<T>({
  settings,
  schema,
  messages,
  fallback
}: JsonPromptOptions<T>): Promise<T> {
  if (!settings?.apiKey) {
    return schema.parse(await fallback());
  }

  try {
    const content = await requestJsonCompletion(settings, messages);
    return schema.parse(JSON.parse(extractJsonObject(content)));
  } catch (error) {
    const repairMessages: ChatMessage[] = [
      ...messages,
      {
        role: "assistant",
        content: "Your previous output was invalid or could not be parsed as strict JSON."
      },
      {
        role: "user",
        content: "Return only a valid JSON object that matches the required schema. No markdown fences. No commentary."
      }
    ];

    try {
      const repaired = await requestJsonCompletion(settings, repairMessages);
      return schema.parse(JSON.parse(extractJsonObject(repaired)));
    } catch {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("LLM request failed and retry repair did not recover.");
    }
  }
}
