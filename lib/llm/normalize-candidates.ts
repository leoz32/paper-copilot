import { domainRegistry } from "@/lib/domains/registry";
import type { ClassificationResult } from "@/lib/schemas/classify";
import type { Candidate } from "@/lib/schemas/candidate";

function toArray(value: unknown) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/[,\n、/；;|]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (value == null) return [];
  return [String(value)];
}

function toScore(value: unknown, fallback: number) {
  const numeric = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(numeric)) return fallback;
  return Math.max(1, Math.min(5, Math.round(numeric)));
}

function pickScore(rawScores: Record<string, unknown> | undefined, keys: string[], fallback: number) {
  for (const key of keys) {
    if (rawScores && rawScores[key] != null) {
      return toScore(rawScores[key], fallback);
    }
  }
  return fallback;
}

export function normalizeCandidateList(raw: unknown, classification: ClassificationResult): { candidates: Candidate[] } {
  const config =
    classification.domain === "general" ? domainRegistry.innovation_voice : domainRegistry[classification.domain];
  const items = Array.isArray((raw as { candidates?: unknown[] })?.candidates)
    ? ((raw as { candidates: unknown[] }).candidates ?? [])
    : Array.isArray(raw)
      ? (raw as unknown[])
      : [];

  const candidates = items.slice(0, 8).map((item, index) => {
    const row = (item ?? {}) as Record<string, unknown>;
    const rawScores = (row.scores ?? row.score ?? {}) as Record<string, unknown>;
    const novelty = pickScore(rawScores, ["novelty", "innovation", "novel"], 4);
    const journalFit = pickScore(rawScores, ["journalFit", "journal_fit", "fit"], 4);
    const twoWeekFeasibility = pickScore(rawScores, ["twoWeekFeasibility", "two_week_feasibility", "feasibility"], 4);
    const overall = pickScore(rawScores, ["overall", "total"], Math.round((novelty + journalFit + twoWeekFeasibility) / 3));
    const iv = toArray(row.iv ?? row.independentVariable ?? row.independent_variables);
    const dv = toArray(row.dv ?? row.dependentVariable ?? row.dependent_variables);
    const mediators = toArray(row.mediators ?? row.mediator ?? row.mechanism);
    const moderators = toArray(row.moderators ?? row.moderator ?? row.boundaryCondition);

    return {
      id: String(row.id ?? `candidate-${index + 1}`),
      title: String(row.title ?? row.topic ?? `候选题 ${index + 1}`),
      researchQuestion: String(
        row.researchQuestion ??
          row.question ??
          `在${String(row.title ?? row.topic ?? "该主题")}情境下，什么样的变量路径值得继续推进？`
      ),
      iv: iv.length > 0 ? iv : [config.ivPool[index % config.ivPool.length]],
      dv: dv.length > 0 ? dv : [config.dvPool[index % config.dvPool.length]],
      mediators: mediators.length > 0 ? mediators : [config.mediatorPool[index % config.mediatorPool.length]],
      moderators: moderators.length > 0 ? moderators : [config.moderatorPool[index % config.moderatorPool.length]],
      domainMode: classification.mode,
      scores: {
        novelty,
        journalFit,
        twoWeekFeasibility,
        overall
      },
      whyItMightWork: String(
        row.whyItMightWork ??
          row.why_work ??
          "变量路径相对完整，具备进一步压成管理实证模型的基础。"
      ),
      whyItMightFail: String(
        row.whyItMightFail ??
          row.why_fail ??
          "如果变量边界不清或量表不可得，这个题会快速变空。"
      )
    };
  });

  return { candidates };
}
