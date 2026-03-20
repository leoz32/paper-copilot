import { domainRegistry } from "@/lib/domains/registry";
import { computeOverallScore } from "@/lib/scoring/compute-overall";
import type { Candidate } from "@/lib/schemas/candidate";
import type { ClassificationResult } from "@/lib/schemas/classify";
import type { TopicInput } from "@/lib/schemas/input";

export function buildGenerateCandidatesMessages(input: TopicInput, classification: ClassificationResult) {
  return [
    {
      role: "system" as const,
      content:
        "You generate management empirical research candidates as strict JSON. Return exactly 8 candidates with title, researchQuestion, iv, dv, mediators, moderators, domainMode, scores, whyItMightWork, whyItMightFail."
    },
    {
      role: "user" as const,
      content:
        `Topic: ${input.topic}\nJournal target: ${input.journalTarget}\nTime horizon: ${input.timeHorizon}\nMode: ${classification.mode}\nDomain: ${classification.domain}\nRequirements: Chinese core journal style, not stale, feasible for a two-week proposal start, PROCESS-friendly.`
    }
  ];
}

function makeCandidate(
  input: TopicInput,
  classification: ClassificationResult,
  index: number,
  iv: string,
  dv: string,
  mediator: string,
  moderator: string
): Candidate {
  const novelty = Math.max(3, 5 - (index % 3));
  const journalFit = 4;
  const twoWeekFeasibility = index < 4 ? 5 : 4;

  return {
    id: `candidate-${index + 1}`,
    title: `${input.topic}情境下${iv}对${dv}的影响：${mediator}的中介作用与${moderator}的调节作用`,
    researchQuestion: `在${input.topic}情境下，${iv}如何通过${mediator}影响${dv}，以及${moderator}是否改变这一作用路径？`,
    iv: [iv],
    dv: [dv],
    mediators: [mediator],
    moderators: [moderator],
    domainMode: classification.mode,
    scores: {
      novelty,
      journalFit,
      twoWeekFeasibility,
      overall: computeOverallScore({ novelty, journalFit, twoWeekFeasibility })
    },
    whyItMightWork: "变量结构完整，故事线清楚，适合中文核心常见的管理实证建模表达。",
    whyItMightFail: "如果变量定义太泛或量表不好找，容易变成表面新颖但理论支撑偏弱的组合。"
  };
}

export function generateCandidatesPrompt(input: TopicInput, classification: ClassificationResult): Candidate[] {
  const config =
    classification.domain === "general" ? domainRegistry.innovation_voice : domainRegistry[classification.domain];

  const results: Candidate[] = [];
  for (let i = 0; i < 8; i += 1) {
    results.push(
      makeCandidate(
        input,
        classification,
        i,
        config.ivPool[i % config.ivPool.length],
        config.dvPool[i % config.dvPool.length],
        config.mediatorPool[i % config.mediatorPool.length],
        config.moderatorPool[i % config.moderatorPool.length]
      )
    );
  }

  return results;
}
