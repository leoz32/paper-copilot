import { describe, expect, test } from "vitest";
import { classifyTopicPrompt } from "@/lib/llm/prompts/classify-topic";

describe("classifyTopicPrompt", () => {
  test("maps AI topics to strong support", () => {
    const result = classifyTopicPrompt({
      topic: "算法管理对员工建言的影响",
      audience: "junior_faculty",
      journalTarget: "cssci",
      timeHorizon: "2_weeks",
      preferredDomain: "auto"
    });

    expect(result.domain).toBe("ai_algo_mgmt");
    expect(result.mode).toBe("strong_support");
  });

  test("falls back to general when no strong domain keyword exists", () => {
    const result = classifyTopicPrompt({
      topic: "家族企业代际传承与治理结构",
      audience: "junior_faculty",
      journalTarget: "cssci",
      timeHorizon: "2_weeks",
      preferredDomain: "auto"
    });

    expect(result.domain).toBe("general");
    expect(result.mode).toBe("general_mode");
  });
});
