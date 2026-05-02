import { average, clamp, round } from "@/lib/utils";
import type {
  Persona,
  PolicyInput,
  ProcessStep,
  RedesignSuggestion,
  RiskStepSummary,
  SimulationResult,
} from "@/types";
import type { StepBreakdown } from "@/lib/scoring";

const suggestionLibrary: Record<
  ProcessStep["kind"],
  Pick<RedesignSuggestion, "title" | "effort" | "impact" | "before" | "after">
> = {
  qualify: {
    title: "Open with a plain-language pathfinder",
    effort: "low",
    impact: "high",
    before: "People have to decode eligibility, scope, and ownership before they know whether the process can help them.",
    after: "Start with a short pathfinder: what qualifies, who decides, and what the first real action is.",
  },
  evidence: {
    title: "Turn evidence into a menu, not a guessing game",
    effort: "medium",
    impact: "high",
    before: "People infer which documents count and whether alternatives are acceptable.",
    after: "Show accepted evidence examples, alternatives, and fallback rules directly beside the evidence step.",
  },
  handoff: {
    title: "Remove unnecessary gatekeeper detours",
    effort: "low",
    impact: "high",
    before: "The process sends people through another person or route before they reach the real decision-maker.",
    after: "Make the formal route primary and explain any advisory role in one sentence.",
  },
  submit: {
    title: "Preview the whole submission checklist in one place",
    effort: "medium",
    impact: "medium",
    before: "People discover missing evidence or the wrong route only after starting the application.",
    after: "Show steps, required evidence, and accessibility options before submission begins.",
  },
  meeting: {
    title: "Make required appointments easier to complete",
    effort: "medium",
    impact: "medium",
    before: "The process assumes the person can attend an inspection, interview, or assessment without extra support.",
    after: "Explain scheduling, alternatives, preparation, and what happens if attendance is difficult.",
  },
  review: {
    title: "Reduce uncertainty during the decision window",
    effort: "medium",
    impact: "medium",
    before: "People are told to wait without a clear status view or likely timeline.",
    after: "Provide a simple status tracker and reminder language that explains what happens during review.",
  },
  outcome: {
    title: "Make outcomes and next steps legible",
    effort: "low",
    impact: "medium",
    before: "The policy leaves the final outcome, payment, or delivery stage vague once review ends.",
    after: "Say when the decision, payment, or service actually arrives and what follow-up happens next.",
  },
  appeal: {
    title: "Give people a plain-language challenge script",
    effort: "low",
    impact: "high",
    before: "The appeal step expects people to explain what was missing or misunderstood in institutional terms.",
    after: "Show example challenge reasons, a fill-in template, and who will review the appeal next.",
  },
  support: {
    title: "Surface support routes before disclosure becomes the burden",
    effort: "low",
    impact: "high",
    before: "The support route exists, but people have to discover it only after the default path becomes hard.",
    after: "Bring accommodations, adjustments, and safer communication routes into the main flow early.",
  },
  followup: {
    title: "Reduce the burden of process vigilance",
    effort: "low",
    impact: "medium",
    before: "The policy expects steady monitoring and quick replies without making the follow-up load visible.",
    after: "Clarify response windows, reminders, and what happens if updates are delayed.",
  },
  other: {
    title: "Rewrite the step in plain operational language",
    effort: "medium",
    impact: "medium",
    before: "The policy leaves this part of the journey underspecified or institution-centric.",
    after: "Rewrite the step around what the human must do, know, wait for, and recover from.",
  },
};

function summarizeClauseSignals(clause: string | undefined) {
  const text = (clause ?? "").toLowerCase();
  const signals: string[] = [];

  if (/must|required|failure to|correct form/.test(text)) {
    signals.push("strict compliance language");
  }

  if (/appropriate evidence|where available|normally|may consult|other serious/.test(text)) {
    signals.push("ambiguous institutional wording");
  }

  if (/same-day|different staff member|reasonable adjustments|not required/.test(text)) {
    signals.push("some mitigation language");
  }

  return signals;
}

