import { z } from "zod";

export const classificationResultSchema = z.object({
  domain: z.enum(["ai_algo_mgmt", "org_support_stress", "innovation_voice", "general"]),
  mode: z.enum(["strong_support", "general_mode"]),
  confidence: z.number().min(0).max(1),
  reason: z.string().min(10)
});

export type ClassificationResult = z.infer<typeof classificationResultSchema>;
