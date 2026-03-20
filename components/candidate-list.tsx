import type { Candidate } from "@/lib/schemas/candidate";
import { CandidateCard } from "@/components/candidate-card";

export function CandidateList({
  candidates,
  onExpand
}: {
  candidates: Candidate[];
  onExpand?: (candidateId: string) => void;
}) {
  return (
    <section style={{ display: "grid", gap: 16 }}>
      {candidates.map((candidate) => (
        <CandidateCard key={candidate.id} candidate={candidate} onExpand={onExpand} />
      ))}
    </section>
  );
}