function normalizeActionKey(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function deduplicateRedesignSuggestions(suggestions: RedesignSuggestion[]) {
  const byAction = new Map<string, RedesignSuggestion>();

  for (const suggestion of suggestions) {
    const key = normalizeActionKey(`${suggestion.title} ${suggestion.after}`);
    const existing = byAction.get(key);

    if (!existing) {
      byAction.set(key, {
        ...suggestion,
        targetStepIds: [...new Set(suggestion.targetStepIds)],
        affectedPersonaIds: [...new Set(suggestion.affectedPersonaIds)],
      });
      continue;
    }

    const winner =
      suggestion.priorityScore > existing.priorityScore ? suggestion : existing;
    const merged: RedesignSuggestion = {
      ...winner,
      targetStepIds: [
        ...new Set([...existing.targetStepIds, ...suggestion.targetStepIds]),
      ],
      affectedPersonaIds: [
        ...new Set([...existing.affectedPersonaIds, ...suggestion.affectedPersonaIds]),
      ],
    };
    byAction.set(key, merged);
  }

  return [...byAction.values()].sort(
    (left, right) => right.priorityScore - left.priorityScore,
  );
}

export function summarizeStepRisk(
  policy: PolicyInput,
  detailedBreakdowns: Array<{ personaId: string; breakdown: StepBreakdown[] }>,
): RiskStepSummary[] {
  return policy.processSteps
    .map((step) => {
      const perPersona = detailedBreakdowns.map((detail) => {
        const breakdown = detail.breakdown.find((entry) => entry.stepId === step.id);
        return {
          personaId: detail.personaId,
          score: breakdown?.averageFriction ?? 0,
        };
      });

      return {
        stepId: step.id,
        title: step.title,
        averageFriction: round(average(perPersona.map((entry) => entry.score))),
        affectedPersonaIds: perPersona
          .filter((entry) => entry.score >= 55)
          .map((entry) => entry.personaId),
      };
    })
    .sort((left, right) => right.averageFriction - left.averageFriction);
}

export function buildRedesignSuggestions(
  policy: PolicyInput,
  personas: Persona[],
  results: SimulationResult[],
  topRiskSteps: RiskStepSummary[],
): RedesignSuggestion[] {
  const suggestions = topRiskSteps
    .filter((step) => step.averageFriction >= 50)
    .map((step) => {
      const policyStep = policy.processSteps.find((entry) => entry.id === step.stepId);
      const template = suggestionLibrary[policyStep?.kind ?? "other"];
      const affectedPersonaIds =
        step.affectedPersonaIds.length > 0
          ? step.affectedPersonaIds
          : results
              .filter((result) => result.highestRiskStepId === step.stepId)
              .map((result) => result.personaId);
      const affectedResults = results.filter((result) => affectedPersonaIds.includes(result.personaId));
      const averageAffectedFriction = average(
        affectedResults.map((result) => result.scores.overallFriction),
      );
      const affectedPersonaCountNormalized = (affectedPersonaIds.length / personas.length) * 100;
      const severityBonus = policyStep?.isBlockingStep ? 100 : policyStep?.isDelayStep ? 70 : 40;
      const priorityScore = round(
        clamp(
          averageAffectedFriction * 0.55 +
            affectedPersonaCountNormalized * 0.25 +
            severityBonus * 0.2,
        ),
      );
      const signals = summarizeClauseSignals(policyStep?.policyClause);
      const signalSummary =
        signals.length > 0
          ? `The current clause mixes ${signals.join(" and ")}.`
          : "The current clause still leaves students to improvise around process details.";

      return {
        id: `redesign-${step.stepId}`,
        title:
          policyStep?.kind === "other"
            ? `Rewrite "${policyStep.title}" in plain language`
            : template.title,
        targetStepIds: [step.stepId],
        affectedPersonaIds,
        priorityScore,
        effort: template.effort,
        impact: template.impact,
        before: template.before,
        after: template.after,
        rationale: `${signalSummary} ${affectedPersonaIds.length} of ${personas.length} personas are meaningfully affected here, and the step is averaging ${step.averageFriction}/100 friction across the people it hits hardest.`,
      };
    })
    .sort((left, right) => right.priorityScore - left.priorityScore);

  return deduplicateRedesignSuggestions(suggestions);
}
