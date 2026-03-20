export function ModeBadge({ mode }: { mode: "strong_support" | "general_mode" }) {
  const strong = mode === "strong_support";
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 12,
        background: strong ? "var(--accent-soft)" : "var(--warn-soft)",
        color: strong ? "var(--accent)" : "var(--warn)"
      }}
    >
      {strong ? "Strong-support" : "General-mode"}
    </span>
  );
}
