import { average, clamp, round } from "@/lib/utils";
import type {
  BurdenCategory,
  FrictionPoint,
  Persona,
  PolicyInput,
  ProcessStep,
  SimulationResult,
} from "@/types";

export interface StepBreakdown {
  stepId: string;
  stepTitle: string;
  categoryScores: Record<BurdenCategory, number>;
  averageFriction: number;
}

export interface DetailedSimulationResult {
  result: SimulationResult;
  stepBreakdown: StepBreakdown[];
}

const categoryBlueprints = [
  { key: "clarity" as const, scoreKey: "clarityCost" as const, label: "clarity friction" },
  { key: "agency" as const, scoreKey: "agencyCost" as const, label: "agency friction" },
  { key: "time" as const, scoreKey: "timeCost" as const, label: "time burden" },
  {
    key: "knowledge" as const,
    scoreKey: "knowledgeCost" as const,
    label: "hidden knowledge burden",
  },
  { key: "exclusion" as const, scoreKey: "exclusionCost" as const, label: "exclusion risk" },
];

const categoryLabels: Record<BurdenCategory, string> = {
  clarity: "clarity friction",
  agency: "agency friction",
  time: "time pressure",
  knowledge: "hidden knowledge burden",
  exclusion: "exclusion risk",
};

function scoreStepCategory(step: ProcessStep, persona: Persona, category: BurdenCategory) {
  const baseCostKey = categoryBlueprints.find((entry) => entry.key === category)?.scoreKey;

  if (!baseCostKey) {
    return 0;
  }

  const sensitivityKey = `${category === "time" ? "time" : category}Sensitivity` as const;
  const baseCost = step.baseCosts[baseCostKey];
  const sensitivity = persona.sensitivities[sensitivityKey];
  const sensitivityFactor = 0.7 + sensitivity * 0.25;

  return clamp((baseCost / 5) * 100 * sensitivityFactor, 0, 100);
}

function severityFromScore(score: number): FrictionPoint["severity"] {
  if (score >= 80) return "critical";
  if (score >= 65) return "high";
  if (score >= 45) return "medium";
  return "low";
}

function explainFriction(persona: Persona, step: ProcessStep, category: BurdenCategory) {
  const categoryLabel =
    category === "knowledge"
      ? "hidden institutional knowledge"
      : category === "time"
        ? "time pressure"
        : category === "exclusion"
          ? "exclusion risk"
          : `${category} friction`;

  const stepHint =
    step.kind === "handoff"
      ? "The policy adds a handoff or gatekeeper before the real decision-maker, which can create confusion and delay."
      : step.kind === "evidence"
        ? "The evidence clause assumes the person knows what counts and can obtain it quickly."
        : step.kind === "appeal"
          ? "The challenge step expects the person to explain what was missing or misunderstood in institutional language."
          : step.kind === "review" || step.kind === "outcome"
            ? "The wait period pushes uncertainty onto the person while the institution still expects steady follow-through."
            : step.kind === "submit"
              ? "Using the wrong route or incomplete submission can restart the process."
              : step.kind === "meeting"
                ? "The process requires a meeting, inspection, or assessment that may be hard to schedule or attend."
                : step.kind === "support"
                  ? "The support route exists, but it may still depend on disclosure, timing, or institutional fluency."
                  : "The step depends on understanding policy rules and role boundaries before support is available.";

  return `${stepHint} For ${persona.name}, this becomes ${categoryLabel} because of ${persona.riskFactors[0]?.toLowerCase() ?? "their current constraints"}.`;
}

function buildFrictionPoints(persona: Persona, step: ProcessStep, categoryScores: Record<BurdenCategory, number>) {
  const sortedCategories = [...categoryBlueprints]
    .map((category) => ({
      category: category.key,
      score: categoryScores[category.key],
      label: category.label,
    }))
    .sort((left, right) => right.score - left.score);

  return sortedCategories
    .filter((entry, index) => entry.score >= 55 || (index === 0 && entry.score >= 40))
    .slice(0, 2)
    .map<FrictionPoint>((entry) => ({
      id: `${persona.id}-${step.id}-${entry.category}`,
      personaId: persona.id,
      stepId: step.id,
      category: entry.category,
      severity: severityFromScore(entry.score),
      score: round(entry.score),
      title: `${step.title} creates ${entry.label}`,
      explanation: explainFriction(persona, step, entry.category),
      evidenceFromPolicy:
        step.policyClause ?? "This step is inferred from the uploaded policy text.",
    }));
}

