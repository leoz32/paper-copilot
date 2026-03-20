import type { LlmSettings } from "@/lib/schemas/llm";

export function getDefaultLlmSettings(): LlmSettings {
  return {
    providerLabel: "openai-compatible",
    baseURL: process.env.OPENAI_COMPATIBLE_BASE_URL || "https://api.openai.com/v1",
    apiKey: process.env.OPENAI_COMPATIBLE_API_KEY || undefined,
    model: process.env.OPENAI_COMPATIBLE_MODEL || "gpt-4o-mini"
  };
}
