import { SettingsPageClient } from "@/components/settings-page-client";
import { getDefaultLlmSettings } from "@/lib/llm/defaults";

export default function SettingsPage() {
  return <SettingsPageClient initialLlmSettings={getDefaultLlmSettings()} />;
}
