import type { Candidate } from "@/lib/schemas/candidate";
import { ModeBadge } from "@/components/mode-badge";
import { ScorePill } from "@/components/score-pill";

type Props = {
  candidate: Candidate;
  onExpand?: (candidateId: string) => void;
};

export function CandidateCard({ candidate, onExpand }: Props) {
  return (
    <article
      style={{
        border: "1px solid var(--line)",
        borderRadius: 18,
        padding: 20,
        background: "var(--panel)"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <h3 style={{ margin: 0, fontSize: 22 }}>{candidate.title}</h3>
        <ModeBadge mode={candidate.domainMode} />
      </div>
      <p style={{ color: "var(--muted)", lineHeight: 1.5 }}>{candidate.researchQuestion}</p>
      <p><strong>IV</strong>: {candidate.iv.join(" / ")}</p>
      <p><strong>DV</strong>: {candidate.dv.join(" / ")}</p>
      <p><strong>Mediator</strong>: {candidate.mediators.join(" / ")}</p>
      <p><strong>Moderator</strong>: {candidate.moderators.join(" / ")}</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "12px 0" }}>
        <ScorePill label="新意" value={candidate.scores.novelty} />
        <ScorePill label="核心适配" value={candidate.scores.journalFit} />
        <ScorePill label="两周推进" value={candidate.scores.twoWeekFeasibility} />
        <ScorePill label="总分" value={candidate.scores.overall} />
      </div>
      <p><strong>Why it might work</strong>: {candidate.whyItMightWork}</p>
      <p><strong>Why it might fail</strong>: {candidate.whyItMightFail}</p>
      {onExpand ? (
        <button
          type="button"
          onClick={() => onExpand(candidate.id)}
          style={{
            marginTop: 8,
            background: "var(--accent)",
            color: "white",
            border: 0,
            borderRadius: 12,
            padding: "10px 14px",
            cursor: "pointer"
          }}
        >
          展开模型
        </button>
      ) : null}
    </article>
  );
}
