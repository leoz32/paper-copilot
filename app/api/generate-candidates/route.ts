import { NextResponse } from "next/server";
import { domainRegistry } from "@/lib/domains/registry";
import { getDefaultLlmSettings } from "@/lib/llm/defaults";
import { runJsonPrompt } from "@/lib/llm/client";
import { buildGenerateCandidatesMessages, generateCandidatesPrompt } from "@/lib/llm/prompts/generate-candidates";
import { candidateListSchema } from "@/lib/schemas/candidate";
import { classificationResultSchema } from "@/lib/schemas/classify";
import { topicInputSchema } from "@/lib/schemas/input";
import { llmSettingsSchema } from "@/lib/schemas/llm";
import { normalizeCandidateList } from "@/lib/llm/normalize-candidates";
import { dedupeCandidates } from "@/lib/utils/dedupe";
import { filterBlacklistedCandidates } from "@/lib/utils/blacklist";
import { z } from "zod";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const input = topicInputSchema.parse(json.input);
    const classification = classificationResultSchema.parse(json.classification);
    const settings = llmSettingsSchema.optional().parse(json.llmSettings) ?? getDefaultLlmSettings();

    const generatedRaw = await runJsonPrompt({
      settings,
      schema: z.any(),
      messages: buildGenerateCandidatesMessages(input, classification),
      fallback: () => ({ candidates: generateCandidatesPrompt(input, classification) })
    });
    const generatedResult = candidateListSchema.parse(normalizeCandidateList(generatedRaw, classification));
    const config = classification.domain === "general" ? undefined : domainRegistry[classification.domain];
    const candidates = filterBlacklistedCandidates(dedupeCandidates(generatedResult.candidates), config).slice(0, 8);

    return NextResponse.json(candidateListSchema.parse({ candidates }));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Candidate generation failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