export function simulatePersona(policy: PolicyInput, persona: Persona): DetailedSimulationResult {
  const stepBreakdown = policy.processSteps.map<StepBreakdown>((step) => {
    const categoryScores: Record<BurdenCategory, number> = {
      clarity: scoreStepCategory(step, persona, "clarity"),
      agency: scoreStepCategory(step, persona, "agency"),
      time: scoreStepCategory(step, persona, "time"),
      knowledge: scoreStepCategory(step, persona, "knowledge"),
      exclusion: scoreStepCategory(step, persona, "exclusion"),
    };

    return {
      stepId: step.id,
      stepTitle: step.title,
      categoryScores,
      averageFriction: round(average(Object.values(categoryScores))),
    };
  });

  const clarity = round(average(stepBreakdown.map((step) => step.categoryScores.clarity)));
  const agency = round(average(stepBreakdown.map((step) => step.categoryScores.agency)));
  const timeBurden = round(average(stepBreakdown.map((step) => step.categoryScores.time)));
  const hiddenKnowledgeBurden = round(
    average(stepBreakdown.map((step) => step.categoryScores.knowledge)),
  );
  const exclusionRisk = round(average(stepBreakdown.map((step) => step.categoryScores.exclusion)));
  const overallFriction = round(
    clarity * 0.2 +
      agency * 0.2 +
      timeBurden * 0.2 +
      hiddenKnowledgeBurden * 0.25 +
      exclusionRisk * 0.15,
  );

  const frictionPoints = stepBreakdown.flatMap((breakdown) => {
    const step = policy.processSteps.find((entry) => entry.id === breakdown.stepId);
    if (!step) return [];
    return buildFrictionPoints(persona, step, breakdown.categoryScores);
  });

  const highestRiskStep = [...stepBreakdown].sort(
    (left, right) => right.averageFriction - left.averageFriction,
  )[0];
  const rankedCategories: Array<{ category: BurdenCategory; score: number }> = [
    { category: "clarity" as BurdenCategory, score: clarity },
    { category: "agency" as BurdenCategory, score: agency },
    { category: "time" as BurdenCategory, score: timeBurden },
    { category: "knowledge" as BurdenCategory, score: hiddenKnowledgeBurden },
    { category: "exclusion" as BurdenCategory, score: exclusionRisk },
  ].sort((left, right) => right.score - left.score);
  const topCategories = rankedCategories
    .slice(0, 2)
    .map((entry) => categoryLabels[entry.category]);
  const highestRiskStepTitle =
    highestRiskStep?.stepTitle.toLowerCase() ??
    policy.processSteps[0]?.title.toLowerCase() ??
    "the first decision point";
  const constraint =
    persona.riskFactors[0]?.toLowerCase() ?? persona.constraints[0]?.toLowerCase() ?? "their constraints";
  const leadingFriction = frictionPoints[0]?.title.toLowerCase();
  const summary = [
    `${persona.name} feels the most strain at ${highestRiskStepTitle}, where ${topCategories[0]}${topCategories[1] ? ` and ${topCategories[1]}` : ""} spike first.`,
    leadingFriction
      ? `The current wording turns that step into ${leadingFriction} rather than a clear support route.`
      : "The current wording still expects the student to infer too much from the process on their own.",
    `That matters more for ${persona.name} because of ${constraint}.`,
  ].join(" ");

  return {
    result: {
      id: `${policy.id}-${persona.id}`,
      policyId: policy.id,
      personaId: persona.id,
      scores: {
        clarity,
        agency,
        timeBurden,
        hiddenKnowledgeBurden,
        exclusionRisk,
        overallFriction,
      },
      frictionPoints,
      summary,
      highestRiskStepId: highestRiskStep?.stepId ?? policy.processSteps[0]?.id ?? "",
    },
    stepBreakdown,
  };
}
