import { NextResponse } from "next/server";
import { getDefaultLlmSettings } from "@/lib/llm/defaults";
import { runJsonPrompt } from "@/lib/llm/client";
import { buildClassifyMessages, classifyTopicPrompt } from "@/lib/llm/prompts/classify-topic";
import { classificationResultSchema } from "@/lib/schemas/classify";
import { topicInputSchema } from "@/lib/schemas/input";
import { llmSettingsSchema } from "@/lib/schemas/llm";

export async function POST(request: Request) {
  const json = await request.json();
  const input = topicInputSchema.parse(json);
  const settings = llmSettingsSchema.optional().parse(json.llmSettings) ?? getDefaultLlmSettings();
  const result = await runJsonPrompt({
    settings,
    schema: classificationResultSchema,
    messages: buildClassifyMessages(input),
    fallback: () => classifyTopicPrompt(input)
  });
  return NextResponse.json(result);
}
