import { z } from "zod";

export const hypothesisSchema = z.object({
  id: z.string().min(2),
  text: z.string().min(10),
  rationale: z.string().min(15)
});

export const expandedModelSchema = z.object({
  candidateId: z.string().min(1),
  modelType: z.enum(["direct", "mediation", "moderation", "moderated_mediation"]),
  coreLogic: z.string().min(20),
  hypotheses: z.array(hypothesisSchema).min(3),
  theories: z.array(z.string().min(3)).min(1),
  processRecommendation: z.string().min(3),
  openingAbstract: z.string().min(50),
  risks: z.array(z.string().min(10)).min(2)
});

export type ExpandedModel = z.infer<typeof expandedModelSchema>;
