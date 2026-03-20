"use client";

import Link from "next/link";
import { LlmSettingsPanel } from "@/components/llm-settings-panel";
import { useTopicForm } from "@/components/topic-form";
import type { LlmSettings } from "@/lib/schemas/llm";

export function SettingsPageClient({ initialLlmSettings }: { initialLlmSettings: LlmSettings }) {
  const { llmSettings, setLlmSettings, applyPreset, resetLlmSettings } = useTopicForm(initialLlmSettings);

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "56px 20px 120px" }}>
      <section style={{ marginBottom: 24 }}>
        <p style={{ letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)", marginBottom: 12 }}>
          Settings
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 4rem)", lineHeight: 1.05, margin: 0 }}>LLM Provider Settings</h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.6, maxWidth: 680 }}>
          这里管理默认 provider、兼容接口地址、模型和 API key。主页会直接复用这里存下来的浏览器本地配置。
        </p>
        <Link href="/" style={{ color: "var(--accent)" }}>
          返回首页
        </Link>
      </section>
      <LlmSettingsPanel
        llmSettings={llmSettings}
        setLlmSettings={setLlmSettings}
        applyPreset={applyPreset}
        resetLlmSettings={resetLlmSettings}
      />
    </main>
  );
}
