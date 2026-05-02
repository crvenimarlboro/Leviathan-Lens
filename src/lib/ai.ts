import { callProviderJson, getConfiguredProvider, getGeminiProvider } from "@/lib/aiProvider";
import { hashString } from "@/lib/utils";
import { validateAiPayload } from "@/lib/validators";
import type { AiAnalysisPayload, FrictionPoint, SystemReport } from "@/types";

const FULL_AI_SECTIONS = [
  "executiveSummary",
  "studentChecklist",
  "staffChecklist",
  "personaNarratives",
  "frictionPointNarratives",
  "stepNarratives",
  "redesignNarratives",
] as const;

const analysisCache = new Map<string, AiAnalysisPayload>();

interface AiOverviewDraft {
  executiveSummary: string;
  studentChecklist: string[];
  staffChecklist: string[];
  personaNarratives: Record<string, string>;
  redesignNarratives: Record<string, string>;
}

interface AiFrictionDraft {
  frictionPointNarratives: Record<
    string,
    {
      title: string;
      explanation: string;
    }
  >;
  stepNarratives: Record<string, string>;
}

function detectDeterministicClaritySignals(rawText: string) {
  const text = rawText.toLowerCase();
  return {
    hasEvidenceExamples:
      /(evidence may include|accepted evidence examples|medical note|support-plan note|screenshot)/.test(
        text,
      ),
    hasFallbackRoute:
      /(email fallback|portal is unavailable|emergency route|short emergency message)/.test(text),
    hasClearTimeline: /(within two working days|within 2 working days|working days)/.test(text),
    hasSupportRoute:
      /(accessibility support|reasonable adjustments|request support|accessibility adjustment)/.test(
        text,
      ),
    hasLateRoute:
      /(late requests may still be considered|late request route|late route)/.test(text),
  };
}

function violatesDeterministicNarrativeRules(report: SystemReport, text: string) {
  const normalized = text.toLowerCase();
  const signals = detectDeterministicClaritySignals(report.policy.rawText);
  const claimsVague = /(vague|unclear|ambiguous|guessing game|hidden)/.test(normalized);
  const claimsHighlyBroken = /(severely broken|highly broken|fundamentally broken)/.test(normalized);
  const hasClaritySignals =
    signals.hasEvidenceExamples ||
    signals.hasFallbackRoute ||
    signals.hasClearTimeline ||
    signals.hasSupportRoute ||
    signals.hasLateRoute;

  if (hasClaritySignals && claimsVague && report.aggregateScores.overallFriction <= 45) {
    return true;
  }

  if (claimsHighlyBroken && report.aggregateScores.overallFriction <= 45) {
    return true;
  }

  return false;
}

function applyNarrativeGuardrails(report: SystemReport, payload: AiAnalysisPayload) {
  const fallback = buildFallbackPayload(report);
  const next = { ...payload };

  if (violatesDeterministicNarrativeRules(report, next.executiveSummary)) {
    next.executiveSummary = fallback.executiveSummary;
  }

  for (const result of report.results) {
    const current = next.personaNarratives[result.personaId];
    if (!current) continue;
    if (violatesDeterministicNarrativeRules(report, current)) {
      next.personaNarratives[result.personaId] = fallback.personaNarratives[result.personaId];
    }
  }

  for (const step of report.topRiskSteps) {
    const current = next.stepNarratives[step.stepId];
    if (!current) continue;
    if (violatesDeterministicNarrativeRules(report, current)) {
      next.stepNarratives[step.stepId] = fallback.stepNarratives[step.stepId];
    }
  }

  for (const suggestion of report.redesignSuggestions) {
    const current = next.redesignNarratives[suggestion.id];
    if (!current) continue;
    if (violatesDeterministicNarrativeRules(report, current)) {
      next.redesignNarratives[suggestion.id] = fallback.redesignNarratives[suggestion.id];
    }
  }

  return next;
}

function buildFallbackPayload(report: SystemReport): AiAnalysisPayload {
  return {
    demoMode: true,
    executiveSummary: report.executiveSummary,
    studentChecklist: report.studentChecklist,
    staffChecklist: report.staffChecklist,
    personaNarratives: Object.fromEntries(
      report.results.map((result) => [result.personaId, result.summary]),
    ),
    frictionPointNarratives: Object.fromEntries(
      report.frictionPoints.map((point) => [
        point.id,
        {
          title: point.title,
          explanation: point.explanation,
        },
      ]),
    ),
    stepNarratives: Object.fromEntries(
      report.topRiskSteps.map((step) => [
        step.stepId,
        step.narrative ??
          `${step.title} is averaging ${step.averageFriction}/100 friction and hitting ${step.affectedPersonaIds.length} personas especially hard.`,
      ]),
    ),
    redesignNarratives: Object.fromEntries(
      report.redesignSuggestions.map((suggestion) => [suggestion.id, suggestion.rationale]),
    ),
    aiProvider: "deterministic",
    aiNarrativeComplete: false,
    aiNarrativeSections: [],
  };
}

