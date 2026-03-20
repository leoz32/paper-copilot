"use client";

import Link from "next/link";
import type { LlmSettings } from "@/lib/schemas/llm";
import { CandidateList } from "@/components/candidate-list";
import { ExpandedModelPanel } from "@/components/expanded-model";
import { LlmSettingsPanel } from "@/components/llm-settings-panel";
import { ModeBadge } from "@/components/mode-badge";
import { useTopicForm } from "@/components/topic-form";

export function HomePageClient({ initialLlmSettings }: { initialLlmSettings: LlmSettings }) {
  const {
    topic,
    setTopic,
    llmSettings,
    setLlmSettings,
    applyPreset,
    resetLlmSettings,
    state,
    progress,
    isPending,
    handleGenerate,
    handleExpand
  } = useTopicForm(initialLlmSettings);

  return (
    <main style={{ maxWidth: 1080, margin: "0 auto", padding: "56px 20px 120px" }}>
      <section style={{ marginBottom: 28 }}>
        <p style={{ letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)", marginBottom: 12 }}>
          Paper Copilot
        </p>
        <h1 style={{ fontSize: "clamp(2.4rem, 4vw, 4.8rem)", lineHeight: 1.05, margin: 0 }}>
          管理实证研究选题与模型构建副驾驶
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 18, lineHeight: 1.6, maxWidth: 760 }}>
          输入研究主题，先生成 8 个候选题，再把其中一个扩成 PROCESS 风格的理论模型与假设链。原型阶段只强支持 3 个主题域，其余主题走泛化模式。
        </p>
        <Link href="/settings" style={{ color: "var(--accent)" }}>
          打开设置页
        </Link>
      </section>

      <section
        style={{
          background: "var(--panel)",
          border: "1px solid var(--line)",
          borderRadius: 22,
          padding: 24,
          marginBottom: 28
        }}
      >
        <label htmlFor="topic" style={{ display: "block", fontWeight: 700, marginBottom: 12 }}>
          研究主题
        </label>
        <textarea
          id="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          rows={4}
          style={{
            width: "100%",
            borderRadius: 16,
            border: "1px solid var(--line)",
            padding: 16,
            background: "#fff",
            resize: "vertical"
          }}
        />
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 16, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isPending}
            style={{
              background: "var(--accent)",
              color: "white",
              border: 0,
              borderRadius: 14,
              padding: "12px 18px",
              cursor: "pointer"
            }}
          >
            {isPending ? "生成中..." : "生成候选题"}
          </button>
          <span style={{ color: "var(--muted)" }}>默认：中文核心导向 / 两周内推进 / 青椒场景</span>
        </div>
      </section>

      {progress ? (
        <section
          style={{
            background: "var(--panel)",
            border: "1px solid var(--line)",
            borderRadius: 18,
            padding: 18,
            marginBottom: 24
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <strong>{progress.label}</strong>
            <span style={{ color: "var(--muted)" }}>{progress.percent}%</span>
          </div>
          <div style={{ height: 10, background: "#efe8dd", borderRadius: 999, overflow: "hidden" }}>
            <div
              style={{
                width: `${progress.percent}%`,
                height: "100%",
                background: "linear-gradient(90deg, #125b50, #2b8a78)"
              }}
            />
          </div>
        </section>
      ) : null}

      <LlmSettingsPanel
        llmSettings={llmSettings}
        setLlmSettings={setLlmSettings}
        applyPreset={applyPreset}
        resetLlmSettings={resetLlmSettings}
      />

      {state.classification ? (
        <section
          style={{
            background: "var(--panel)",
            border: "1px solid var(--line)",
            borderRadius: 20,
            padding: 20,
            marginBottom: 24
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
            <ModeBadge mode={state.classification.mode} />
            <strong>{state.classification.domain}</strong>
            <span style={{ color: "var(--muted)" }}>
              confidence {Math.round(state.classification.confidence * 100)}%
            </span>
          </div>
          <p style={{ margin: 0, color: "var(--muted)" }}>{state.classification.reason}</p>
        </section>
      ) : null}

      {state.error ? (
        <section
          style={{
            border: "1px solid #d79d93",
            background: "#fff1ee",
            color: "#7d2f24",
            padding: 16,
            borderRadius: 16,
            marginBottom: 24
          }}
        >
          {state.error}
        </section>
      ) : null}

      {state.candidates.length > 0 ? (
        <section style={{ marginBottom: 28 }}>
          <h2>候选题</h2>
          <CandidateList candidates={state.candidates} onExpand={handleExpand} />
        </section>
      ) : null}

      {state.expanded ? <ExpandedModelPanel expanded={state.expanded} /> : null}
    </main>
  );
}
