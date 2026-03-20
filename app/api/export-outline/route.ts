import { NextResponse } from "next/server";
import { expandedModelSchema } from "@/lib/schemas/expanded-model";

export async function POST(request: Request) {
  const json = await request.json();
  const expanded = expandedModelSchema.parse(json);

  const markdown = `# Research Outline

## Core Logic
${expanded.coreLogic}

## Hypotheses
${expanded.hypotheses.map((item) => `- ${item.id}: ${item.text}\n  - Rationale: ${item.rationale}`).join("\n")}

## Theories
${expanded.theories.map((item) => `- ${item}`).join("\n")}

## PROCESS Recommendation
- ${expanded.processRecommendation}

## Opening Abstract
${expanded.openingAbstract}

## Risks
${expanded.risks.map((item) => `- ${item}`).join("\n")}
`;

  return NextResponse.json({ markdown });
}
