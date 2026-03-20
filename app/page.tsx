import { HomePageClient } from "@/components/home-page-client";
import { getDefaultLlmSettings } from "@/lib/llm/defaults";

export default function HomePage() {
  return <HomePageClient initialLlmSettings={getDefaultLlmSettings()} />;
}
