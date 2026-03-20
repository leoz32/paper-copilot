import type { ExpandedModel } from "@/lib/schemas/expanded-model";

export function ExpandedModelPanel({ expanded }: { expanded: ExpandedModel }) {
  return (
    <section
      style={{
        border: "1px solid var(--line)",
        borderRadius: 20,
        padding: 24,
        background: "var(--panel)"
      }}
    >
      <h2 style={{ marginTop: 0 }}>模型扩展结果</h2>
      <p><strong>Model Type</strong>: {expanded.modelType}</p>
      <p><strong>Core Logic</strong>: {expanded.coreLogic}</p>
      <p><strong>PROCESS</strong>: {expanded.processRecommendation}</p>
      <p><strong>Theories</strong>: {expanded.theories.join(" / ")}</p>
      <h3>Hypotheses</h3>
      <ul>
        {expanded.hypotheses.map((hypothesis) => (
          <li key={hypothesis.id} style={{ marginBottom: 8 }}>
            <strong>{hypothesis.id}</strong>: {hypothesis.text}
            <br />
            <span style={{ color: "var(--muted)" }}>{hypothesis.rationale}</span>
          </li>
        ))}
      </ul>
      <h3>Opening Abstract</h3>
      <p style={{ lineHeight: 1.7 }}>{expanded.openingAbstract}</p>
      <h3>Risks</h3>
      <ul>
        {expanded.risks.map((risk) => (
          <li key={risk}>{risk}</li>
        ))}
      </ul>
    </section>
  );
}
