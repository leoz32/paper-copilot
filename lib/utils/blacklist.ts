import type { Candidate } from "@/lib/schemas/candidate";
import type { DomainConfig } from "@/lib/domains/registry";

export function filterBlacklistedCandidates(candidates: Candidate[], config?: DomainConfig) {
  if (!config) return candidates;
  return candidates.filter((candidate) => {
    const path = `${candidate.iv[0]}->${candidate.mediators[0]}->${candidate.dv[0]}`;
    return !config.bannedCombos.includes(path);
  });
}
