import type { LlmSettings } from "@/lib/schemas/llm";

export type ProviderPreset = {
  id: string;
  label: string;
  settings: LlmSettings;
};

export const providerPresets: ProviderPreset[] = [
  {
    id: "openai",
    label: "OpenAI",
    settings: {
      providerLabel: "openai",
      baseURL: "https://api.openai.com/v1",
      apiKey: "",
      model: "gpt-4o-mini"
    }
  },
  {
    id: "deepseek",
    label: "DeepSeek",
    settings: {
      providerLabel: "deepseek",
      baseURL: "https://api.deepseek.com/v1",
      apiKey: "",
      model: "deepseek-chat"
    }
  },
  {
    id: "qwen-compatible",
    label: "Qwen Compatible",
    settings: {
      providerLabel: "qwen-compatible",
      baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      apiKey: "",
      model: "qwen-plus"
    }
  },
  {
    id: "custom",
    label: "Custom Compatible",
    settings: {
      providerLabel: "custom",
      baseURL: "https://api.openai.com/v1",
      apiKey: "",
      model: "gpt-4o-mini"
    }
  }
];