function getVisibleFrictionPoints(report: SystemReport) {
  const visiblePoints = new Map<string, FrictionPoint>();

  for (const result of report.results) {
    for (const point of result.frictionPoints.slice(0, 2)) {
      visiblePoints.set(point.id, point);
    }
  }

  return [...visiblePoints.values()];
}

function buildOverviewPrompt(report: SystemReport) {
  const personaKeys = Object.fromEntries(
    report.results.map((result) => [result.personaId, "1-2 sentence string"]),
  );
  const redesignKeys = Object.fromEntries(
    report.redesignSuggestions.map((suggestion) => [suggestion.id, "1-2 sentence string"]),
  );

  return [
    "Write the overview layer for Leviathan Lens.",
    "Use the deterministic scores exactly as provided. Do not change any numbers.",
    "Return valid JSON only with exactly these top-level keys: executiveSummary, studentChecklist, staffChecklist, personaNarratives, redesignNarratives.",
    "",
    "Required JSON shape:",
    JSON.stringify(
      {
        executiveSummary: "2-3 sentence string",
        studentChecklist: ["3-5 short strings"],
        staffChecklist: ["3-5 short strings"],
        personaNarratives: personaKeys,
        redesignNarratives: redesignKeys,
      },
      null,
      2,
    ),
    "",
    "Writing rules:",
    "- executiveSummary: 2 to 3 sentences.",
    "- studentChecklist and staffChecklist: 3 to 5 short actions each.",
    "- personaNarratives: 1 to 2 sentences per persona.",
    "- redesignNarratives: 1 to 2 sentences per suggestion.",
    "- Do not describe clear sections as vague when the policy includes concrete evidence examples, fallback routes, deadlines, timelines, or support paths.",
    "- If overall friction is low, emphasize what improved instead of calling the policy highly broken.",
    "- Never invent scores or contradict deterministic score direction.",
    "",
    "Policy and score data:",
    JSON.stringify({
      policy: {
        title: report.policy.title,
        organization: report.policy.organization,
        systemType: report.policy.systemType,
      },
      aggregateScores: report.aggregateScores,
      highRiskPersonas: report.highRiskPersonas,
      topRiskSteps: report.topRiskSteps.map((step) => ({
        stepId: step.stepId,
        title: step.title,
        averageFriction: step.averageFriction,
      })),
      personas: report.results.map((result) => ({
        personaId: result.personaId,
        scores: result.scores,
        highestRiskStepId: result.highestRiskStepId,
        visibleFrictionPoints: result.frictionPoints.slice(0, 2).map((point) => ({
          id: point.id,
          category: point.category,
          score: point.score,
          evidenceFromPolicy: point.evidenceFromPolicy,
        })),
      })),
      redesignSuggestions: report.redesignSuggestions.map((suggestion) => ({
        suggestionId: suggestion.id,
        title: suggestion.title,
        priorityScore: suggestion.priorityScore,
        before: suggestion.before,
        after: suggestion.after,
        affectedPersonaIds: suggestion.affectedPersonaIds,
      })),
    }),
  ].join("\n");
}

function buildFrictionPrompt(report: SystemReport, visibleFrictionPoints: FrictionPoint[]) {
  const frictionKeys = Object.fromEntries(
    visibleFrictionPoints.map((point) => [
      point.id,
      {
        title: "short string",
        explanation: "1 sentence string",
      },
    ]),
  );
  const stepKeys = Object.fromEntries(
    report.topRiskSteps.map((step) => [step.stepId, "1 sentence string"]),
  );

  return [
    "Write the visible friction-map layer for Leviathan Lens.",
    "Use the deterministic scores exactly as provided. Do not change any numbers.",
    "Return valid JSON only with exactly these top-level keys: frictionPointNarratives, stepNarratives.",
    "",
    "Required JSON shape:",
    JSON.stringify(
      {
        frictionPointNarratives: frictionKeys,
        stepNarratives: stepKeys,
      },
      null,
      2,
    ),
    "",
    "Writing rules:",
    "- frictionPointNarratives titles: short and specific.",
    "- frictionPointNarratives explanations: 1 sentence each.",
    "- stepNarratives: 1 sentence each.",
    "- Do not call a step vague when clause text includes concrete examples, timeline, fallback route, or support path.",
    "- Never invent scores or claim severe breakage for low-friction outcomes.",
    "",
    "Visible friction-point data:",
    JSON.stringify({
      visibleFrictionPoints: visibleFrictionPoints.map((point) => ({
        id: point.id,
        personaId: point.personaId,
        stepId: point.stepId,
        category: point.category,
        severity: point.severity,
        score: point.score,
        evidenceFromPolicy: point.evidenceFromPolicy,
      })),
      topRiskSteps: report.topRiskSteps.map((step) => ({
        stepId: step.stepId,
        title: step.title,
        averageFriction: step.averageFriction,
        affectedPersonaIds: step.affectedPersonaIds,
        policyClause:
          report.policy.processSteps.find((entry) => entry.id === step.stepId)?.policyClause ?? "",
      })),
    }),
  ].join("\n");
}

