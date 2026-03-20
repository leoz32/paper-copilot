import { describe, expect, test } from "vitest";
import { generateCandidatesPrompt } from "@/lib/llm/prompts/generate-candidates";

describe("generateCandidatesPrompt", () => {
  test("returns 8 structured candidates", () => {
    const candidates = generateCandidatesPrompt(
      {
        topic: "AI 与组织行为",
        audience: "junior_faculty",
        journalTarget: "cssci",
        timeHorizon: "2_weeks",
        preferredDomain: "auto"
      },
      {
        domain: "ai_algo_mgmt",
        mode: "strong_support",
        confidence: 0.9,
        reason: "matched"
      }
    );

    expect(candidates).toHaveLength(8);
    expect(candidates[0].iv.length).toBeGreaterThan(0);
    expect(candidates[0].dv.length).toBeGreaterThan(0);
    expect(candidates[0].scores.overall).toBeGreaterThanOrEqual(1);
  });
});
