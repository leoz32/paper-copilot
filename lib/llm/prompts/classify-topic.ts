import { domainRegistry } from "@/lib/domains/registry";
import type { ClassificationResult } from "@/lib/schemas/classify";
import type { TopicInput } from "@/lib/schemas/input";

export function buildClassifyMessages(input: TopicInput) {
  return [
    {
      role: "system" as const,
      content:
        "You classify management research topics into one of four domains and return strict JSON with keys: domain, mode, confidence, reason."
    },
    {
      role: "user" as const,
      content: `Topic: ${input.topic}\nNotes: ${input.notes ?? ""}\nDomains: ai_algo_mgmt, org_support_stress, innovation_voice, general. Use strong_support only for the first three.`
    }
  ];
}

export function classifyTopicPrompt(input: TopicInput): ClassificationResult {
  const text = `${input.topic} ${input.notes ?? ""}`.toLowerCase();

  for (const [domain, config] of Object.entries(domainRegistry)) {
    if (config.keywords.some((keyword) => text.includes(keyword.toLowerCase()))) {
      return {
        domain: domain as ClassificationResult["domain"],
        mode: "strong_support",
        confidence: 0.82,
        reason: `Matched curated domain keywords for ${config.label}.`
      };
    }
  }

  return {
    domain: "general",
    mode: "general_mode",
    confidence: 0.44,
    reason: "No curated domain keyword hit; falling back to generic management research heuristics."
  };
}