function validateOverviewDraft(report: SystemReport, payload: unknown): payload is AiOverviewDraft {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const candidate = payload as Partial<AiOverviewDraft>;
  const personaIds = report.results.map((result) => result.personaId);
  const suggestionIds = report.redesignSuggestions.map((suggestion) => suggestion.id);
  const hasStringArray = (value: unknown) =>
    Array.isArray(value) && value.every((entry) => typeof entry === "string");
  const hasStringRecord = (value: unknown, keys: string[]) =>
    typeof value === "object" &&
    value !== null &&
    keys.every((key) => typeof (value as Record<string, unknown>)[key] === "string");

  return (
    typeof candidate.executiveSummary === "string" &&
    hasStringArray(candidate.studentChecklist) &&
    hasStringArray(candidate.staffChecklist) &&
    hasStringRecord(candidate.personaNarratives, personaIds) &&
    hasStringRecord(candidate.redesignNarratives, suggestionIds)
  );
}

function validateFrictionDraft(
  report: SystemReport,
  visibleFrictionPoints: FrictionPoint[],
  payload: unknown,
): payload is AiFrictionDraft {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const candidate = payload as Partial<AiFrictionDraft>;
  const visiblePointIds = visibleFrictionPoints.map((point) => point.id);
  const stepIds = report.topRiskSteps.map((step) => step.stepId);

  return (
    typeof candidate.frictionPointNarratives === "object" &&
    candidate.frictionPointNarratives !== null &&
    visiblePointIds.every((id) => {
      const value = candidate.frictionPointNarratives?.[id];
      return (
        typeof value === "object" &&
        value !== null &&
        typeof value.title === "string" &&
        typeof value.explanation === "string"
      );
    }) &&
    typeof candidate.stepNarratives === "object" &&
    candidate.stepNarratives !== null &&
    stepIds.every((id) => typeof candidate.stepNarratives?.[id] === "string")
  );
}

function buildAnalysisCacheKey(report: SystemReport, providerKey: string) {
  return `${providerKey}:${hashString(
    JSON.stringify({
      policyId: report.policy.id,
      rawText: report.policy.rawText,
      aggregateScores: report.aggregateScores,
      visibleFrictionPointIds: getVisibleFrictionPoints(report).map((point) => point.id),
      topRiskStepIds: report.topRiskSteps.map((step) => step.stepId),
      redesignIds: report.redesignSuggestions.map((suggestion) => suggestion.id),
    }),
  )}`;
}

export async function analyzeReport(
  report: SystemReport,
  options?: { requireCompleteNarrative?: boolean; requireGemini?: boolean },
) {
  const fallback = buildFallbackPayload(report);
  const provider = options?.requireGemini
    ? getGeminiProvider()
    : getGeminiProvider() ?? getConfiguredProvider();

  if (!provider) {
    return fallback;
  }

  const cacheKey = buildAnalysisCacheKey(report, `${provider.provider}:${provider.model}`);
  const cached = analysisCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const visibleFrictionPoints = getVisibleFrictionPoints(report);

  try {
    const [overviewResult, frictionResult] = await Promise.allSettled([
      callProviderJson<AiOverviewDraft>({
        provider,
        instructions:
          "You are the narrative writer for a policy-friction simulator. Return JSON only and preserve all deterministic scores.",
        prompt: buildOverviewPrompt(report),
      }),
      callProviderJson<AiFrictionDraft>({
        provider,
        instructions:
          "You are the friction-map writer for a policy-friction simulator. Return JSON only and preserve all deterministic scores.",
        prompt: buildFrictionPrompt(report, visibleFrictionPoints),
      }),
    ]);

    const overviewPayload =
      overviewResult.status === "fulfilled" && validateOverviewDraft(report, overviewResult.value)
        ? overviewResult.value
        : null;
    const frictionPayload =
      frictionResult.status === "fulfilled" &&
      validateFrictionDraft(report, visibleFrictionPoints, frictionResult.value)
        ? frictionResult.value
        : null;

    if (!overviewPayload || !frictionPayload) {
      return fallback;
    }

    const normalized: AiAnalysisPayload = {
      ...fallback,
      ...overviewPayload,
      frictionPointNarratives: {
        ...fallback.frictionPointNarratives,
        ...frictionPayload.frictionPointNarratives,
      },
      stepNarratives: {
        ...fallback.stepNarratives,
        ...frictionPayload.stepNarratives,
      },
      demoMode: false,
      aiProvider: provider.provider,
      aiModel: provider.model,
      aiNarrativeComplete: true,
      aiNarrativeSections: [...FULL_AI_SECTIONS],
    };

    const guarded = applyNarrativeGuardrails(report, normalized);

    if (!validateAiPayload(guarded)) {
      return fallback;
    }

    analysisCache.set(cacheKey, guarded);
    return guarded;
  } catch {
    return fallback;
  }
}
