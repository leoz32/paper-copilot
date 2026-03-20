import { NextResponse } from "next/server";
import { getDefaultLlmSettings } from "@/lib/llm/defaults";
import { runJsonPrompt } from "@/lib/llm/client";
import { buildExpandModelMessages, expandModelPrompt } from "@/lib/llm/prompts/expand-model";
import { normalizeExpandedModel } from "@/lib/llm/normalize-expanded-model";
import { candidateSchema } from "@/lib/schemas/candidate";
import { expandedModelSchema } from "@/lib/schemas/expanded-model";
import { llmSettingsSchema } from "@/lib/schemas/llm";
import { z } from "zod";

export async function POST(request: Request) {
  const json = await request.json();
  const candidate = candidateSchema.parse(json.candidate);
  const settings = llmSettingsSchema.optional().parse(json.llmSettings) ?? getDefaultLlmSettings();
  const expandedRaw = await runJsonPrompt({
    settings,
    schema: z.any(),
    messages: buildExpandModelMessages(candidate),
    fallback: () => expandModelPrompt(candidate)
  });
  const expanded = expandedModelSchema.parse(normalizeExpandedModel(expandedRaw, candidate));
  return NextResponse.json({ expanded });
}
