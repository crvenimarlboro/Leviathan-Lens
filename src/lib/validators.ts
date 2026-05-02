import type { AiAnalysisPayload } from "@/types";

export function sanitizePolicyText(rawText: string) {
  return rawText.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function derivePolicyTitle(rawText: string) {
  const firstLine = sanitizePolicyText(rawText).split("\n")[0] ?? "Untitled policy";
  return firstLine.slice(0, 80).trim() || "Untitled policy";
}

export function validateAiPayload(payload: unknown): payload is AiAnalysisPayload {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const candidate = payload as Partial<AiAnalysisPayload>;
  const hasStringArray = (value: unknown) =>
    Array.isArray(value) && value.every((entry) => typeof entry === "string");
  const hasStringRecord = (value: unknown) =>
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every((entry) => typeof entry === "string");
  const hasFrictionRecord = (value: unknown) =>
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every(
      (entry) =>
        typeof entry === "object" &&
        entry !== null &&
        typeof (entry as { title?: unknown }).title === "string" &&
        typeof (entry as { explanation?: unknown }).explanation === "string",
    );

  return (
    typeof candidate.demoMode === "boolean" &&
    typeof candidate.executiveSummary === "string" &&
    hasStringArray(candidate.studentChecklist) &&
    hasStringArray(candidate.staffChecklist) &&
    hasStringRecord(candidate.personaNarratives) &&
    hasFrictionRecord(candidate.frictionPointNarratives) &&
    hasStringRecord(candidate.stepNarratives) &&
    hasStringRecord(candidate.redesignNarratives) &&
    (candidate.aiProvider === undefined || typeof candidate.aiProvider === "string") &&
    (candidate.aiModel === undefined || typeof candidate.aiModel === "string") &&
    (candidate.aiNarrativeComplete === undefined ||
      typeof candidate.aiNarrativeComplete === "boolean") &&
    (candidate.aiNarrativeSections === undefined || hasStringArray(candidate.aiNarrativeSections))
  );
}
