import { z } from "zod";

const scoreSchema = z.object({
  novelty: z.number().int().min(1).max(5),
  journalFit: z.number().int().min(1).max(5),
  twoWeekFeasibility: z.number().int().min(1).max(5),
  overall: z.number().int().min(1).max(5)
});

export const candidateSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(10),
  researchQuestion: z.string().min(20),
  iv: z.array(z.string().min(2)).min(1),
  dv: z.array(z.string().min(2)).min(1),
  mediators: z.array(z.string().min(2)).min(1),
  moderators: z.array(z.string().min(2)).min(1),
  domainMode: z.enum(["strong_support", "general_mode"]),
  scores: scoreSchema,
  whyItMightWork: z.string().min(20),
  whyItMightFail: z.string().min(20)
});

export const candidateListSchema = z.object({
  candidates: z.array(candidateSchema).min(1).max(8)
});

export type Candidate = z.infer<typeof candidateSchema>;
