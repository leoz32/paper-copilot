export function normalizeTopic(topic: string) {
  return topic.replace(/\s+/g, " ").trim();
}
