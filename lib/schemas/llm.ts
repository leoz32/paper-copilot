import { z } from "zod";

export const llmSettingsSchema = z.object({
  providerLabel: z.string().trim().min(1).max(50).default("custom"),
  baseURL: z.string().trim().url(),
  apiKey: z.string().trim().min(1).optional(),
  model: z.string().trim().min(1)
});

export type LlmSettings = z.infer<typeof llmSettingsSchema>;
