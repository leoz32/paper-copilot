import { z } from "zod";

export const topicInputSchema = z.object({
  topic: z.string().trim().min(5).max(300),
  audience: z.enum(["junior_faculty", "graduate_student", "other"]).default("junior_faculty"),
  journalTarget: z.enum(["cssci", "ssci", "unspecified"]).default("cssci"),
  timeHorizon: z.enum(["2_weeks", "1_month", "flexible"]).default("2_weeks"),
  preferredDomain: z
    .enum(["auto", "ai_algo_mgmt", "org_support_stress", "innovation_voice"])
    .default("auto"),
  notes: z.string().trim().max(500).optional()
});

export type TopicInput = z.infer<typeof topicInputSchema>;
