import { personas } from "@/data/personas";
import { samplePolicies } from "@/data/samplePolicies";
import { analyzeReport } from "@/lib/ai";
import { createPolicyFromText, createPolicyFromTextWithAi } from "@/lib/policyInference";
import { generateSystemReport } from "@/lib/simulation";
import { hashString } from "@/lib/utils";
import { sanitizePolicyText } from "@/lib/validators";

const reportCache = new Map<string, ReturnType<typeof mergeAnalysis>>();

function mergeAnalysis(report: ReturnType<typeof generateSystemReport>, analysis: Awaited<ReturnType<typeof analyzeReport>>) {
  return {
    ...report,
    demoMode: analysis.demoMode,
    aiProvider: analysis.demoMode ? undefined : analysis.aiProvider ?? report.aiProvider,
    aiModel: analysis.demoMode ? undefined : analysis.aiModel ?? report.aiModel,
    aiNarrativeComplete: analysis.aiNarrativeComplete ?? false,
    aiNarrativeSections: analysis.aiNarrativeSections ?? [],
    executiveSummary: analysis.executiveSummary,
    studentChecklist: analysis.studentChecklist,
    staffChecklist: analysis.staffChecklist,
    topRiskSteps: report.topRiskSteps.map((step) => ({
      ...step,
      narrative: analysis.stepNarratives[step.stepId] ?? step.narrative,
    })),
    results: report.results.map((result) => ({
      ...result,
      summary: analysis.personaNarratives[result.personaId] ?? result.summary,
      frictionPoints: result.frictionPoints.map((point) => ({
        ...point,
        title: analysis.frictionPointNarratives[point.id]?.title ?? point.title,
        explanation: analysis.frictionPointNarratives[point.id]?.explanation ?? point.explanation,
      })),
    })),
    frictionPoints: report.frictionPoints.map((point) => ({
      ...point,
      title: analysis.frictionPointNarratives[point.id]?.title ?? point.title,
      explanation: analysis.frictionPointNarratives[point.id]?.explanation ?? point.explanation,
    })),
    redesignSuggestions: report.redesignSuggestions.map((suggestion) => ({
      ...suggestion,
      rationale: analysis.redesignNarratives[suggestion.id] ?? suggestion.rationale,
    })),
  };
}

function buildReportCacheKey(rawText: string, seedId: string) {
  return hashString(
    JSON.stringify({
      seedId,
      rawText,
      geminiModel: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
      openAiModel: process.env.OPENAI_MODEL ?? "gpt-5-mini",
      providerPreference: process.env.AI_PROVIDER ?? "gemini",
      hasGeminiKey: Boolean(process.env.GEMINI_API || process.env.GEMINI_API_KEY),
      hasOpenAiKey: Boolean(process.env.OPENAI_API || process.env.OPENAI_API_KEY),
    }),
  );
}

async function buildPolicy(rawText: string, seedId: string) {
  const heuristicPolicy = createPolicyFromText(rawText, seedId);

  if (heuristicPolicy.processSteps.length >= 3) {
    return heuristicPolicy;
  }

  return createPolicyFromTextWithAi(rawText, seedId);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as
      | {
          rawText?: string;
          seedId?: string;
        }
      | null;
    const fallbackPolicy = samplePolicies[0];
    const rawText = sanitizePolicyText(body?.rawText ?? fallbackPolicy.rawText);
    const seedId = body?.seedId ?? fallbackPolicy.id;
    const cacheKey = buildReportCacheKey(rawText, seedId);
    const cached = reportCache.get(cacheKey);

    if (cached) {
      return Response.json({ report: cached });
    }

    const policy = await buildPolicy(rawText, seedId);
    const report = generateSystemReport(policy, personas, policy.stepInferenceMode !== "ai");
    const analysis = await analyzeReport(report, {
      requireCompleteNarrative: true,
      requireGemini: true,
    });
    const merged = mergeAnalysis(report, analysis);

    if (!merged.demoMode) {
      reportCache.set(cacheKey, merged);
    }

    return Response.json({
      report: merged,
    });
  } catch {
    const report = generateSystemReport(samplePolicies[0], personas, true);
    const analysis = await analyzeReport(report, {
      requireCompleteNarrative: true,
      requireGemini: true,
    });
    return Response.json({
      report: mergeAnalysis(report, analysis),
    });
  }
}
