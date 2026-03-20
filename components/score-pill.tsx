export function ScorePill({ label, value }: { label: string; value: number }) {
  return (
    <span
      style={{
        display: "inline-flex",
        gap: 6,
        alignItems: "center",
        padding: "4px 10px",
        border: "1px solid var(--line)",
        borderRadius: 999,
        fontSize: 12
      }}
    >
      <strong>{label}</strong>
      <span>{value}/5</span>
    </span>
  );
}
