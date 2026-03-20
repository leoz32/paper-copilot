import { describe, expect, test } from "vitest";
import { expandModelPrompt } from "@/lib/llm/prompts/expand-model";

describe("expandModelPrompt", () => {
  test("returns PROCESS-style expanded model", () => {
    const expanded = expandModelPrompt({
      id: "candidate-1",
      title: "算法透明性对员工建言的影响",
      researchQuestion: "算法透明性如何通过心理安全影响员工建言？",
      iv: ["算法透明性"],
      dv: ["员工建言"],
      mediators: ["心理安全"],
      moderators: ["组织支持感"],
      domainMode: "strong_support",
      scores: {
        novelty: 4,
        journalFit: 4,
        twoWeekFeasibility: 5,
        overall: 4
      },
      whyItMightWork: "works",
      whyItMightFail: "fails"
    });

    expect(expanded.processRecommendation).toContain("PROCESS");
    expect(expanded.hypotheses.length).toBeGreaterThanOrEqual(3);
    expect(expanded.risks.length).toBeGreaterThanOrEqual(2);
  });
});
