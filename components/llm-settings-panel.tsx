"use client";

import { useState } from "react";
import { providerPresets } from "@/lib/llm/providers";
import type { LlmSettings } from "@/lib/schemas/llm";

type Props = {
  llmSettings: LlmSettings;
  setLlmSettings: React.Dispatch<React.SetStateAction<LlmSettings>>;
  applyPreset: (presetId: string) => void;
  resetLlmSettings: () => void;
};

export function LlmSettingsPanel({
  llmSettings,
  setLlmSettings,
  applyPreset,
  resetLlmSettings
}: Props) {
  const [showKey, setShowKey] = useState(false);
  const [testStatus, setTestStatus] = useState<string>("");
  const [testing, setTesting] = useState(false);

  async function handleTestConnection() {
    setTesting(true);
    setTestStatus("");
    try {
      const response = await fetch("/api/test-llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ llmSettings })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Connection test failed.");
      }
      setTestStatus(`Connected: ${data.providerLabel} / ${data.model}`);
    } catch (error) {
      setTestStatus(error instanceof Error ? error.message : "Connection test failed.");
    } finally {
      setTesting(false);
    }
  }

  return (
    <section
      style={{
        background: "var(--panel)",
        border: "1px solid var(--line)",
        borderRadius: 22,
        padding: 24,
        marginBottom: 28
      }}
    >
      <h2 style={{ marginTop: 0 }}>LLM 设置</h2>
      <p style={{ color: "var(--muted)", marginTop: 0 }}>
        支持 OpenAI 接口范式。可直接填写 OpenAI，也可填写 DeepSeek、Qwen 等兼容服务的 `baseURL + apiKey + model`。页面填写的配置会保存在当前浏览器本地。
      </p>
      <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={resetLlmSettings}
          style={{
            borderRadius: 12,
            border: "1px solid var(--line)",
            background: "#fff",
            padding: "10px 12px",
            cursor: "pointer"
          }}
        >
          恢复环境变量默认值
        </button>
        <button
          type="button"
          onClick={handleTestConnection}
          disabled={testing}
          style={{
            borderRadius: 12,
            border: "1px solid var(--line)",
            background: "var(--accent)",
            color: "#fff",
            padding: "10px 12px",
            cursor: "pointer"
          }}
        >
          {testing ? "测试中..." : "测试连接"}
        </button>
        <span style={{ color: "var(--muted)", alignSelf: "center" }}>
          `.env.local` 现在只作为默认值，用户可以在前端直接覆盖 API key 和 provider。
        </span>
      </div>
      {testStatus ? (
        <div
          style={{
            marginBottom: 14,
            padding: 12,
            borderRadius: 12,
            border: "1px solid var(--line)",
            background: "#fff"
          }}
        >
          {testStatus}
        </div>
      ) : null}
      <div style={{ display: "grid", gap: 14 }}>
        <label>
          <div style={{ marginBottom: 6, fontWeight: 700 }}>Provider Preset</div>
          <select
            value=""
            onChange={(event) => {
              if (event.target.value) applyPreset(event.target.value);
            }}
            style={{ width: "100%", borderRadius: 12, border: "1px solid var(--line)", padding: 12 }}
          >
            <option value="">Select preset...</option>
            {providerPresets.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <div style={{ marginBottom: 6, fontWeight: 700 }}>Provider Label</div>
          <input
            value={llmSettings.providerLabel}
            onChange={(event) => setLlmSettings((current) => ({ ...current, providerLabel: event.target.value }))}
            style={{ width: "100%", borderRadius: 12, border: "1px solid var(--line)", padding: 12 }}
          />
        </label>
        <label>
          <div style={{ marginBottom: 6, fontWeight: 700 }}>Base URL</div>
          <input
            value={llmSettings.baseURL}
            onChange={(event) => setLlmSettings((current) => ({ ...current, baseURL: event.target.value }))}
            style={{ width: "100%", borderRadius: 12, border: "1px solid var(--line)", padding: 12 }}
          />
        </label>
        <label>
          <div style={{ marginBottom: 6, fontWeight: 700 }}>Model</div>
          <input
            value={llmSettings.model}
            onChange={(event) => setLlmSettings((current) => ({ ...current, model: event.target.value }))}
            style={{ width: "100%", borderRadius: 12, border: "1px solid var(--line)", padding: 12 }}
          />
        </label>
        <label>
          <div style={{ marginBottom: 6, fontWeight: 700 }}>API Key</div>
          <div style={{ display: "flex", gap: 10 }}>
            <input
              type={showKey ? "text" : "password"}
              value={llmSettings.apiKey ?? ""}
              onChange={(event) => setLlmSettings((current) => ({ ...current, apiKey: event.target.value }))}
              placeholder="留空则走本地 stub 回退"
              style={{ width: "100%", borderRadius: 12, border: "1px solid var(--line)", padding: 12 }}
            />
            <button
              type="button"
              onClick={() => setShowKey((current) => !current)}
              style={{
                borderRadius: 12,
                border: "1px solid var(--line)",
                background: "#fff",
                padding: "0 14px",
                cursor: "pointer",
                whiteSpace: "nowrap"
              }}
            >
              {showKey ? "隐藏" : "显示"}
            </button>
          </div>
        </label>
      </div>
    </section>
  );
}
