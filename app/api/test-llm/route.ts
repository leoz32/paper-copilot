import { NextResponse } from "next/server";
import { llmSettingsSchema } from "@/lib/schemas/llm";

export async function POST(request: Request) {
  const json = await request.json();
  const settings = llmSettingsSchema.parse(json.llmSettings);

  if (!settings.apiKey) {
    return NextResponse.json({
      providerLabel: settings.providerLabel,
      model: settings.model,
      ok: true,
      mode: "stub"
    });
  }

  const endpoint = `${settings.baseURL.replace(/\/$/, "")}/models`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${settings.apiKey}`
    }
  });

  if (!response.ok) {
    const details = await response.text();
    return NextResponse.json({ error: `Connection failed (${response.status}): ${details}` }, { status: 400 });
  }

  return NextResponse.json({
    providerLabel: settings.providerLabel,
    model: settings.model,
    ok: true,
    mode: "live"
  });
}
