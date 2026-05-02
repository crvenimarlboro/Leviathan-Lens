import { fallbackAnalysis } from "@/data/fallbackAnalysis";
import { buildRedesignSuggestions, summarizeStepRisk } from "@/lib/redesign";
import { simulatePersona } from "@/lib/scoring";
import { average, round } from "@/lib/utils";
import type { Persona, PolicyInput, SystemReport } from "@/types";

const aggregateCategoryLabels = [
  ["clarity", "clarity friction"],
  ["agency", "agency friction"],
  ["timeBurden", "time burden"],
  ["hiddenKnowledgeBurden", "hidden knowledge burden"],
  ["exclusionRisk", "exclusion risk"],
] as const;

function buildExecutiveSummary(report: Pick<SystemReport, "policy" | "aggregateScores" | "topRiskSteps" | "highRiskPersonas">) {
  const topCategories = [...aggregateCategoryLabels]
    .sort((left, right) => report.aggregateScores[right[0]] - report.aggregateScores[left[0]])
    .slice(0, 2)
    .map(([key, label]) => `${label} (${report.aggregateScores[key]}/100)`);
  const highestRiskStep = report.topRiskSteps[0];
  const highestRiskPersona = report.highRiskPersonas[0];

  return `${report.policy.title} creates its biggest strain around ${highestRiskStep?.title.toLowerCase() ?? "the core intake path"}. Across the persona set, the strongest burdens are ${topCategories.join(" and ")}, and ${highestRiskPersona?.name ?? "the highest-risk persona"} absorbs the highest overall friction at ${highestRiskPersona?.overallFriction ?? report.aggregateScores.overallFriction}/100.`;
}

function buildStudentChecklistItem(policy: PolicyInput, stepId: string) {
  const step = policy.processSteps.find((entry) => entry.id === stepId);

  switch (step?.kind) {
    case "qualify":
      return "Start with the eligibility and scope section first so you do not lose time guessing whether the process actually covers your case.";
    case "evidence":
      return "Use the closest evidence you have now, then explain briefly what is delayed and when you can provide it.";
    case "handoff":
      return "Treat advisers, tutors, managers, or other intermediaries as context support unless the policy clearly says they can decide.";
    case "submit":
      return "Before submitting, check the formal route, required evidence, and any alternate support options in one pass.";
    case "meeting":
      return "Prepare for any required interview, inspection, or appointment early and ask about alternatives if attendance is hard.";
    case "review":
    case "outcome":
    case "followup":
      return "Watch for updates or clarification requests during the review window so the process does not stall silently.";
    case "appeal":
      return "If the outcome goes against you, reuse the policy language to explain what context, evidence, or urgency was missed.";
    case "support":
      return "Ask for adjustments or a safer communication route early if the default process depends on disclosure, travel, or executive bandwidth.";
    default:
      return step ? `Map what "${step.title}" actually expects before you act so the process does not become a guessing game.` : undefined;
  }
}

function buildStaffChecklistItem(policy: PolicyInput, stepId: string) {
  const step = policy.processSteps.find((entry) => entry.id === stepId);

  switch (step?.kind) {
    case "qualify":
      return "Open the policy with a plain-language pathfinder that explains what qualifies, who decides, and what the first real action is.";
    case "evidence":
      return "Show accepted evidence examples, alternatives, and fallback rules directly beside the evidence step.";
    case "handoff":
      return "Remove unnecessary detours and explain any advisory role in one sentence if another route still owns the decision.";
    case "submit":
      return "Preview required fields, evidence expectations, and accessibility routes before the person enters the formal form.";
    case "meeting":
      return "Explain scheduling, preparation, attendance alternatives, and what happens if the person cannot complete the appointment as planned.";
    case "review":
    case "outcome":
      return "Make the decision window legible with status updates, likely timelines, and a clear description of what happens next.";
    case "appeal":
      return "Give rejected applicants a plain-language review template and say exactly what was missing or misunderstood.";
    case "support":
      return "Bring support, accommodation, and safer disclosure routes into the main flow instead of burying them in a separate track.";
    case "followup":
      return "Reduce process vigilance by clarifying response windows, reminders, and what happens if an update is missed.";
    default:
      return step ? `Rewrite "${step.title}" around the human task, not just the institution's internal process.` : undefined;
  }
}

function buildChecklist(stepIds: string[], itemsForStep: (stepId: string) => string | undefined, fallback: string[]) {
  const items = stepIds
    .map((stepId) => itemsForStep(stepId))
    .filter((item): item is string => Boolean(item));

  return [...new Set(items)].slice(0, 4).length > 0 ? [...new Set(items)].slice(0, 4) : fallback;
}

export function generateSystemReport(
  policy: PolicyInput,
  personas: Persona[],
  demoMode = true,
): SystemReport {
  const detailed = personas.map((persona) => ({
    persona,
    ...simulatePersona(policy, persona),
  }));

  const results = detailed.map((entry) => entry.result);
  const frictionPoints = results.flatMap((result) => result.frictionPoints);
  const topRiskSteps = summarizeStepRisk(
    policy,
    detailed.map((entry) => ({
      personaId: entry.persona.id,
      breakdown: entry.stepBreakdown,
    })),
  );
  const redesignSuggestions = buildRedesignSuggestions(policy, personas, results, topRiskSteps);

  const aggregateScores = {
    clarity: round(average(results.map((result) => result.scores.clarity))),
    agency: round(average(results.map((result) => result.scores.agency))),
    timeBurden: round(average(results.map((result) => result.scores.timeBurden))),
    hiddenKnowledgeBurden: round(
      average(results.map((result) => result.scores.hiddenKnowledgeBurden)),
    ),
    exclusionRisk: round(average(results.map((result) => result.scores.exclusionRisk))),
    overallFriction: round(average(results.map((result) => result.scores.overallFriction))),
  };

  const highRiskPersonas = [...results]
    .sort((left, right) => right.scores.overallFriction - left.scores.overallFriction)
    .slice(0, 4)
    .map((result) => {
      const persona = personas.find((entry) => entry.id === result.personaId);
      return {
        personaId: result.personaId,
        name: persona?.name ?? result.personaId,
        overallFriction: result.scores.overallFriction,
      };
    });
  const prioritizedStepIds = topRiskSteps.slice(0, 4).map((step) => step.stepId);

  return {
    id: `${policy.id}-report`,
    generatedAt: new Date().toISOString(),
    policy,
    personas,
    results,
    frictionPoints,
    redesignSuggestions,
    aggregateScores,
    highRiskPersonas,
    topRiskSteps: topRiskSteps.slice(0, 4),
    executiveSummary: buildExecutiveSummary({
      policy,
      aggregateScores,
      highRiskPersonas,
      topRiskSteps,
    }),
    studentChecklist: buildChecklist(
      prioritizedStepIds,
      (stepId) => buildStudentChecklistItem(policy, stepId),
      fallbackAnalysis.studentChecklist,
    ),
    staffChecklist: buildChecklist(
      prioritizedStepIds,
      (stepId) => buildStaffChecklistItem(policy, stepId),
      fallbackAnalysis.staffChecklist,
    ),
    limitations: fallbackAnalysis.limitations,
    demoMode,
    aiProvider: policy.aiProvider,
    aiModel: policy.aiModel,
  };
}
