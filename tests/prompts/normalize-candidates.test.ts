import { describe, expect, test } from "vitest";
import { normalizeCandidateList } from "@/lib/llm/normalize-candidates";

describe("normalizeCandidateList", () => {
  test("coerces malformed LLM candidate payloads into strict schema shape", () => {
    const normalized = normalizeCandidateList(
      {
        candidates: [
          {
            title: "AI 对员工建言的影响",
            researchQuestion: "AI 如何影响员工建言？",
            iv: "算法透明性",
            dv: "员工建言",
            mediators: "心理安全",
            moderators: "组织支持感",
            domainMode: "ai_algo_mgmt",
            scores: {
              novelty: 8,
              fit: 4,
              feasibility: 3
            }
          }
        ]
      },
      {
        domain: "ai_algo_mgmt",
        mode: "strong_support",
        confidence: 0.9,
        reason: "matched"
      }
    );

    expect(normalized.candidates[0].id).toBe("candidate-1");
    expect(normalized.candidates[0].iv).toEqual(["算法透明性"]);
    expect(normalized.candidates[0].dv).toEqual(["员工建言"]);
    expect(normalized.candidates[0].domainMode).toBe("strong_support");
    expect(normalized.candidates[0].scores.novelty).toBe(5);
    expect(normalized.candidates[0].scores.journalFit).toBe(4);
    expect(normalized.candidates[0].scores.twoWeekFeasibility).toBe(3);
  });

  test("fills missing moderators from domain defaults", () => {
    const normalized = normalizeCandidateList(
      {
        candidates: [
          {
            title: "AI 对员工建言的影响",
            researchQuestion: "AI 如何影响员工建言？",
            iv: "算法透明性",
            dv: "员工建言",
            mediators: "心理安全",
            moderators: ""
          }
        ]
      },
      {
        domain: "ai_algo_mgmt",
        mode: "strong_support",
        confidence: 0.9,
        reason: "matched"
      }
    );

    expect(normalized.candidates[0].moderators.length).toBeGreaterThan(0);
  });
});
