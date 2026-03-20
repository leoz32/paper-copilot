"use client";

import { useEffect, useState, useTransition } from "react";
import type { Candidate } from "@/lib/schemas/candidate";
import type { ClassificationResult } from "@/lib/schemas/classify";
import type { ExpandedModel } from "@/lib/schemas/expanded-model";
import { providerPresets } from "@/lib/llm/providers";
import type { LlmSettings } from "@/lib/schemas/llm";

type FormState = {
  classification: ClassificationResult | null;
  candidates: Candidate[];
  expanded: ExpandedModel | null;
  error: string | null;
};

type ProgressState = {
  label: string;
  percent: number;
};

const initialState: FormState = {
  classification: null,
  candidates: [],
  expanded: null,
  error: null
};

const STORAGE_KEY = "paper-copilot-llm-settings";

export function useTopicForm(initialLlmSettings: LlmSettings) {
  const [topic, setTopic] = useState("AI 与组织行为");
  const [llmSettings, setLlmSettings] = useState<LlmSettings>(initialLlmSettings);
  const [state, setState] = useState<FormState>(initialState);
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as Partial<LlmSettings>;
      setLlmSettings((current) => ({
        ...current,
        ...parsed
      }));
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(llmSettings));
  }, [llmSettings]);

  function applyPreset(presetId: string) {
    const preset = providerPresets.find((item) => item.id === presetId);
    if (!preset) return;
    setLlmSettings((current) => ({
      ...preset.settings,
      apiKey: current.apiKey
    }));
  }

  function handleGenerate() {
    startTransition(async () => {
      setState(initialState);
      setProgress({ label: "正在分类主题", percent: 20 });
      try {
        const input = {
          topic,
          audience: "junior_faculty",
          journalTarget: "cssci",
          timeHorizon: "2_weeks",
          preferredDomain: "auto"
        };

        const classifyRes = await fetch("/api/classify-topic", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...input, llmSettings })
        });
        const classification = await classifyRes.json();
        if (!classifyRes.ok) {
          throw new Error(classification.error || "Topic classification failed.");
        }

        setProgress({ label: "正在生成候选题", percent: 65 });
        const candidateRes = await fetch("/api/generate-candidates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input, classification, llmSettings })
        });
        const candidateData = await candidateRes.json();
        if (!candidateRes.ok) {
          throw new Error(candidateData.error || "Candidate generation failed.");
        }

        setState({
          classification,
          candidates: candidateData.candidates,
          expanded: null,
          error: null
        });
        setProgress({ label: "候选题已生成", percent: 100 });
      } catch (error) {
        setState((current) => ({
          ...current,
          error: error instanceof Error ? error.message : "Failed to generate candidates."
        }));
        setProgress(null);
      }
    });
  }

  function handleExpand(candidateId: string) {
    startTransition(async () => {
      try {
        const candidate = state.candidates.find((item) => item.id === candidateId);
        if (!candidate || !state.classification) return;

        setProgress({ label: "正在扩展理论模型", percent: 80 });
        const res = await fetch("/api/expand-model", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            candidate,
            classification: state.classification,
            llmSettings
          })
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Model expansion failed.");
        }

        setState((current) => ({
          ...current,
          expanded: data.expanded,
          error: null
        }));
        setProgress({ label: "模型扩展完成", percent: 100 });
      } catch (error) {
        setState((current) => ({
          ...current,
          error: error instanceof Error ? error.message : "Failed to expand model."
        }));
        setProgress(null);
      }
    });
  }

  return {
    topic,
    setTopic,
    llmSettings,
    setLlmSettings,
    applyPreset,
    resetLlmSettings: () => setLlmSettings(initialLlmSettings),
    state,
    progress,
    isPending,
    handleGenerate,
    handleExpand
  };
}
