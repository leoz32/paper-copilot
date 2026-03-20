import type { Candidate } from "@/lib/schemas/candidate";
import type { ExpandedModel } from "@/lib/schemas/expanded-model";

function toArray(value: unknown) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(/[,\n、/；;|]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  if (value == null) return [];
  return [String(value)];
}

export function normalizeExpandedModel(raw: unknown, candidate: Candidate): ExpandedModel {
  const row = (raw ?? {}) as Record<string, unknown>;
  const hypothesesRaw = Array.isArray(row.hypotheses) ? row.hypotheses : [];

  const hypotheses =
    hypothesesRaw.length > 0
      ? hypothesesRaw.map((item, index) => {
          const entry = (item ?? {}) as Record<string, unknown>;
          return {
            id: String(entry.id ?? `H${index + 1}`),
            text: String(entry.text ?? entry.hypothesis ?? `${candidate.iv[0]} positively affects ${candidate.dv[0]}.`),
            rationale: String(
              entry.rationale ??
                entry.reason ??
                "This hypothesis preserves a usable causal chain for the research draft."
            )
          };
        })
      : [
          {
            id: "H1",
            text: `${candidate.iv[0]} 对 ${candidate.dv[0]} 具有显著影响。`,
            rationale: "保留主效应作为后续机制与边界条件检验的起点。"
          },
          {
            id: "H2",
            text: `${candidate.iv[0]} 会影响 ${candidate.mediators[0]}.`,
            rationale: "中介变量需要被明确置于因果链条中。"
          },
          {
            id: "H3",
            text: `${candidate.mediators[0]} 在 ${candidate.iv[0]} 与 ${candidate.dv[0]} 之间发挥中介作用。`,
            rationale: "这让模型从相关关系提升到过程解释。"
          }
        ];

  return {
    candidateId: String(row.candidateId ?? candidate.id),
    modelType:
      row.modelType === "direct" ||
      row.modelType === "mediation" ||
      row.modelType === "moderation" ||
      row.modelType === "moderated_mediation"
        ? row.modelType
        : "moderated_mediation",
    coreLogic: String(
      row.coreLogic ??
        row.logic ??
        `${candidate.iv[0]} 通过 ${candidate.mediators[0]} 影响 ${candidate.dv[0]}，并受到 ${candidate.moderators[0]} 的边界条件调节。`
    ),
    hypotheses,
    theories: toArray(row.theories ?? row.theory ?? ["社会信息加工理论"]),
    processRecommendation: String(row.processRecommendation ?? row.processModel ?? "PROCESS Model 7"),
    openingAbstract: String(
      row.openingAbstract ??
        row.abstract ??
        `本文围绕 ${candidate.title} 构建研究模型，并提出可用于开题草案的理论路径与假设链。`
    ),
    risks: toArray(row.risks ?? row.risk ?? ["变量区分度不足", "样本与量表可得性存在风险"])
  };
}
