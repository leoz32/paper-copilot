import type { Candidate } from "@/lib/schemas/candidate";
import type { ExpandedModel } from "@/lib/schemas/expanded-model";

export function buildExpandModelMessages(candidate: Candidate) {
  return [
    {
      role: "system" as const,
      content:
        "You expand one management empirical research candidate into strict JSON with keys: candidateId, modelType, coreLogic, hypotheses, theories, processRecommendation, openingAbstract, risks."
    },
    {
      role: "user" as const,
      content:
        `Candidate title: ${candidate.title}\nResearch question: ${candidate.researchQuestion}\nIV: ${candidate.iv.join(", ")}\nDV: ${candidate.dv.join(", ")}\nMediator: ${candidate.mediators.join(", ")}\nModerator: ${candidate.moderators.join(", ")}\nNeed a PROCESS-style model suitable for a Chinese core management empirical paper.`
    }
  ];
}

export function expandModelPrompt(candidate: Candidate): ExpandedModel {
  return {
    candidateId: candidate.id,
    modelType: "moderated_mediation",
    coreLogic: `${candidate.iv[0]} 通过提升或削弱 ${candidate.mediators[0]}，进一步影响 ${candidate.dv[0]}，且该机制受 ${candidate.moderators[0]} 边界条件影响。`,
    hypotheses: [
      {
        id: "H1",
        text: `${candidate.iv[0]} 对 ${candidate.dv[0]} 具有显著正向影响。`,
        rationale: "主效应为后续机制检验提供基础路径。"
      },
      {
        id: "H2",
        text: `${candidate.iv[0]} 正向影响 ${candidate.mediators[0]}。`,
        rationale: "该变量被设定为核心心理或行为机制。"
      },
      {
        id: "H3",
        text: `${candidate.mediators[0]} 在 ${candidate.iv[0]} 与 ${candidate.dv[0]} 之间发挥中介作用。`,
        rationale: "用于解释影响过程而非仅证明相关关系。"
      },
      {
        id: "H4",
        text: `${candidate.moderators[0]} 正向调节 ${candidate.iv[0]} 通过 ${candidate.mediators[0]} 影响 ${candidate.dv[0]} 的间接效应。`,
        rationale: "补足边界条件，使模型更接近中文核心常见的 PROCESS 表达。"
      }
    ],
    theories: ["社会信息加工理论", "资源保存理论"],
    processRecommendation: "PROCESS Model 7",
    openingAbstract:
      `本文聚焦${candidate.title}。基于管理实证研究的过程视角，本文构建了以${candidate.iv[0]}为自变量、${candidate.dv[0]}为因变量、${candidate.mediators[0]}为中介变量、${candidate.moderators[0]}为调节变量的调节中介模型，用以解释该议题在组织情境中的形成机制与边界条件。`,
    risks: [
      "如果自变量与中介变量概念区分不清，模型会显得机械拼装。",
      "如果无法找到稳定量表或真实样本场景，两周内推进效率会下降。"
    ]
  };
}
