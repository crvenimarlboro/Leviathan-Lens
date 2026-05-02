import { slugify } from "@/lib/utils";
import type { ProcessActor, ProcessStep, ProcessStepKind, StepInferenceMode } from "@/types";

interface ProcessStepDraft {
  title: string;
  description: string;
  actor: ProcessActor;
  kind: ProcessStepKind;
  isBlockingStep: boolean;
  isDelayStep: boolean;
  evidenceRequired?: string[];
  policyClause: string;
}

interface PolicySection {
  heading: string;
  body: string;
}

const kindBaseCosts: Record<
  ProcessStepKind,
  ProcessStep["baseCosts"]
> = {
  qualify: { clarityCost: 3, agencyCost: 2, timeCost: 2, knowledgeCost: 4, exclusionCost: 2 },
  evidence: { clarityCost: 3, agencyCost: 3, timeCost: 4, knowledgeCost: 4, exclusionCost: 5 },
  handoff: { clarityCost: 4, agencyCost: 4, timeCost: 3, knowledgeCost: 4, exclusionCost: 3 },
  submit: { clarityCost: 3, agencyCost: 3, timeCost: 3, knowledgeCost: 3, exclusionCost: 3 },
  meeting: { clarityCost: 3, agencyCost: 3, timeCost: 4, knowledgeCost: 3, exclusionCost: 3 },
  review: { clarityCost: 2, agencyCost: 4, timeCost: 4, knowledgeCost: 2, exclusionCost: 3 },
  outcome: { clarityCost: 2, agencyCost: 3, timeCost: 3, knowledgeCost: 2, exclusionCost: 2 },
  appeal: { clarityCost: 4, agencyCost: 4, timeCost: 3, knowledgeCost: 5, exclusionCost: 4 },
  support: { clarityCost: 3, agencyCost: 2, timeCost: 2, knowledgeCost: 3, exclusionCost: 2 },
  followup: { clarityCost: 2, agencyCost: 3, timeCost: 3, knowledgeCost: 2, exclusionCost: 3 },
  other: { clarityCost: 3, agencyCost: 3, timeCost: 3, knowledgeCost: 3, exclusionCost: 3 },
};

function clampCost(value: number) {
  return Math.max(0, Math.min(5, value));
}

function countMatches(text: string, patterns: RegExp[]) {
  return patterns.reduce((count, pattern) => count + (text.match(pattern)?.length ?? 0), 0);
}

function isPlainHeading(line: string) {
  return (
    /^[A-Z][A-Za-z0-9/&()' ,:-]{2,60}$/.test(line) &&
    line.split(/\s+/).length <= 8 &&
    !/[.?!]$/.test(line)
  );
}

function splitPolicySections(rawText: string): PolicySection[] {
  const lines = rawText.split("\n");
  const sections: PolicySection[] = [];
  let currentHeading = "";
  let currentBody: string[] = [];
  let hasSeenHeading = false;

  for (const [index, line] of lines.entries()) {
    const trimmed = line.trim();

    if (!trimmed) {
      if (currentBody.length > 0) {
        currentBody.push("");
      }
      continue;
    }

    if (index === 0) {
      continue;
    }

    const numberedHeading = trimmed.match(/^\d+[.)]?\s+(.+)$/)?.[1]?.trim();
    const nextHeading = numberedHeading || (isPlainHeading(trimmed) ? trimmed : null);

    if (nextHeading) {
      hasSeenHeading = true;
      if (currentHeading || currentBody.length > 0) {
        sections.push({
          heading: currentHeading || `Section ${sections.length + 1}`,
          body: currentBody.join(" ").replace(/\s+/g, " ").trim(),
        });
      }

      currentHeading = nextHeading;
      currentBody = [];
      continue;
    }

    if (!hasSeenHeading) {
      continue;
    }

    currentBody.push(trimmed);
  }

  if (currentHeading || currentBody.length > 0) {
    sections.push({
      heading: currentHeading || `Section ${sections.length + 1}`,
      body: currentBody.join(" ").replace(/\s+/g, " ").trim(),
    });
  }

  const normalizedSections = sections.filter((section) => section.body.length > 0);

  if (normalizedSections.length > 0) {
    return normalizedSections;
  }

  const paragraphs = rawText
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .slice(1, 7);

  return paragraphs.map((paragraph, index) => ({
    heading: `Process segment ${index + 1}`,
    body: paragraph,
  }));
}

function inferKind(heading: string, body: string): ProcessStepKind {
  const headingText = heading.toLowerCase();
  const text = `${heading} ${body}`.toLowerCase();

  if (/(emergency|urgent route|urgent line|short-message route)/.test(headingText)) return "other";
  if (/(eligib|qualif|scope|criteria|grounds)/.test(headingText)) return "qualify";
  if (/(timing|deadline|late request|late[- ]route)/.test(headingText)) return "submit";
  if (/(submission|application|apply|request route)/.test(headingText)) {
    return /(contact|tutor|advisor|adviser|manager|gatekeeper)/.test(text) ? "handoff" : "submit";
  }
  if (/(evidence|documentation|proof)/.test(headingText)) return "evidence";
  if (/(review process|decision process|decision|triage)/.test(headingText)) return "review";
  if (/(outcome|outcomes|award|service delivery)/.test(headingText)) return "outcome";
  if (/(appeal|review of refusals|review and appeal|rejection)/.test(headingText)) return "appeal";
  if (/(accessib|adjustment|support)/.test(headingText)) return "support";
  if (/(communication|responsibility|follow[- ]?up)/.test(headingText)) return "followup";
  if (/(eligib|qualif|scope|criteria|grounds)/.test(text)) return "qualify";
  if (/(appeal|rejection|complaint|grievance|review again|challenge)/.test(text)) return "appeal";
  if (/(accessib|adjustment|accommodation|support plan|reasonable adjustment|communication barrier)/.test(text)) return "support";
  if (/(communication|follow-up|follow up|respond|checking email|clarification|renewal|compliance|responsible for)/.test(text)) return "followup";
  if (/(route|contact|refer|tutor|advisor|adviser|manager|gatekeeper|speak with|tell your)/.test(text)) return "handoff";
  if (/(submit|application|apply|request form|complete the form|register|lodg)/.test(text)) return "submit";
  if (/(evidence|document|proof|attachment|note|letter|invoice|statement|receipt|screenshot)/.test(text)) return "evidence";
  if (/(interview|inspection|meeting|hearing|appointment|assessment visit)/.test(text)) return "meeting";
  if (/(decision|review process|assessment|processing|timeline|triage)/.test(text)) return "review";
  if (/(payment|disbursement|outcome|service delivery|decision issued|award)/.test(text)) return "outcome";

  return "other";
}

function inferActor(kind: ProcessStepKind, heading: string, body: string): ProcessActor {
  const text = `${heading} ${body}`.toLowerCase();

  if (kind === "review" || kind === "outcome") {
    return "office";
  }

  if (kind === "appeal" && /(reviewed by|handled by|panel|staff member)/.test(text)) {
    return "staff";
  }

  if (kind === "followup" && /(system|portal|automatic|automated)/.test(text)) {
    return "system";
  }

  return "student";
}

function toSentenceCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function extractFirstSentence(text: string) {
  const match = text.match(/[^.?!]+[.?!]?/);
  return match?.[0]?.trim() ?? text.trim();
}

function inferTitle(kind: ProcessStepKind, heading: string, body: string) {
  const normalizedHeading = heading.toLowerCase();
  const headingAndBody = `${heading} ${body}`.toLowerCase();

  switch (kind) {
    case "qualify":
      return "Understand eligibility";
    case "evidence":
      if (/(delayed|not immediately available|later|missing)/.test(headingAndBody)) {
        return "Upload delayed evidence";
      }
      return "Gather evidence";
    case "handoff":
      if (/(follow[- ]?up|clarification|respond)/.test(headingAndBody)) {
        return "Respond to follow-up";
      }
      return "Submit request";
    case "submit":
      if (/(deadline|timing|late)/.test(headingAndBody)) {
        return "Check deadline or late-request route";
      }
      return "Submit request";
    case "meeting":
      return normalizedHeading.includes("inspection")
        ? "Complete the required inspection"
        : "Complete the required meeting or assessment";
    case "review":
      return "Wait for review";
    case "outcome":
      return "Receive decision";
    case "appeal":
      return "Appeal refusal";
    case "support":
      return "Request support or accessibility adjustment";
    case "followup":
      return "Respond to follow-up";
    case "other":
      if (/(emergency|urgent route|urgent line|same-day|short-message route)/.test(headingAndBody)) {
        return "Use emergency route";
      }
    default:
      return toSentenceCase(heading);
  }
}

function inferDescription(kind: ProcessStepKind, body: string) {
  const firstSentence = extractFirstSentence(body);

  switch (kind) {
    case "qualify":
      return "Work out whether the policy actually covers the situation and what exceptions matter before taking the next step.";
    case "evidence":
      return "Translate a real-world problem into the documents or proof the institution says it can recognize.";
    case "handoff":
      return "Follow the route the policy names, even if it introduces another person or gatekeeper before the real decision-maker.";
    case "submit":
      return "Use the correct form or request path so the case enters the formal process without being reset.";
    case "meeting":
      return "Complete any required appointment, interview, inspection, or assessment that the policy treats as part of the decision.";
    case "review":
      return "Absorb the delay and uncertainty while the organization reviews the case and asks for more context if needed.";
    case "outcome":
      return "Wait for the final outcome and any promised payment, service, or approval to actually arrive.";
    case "appeal":
      return "Respond to a rejection or adverse outcome without losing time, momentum, or confidence.";
    case "support":
      return "Ask for an adjusted route, communication format, or accommodation if the default path creates extra burden.";
    case "followup":
      return "Stay responsive to updates, reminders, and clarification requests so the process does not stall.";
    case "other":
    default:
      return firstSentence;
  }
}

function extractEvidenceRequired(text: string) {
  const includeMatch = text.match(/(?:may|can|should)?\s*include(?:s)?\s+([^.;]+)/i);
  const evidenceChunk = includeMatch?.[1] ?? "";

  if (evidenceChunk) {
    return evidenceChunk
      .split(/,| or /i)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 5)
      .map((item) => toSentenceCase(item));
  }

  const fallbacks = text.match(
    /\b(note|letter|statement|invoice|receipt|screenshot|record|report|certificate|notice)\b/gi,
  );

  return [...new Set(fallbacks ?? [])].map((item) => toSentenceCase(item)).slice(0, 5);
}

function adjustBaseCosts(kind: ProcessStepKind, clause: string, rawText: string) {
  const text = clause.toLowerCase();
  const fullText = rawText.toLowerCase();
  const hasStrongClarityScaffold =
    /(eligible circumstances|late requests may still be considered|if the portal is unavailable|accepted evidence examples|delayed evidence does not block|within two working days|one clear follow-up question|accessibility support is part of the same request route|appeal within|emergency route)/.test(
      fullText,
    );
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const supportSignals = countMatches(text, [
    /reasonable adjustments?/g,
    /not required/g,
    /different staff member/g,
    /same-day/g,
    /where possible/g,
    /when it can be provided/g,
    /not immediately available/g,
    /for example/g,
    /may include/g,
    /as soon as possible/g,
    /optional/g,
    /plain language/g,
    /does not block/g,
    /late requests may still be considered/g,
    /exactly what is missing/g,
    /clear follow-up/g,
    /directly through/g,
  ]);
  const rigidSignals = countMatches(text, [
    /\bmust\b/g,
    /\brequired\b/g,
    /failure to/g,
    /\bcannot\b/g,
    /no later than/g,
    /\bonly\b/g,
    /\brejected?\b/g,
    /\bdelay\b/g,
    /\bresponsible\b/g,
    /not acceptable grounds/g,
    /will not normally be reviewed/g,
    /cannot proceed/g,
    /without full evidence/g,
    /does not affect .*requirements/g,
  ]);
  const ambiguitySignals = countMatches(text, [
    /appropriate evidence/g,
    /other serious/g,
    /normally\b/g,
    /where available/g,
    /missing or misunderstood/g,
    /may consult/g,
    /if relevant/g,
  ]);
  const exampleSignals = countMatches(text, [
    /illness/g,
    /bereavement/g,
    /caring/g,
    /technical/g,
    /support plan/g,
    /travel/g,
    /invoice/g,
    /screenshot/g,
    /bank/g,
    /tenancy/g,
    /statement/g,
    /meeting/g,
    /inspection/g,
  ]);

  const costs = { ...kindBaseCosts[kind] };

  if (wordCount > 70) {
    costs.clarityCost += 1;
    costs.knowledgeCost += 1;
  }

  if (supportSignals >= rigidSignals + 2) {
    costs.agencyCost -= 1;
    costs.exclusionCost -= 1;
    costs.clarityCost -= 1;
  }

  if (rigidSignals >= supportSignals + 2) {
    costs.agencyCost += 1;
    costs.exclusionCost += 1;
  }

  if (ambiguitySignals >= 2) {
    costs.clarityCost += 1;
    costs.knowledgeCost += 1;
  }

  switch (kind) {
    case "qualify":
      if (/not normally|other serious|outside .*control|discretion/.test(text)) {
        costs.knowledgeCost += 1;
        costs.exclusionCost += 1;
      }
      if (exampleSignals >= 4) {
        costs.clarityCost -= 1;
        costs.knowledgeCost -= 1;
      }
      if (/do not need to prove|may still be considered|not acceptable grounds/.test(text)) {
        costs.exclusionCost += /not acceptable grounds/.test(text) ? 1 : -1;
      }
      break;
    case "evidence":
      if (exampleSignals >= 4) {
        costs.clarityCost -= 2;
        costs.knowledgeCost -= 2;
      }
      if (/not immediately available|when it can be provided|incomplete|delayed|does not block|upload delayed evidence later/.test(text)) {
        costs.agencyCost -= 1;
        costs.exclusionCost -= 2;
        costs.clarityCost -= 1;
      }
      if (/appropriate evidence|where available/.test(text)) {
        costs.clarityCost += 1;
        costs.knowledgeCost += 1;
      }
      if (/complete formal evidence|without full evidence|not sufficient/.test(text)) {
        costs.agencyCost += 1;
        costs.exclusionCost += 1;
      }
      break;
    case "handoff":
      if (/first contact|encouraged to speak|should contact|refer/.test(text)) {
        costs.timeCost += 1;
        costs.clarityCost += 1;
      }
      if (/cannot approve|cannot decide|advisory only/.test(text)) {
        costs.agencyCost += 1;
      }
      if (/optional|not required before submission|directly through/.test(text)) {
        costs.timeCost -= 1;
        costs.clarityCost -= 1;
        costs.agencyCost -= 1;
      }
      break;
    case "submit":
      if (/correct form|formal request|submitted through/.test(fullText)) {
        costs.knowledgeCost += 1;
      }
      if (/requests sent to the wrong team may be rejected|incorrect submissions/.test(text)) {
        costs.clarityCost += 1;
        costs.exclusionCost += 1;
      }
      break;
    case "meeting":
      if (/attend|interview|inspection|appointment/.test(text)) {
        costs.timeCost += 1;
        costs.exclusionCost += 1;
      }
      break;
    case "review":
    case "outcome":
      if (/within .*working days|same-day|urgent/.test(text)) {
        costs.timeCost -= 1;
        costs.clarityCost -= 1;
      }
      if (/normally|may consult/.test(text)) {
        costs.clarityCost += 1;
      }
      if (/clear follow-up|exactly what is missing|written confirmation/.test(text)) {
        costs.clarityCost -= 1;
        costs.agencyCost -= 1;
      }
      break;
    case "appeal":
      if (/different staff member|independent review/.test(text)) {
        costs.agencyCost -= 1;
        costs.exclusionCost -= 1;
      }
      if (/within .*working days/.test(text)) {
        costs.timeCost += 1;
      }
      if (/plain language|different staff member|reconsider/.test(text)) {
        costs.clarityCost -= 1;
        costs.agencyCost -= 1;
      }
      break;
    case "support":
      if (/not required to disclose|adjustments/.test(fullText)) {
        costs.exclusionCost -= 1;
      }
      if (/separately contact|does not affect .*requirements/.test(text)) {
        costs.clarityCost += 1;
        costs.exclusionCost += 1;
      }
      break;
    case "followup":
      if (/checking email|responding to clarification requests|remain responsible/.test(text)) {
        costs.timeCost += 1;
        costs.agencyCost += 1;
      }
      if (/respond immediately|invalidate the request/.test(text)) {
        costs.timeCost += 1;
        costs.exclusionCost += 1;
      }
      break;
    default:
      break;
  }

  if (/reasonable adjustments|not required to disclose/.test(fullText)) {
    if (kind === "evidence" || kind === "submit" || kind === "handoff") {
      costs.exclusionCost -= 1;
    }
  }

  if (hasStrongClarityScaffold) {
    if (kind === "qualify" || kind === "evidence" || kind === "submit") {
      costs.knowledgeCost -= 1;
      costs.clarityCost -= 1;
    }
    if (kind === "review" || kind === "followup") {
      costs.timeCost -= 1;
      costs.agencyCost -= 1;
    }
    if (kind === "support" || kind === "appeal" || kind === "other") {
      costs.exclusionCost -= 1;
      costs.agencyCost -= 1;
    }
  }

  // Reward concrete policy scaffolding across the whole policy.
  if (
    kind === "qualify" &&
    /(illness|bereavement|caring|technical failure|religious observance|eligible circumstances|disability-related disruption)/.test(
      fullText,
    )
  ) {
    costs.knowledgeCost -= 2;
    costs.clarityCost -= 1;
  }

  if (kind === "submit" && /(late requests may still be considered|late request route|late route)/.test(fullText)) {
    costs.timeCost -= 1;
    costs.agencyCost -= 1;
  }

  if (
    (kind === "submit" || kind === "handoff") &&
    /(email fallback|if the portal is unavailable|if portal unavailable|email route)/.test(fullText)
  ) {
    costs.exclusionCost -= 2;
    costs.timeCost -= 1;
  }

  if (kind === "evidence" && /(evidence may include|evidence examples|medical note|support-plan note|screenshot)/.test(fullText)) {
    costs.knowledgeCost -= 2;
    costs.clarityCost -= 1;
  }

  if (
    (kind === "evidence" || kind === "submit") &&
    /(delayed evidence option|upload delayed evidence|when it can be provided)/.test(fullText)
  ) {
    costs.exclusionCost -= 2;
    costs.timeCost -= 1;
  }

  if (kind === "review" && /(within two working days|2 working days|two-working-day)/.test(fullText)) {
    costs.timeCost -= 3;
    costs.clarityCost -= 1;
  }

  if (
    (kind === "review" || kind === "followup") &&
    /(one clear follow-up question|one clear follow up question|single follow-up question)/.test(fullText)
  ) {
    costs.clarityCost -= 1;
    costs.agencyCost -= 1;
  }

  if (
    (kind === "support" || kind === "submit" || kind === "evidence") &&
    /(accessibility support|reasonable adjustments|accessibility adjustment)/.test(fullText)
  ) {
    costs.exclusionCost -= 3;
    costs.agencyCost -= 1;
  }

  if (kind === "appeal" && /(appeal rights|different staff member|appeal within)/.test(fullText)) {
    costs.agencyCost -= 1;
    costs.exclusionCost -= 1;
  }

  if ((kind === "submit" || kind === "support" || kind === "other") && /(emergency route|urgent route|short-message route)/.test(fullText)) {
    costs.exclusionCost -= 2;
    costs.timeCost -= 1;
  }

  // Penalize opaque and brittle policy wording.
  if (kind === "evidence" && /appropriate evidence/.test(fullText)) {
    costs.knowledgeCost += 2;
    costs.clarityCost += 1;
  }
  if ((kind === "handoff" || kind === "submit") && /correct office/.test(fullText)) {
    costs.knowledgeCost += 2;
    costs.clarityCost += 1;
  }
  if (kind === "submit" && /late requests may be rejected without exceptions/.test(fullText)) {
    costs.timeCost += 2;
    costs.exclusionCost += 1;
  }
  if ((kind === "review" || kind === "outcome") && /case by case/.test(fullText) && !/working days/.test(fullText)) {
    costs.clarityCost += 2;
    costs.timeCost += 1;
  }
  if (kind === "followup" && /students are expected to manage time/.test(fullText)) {
    costs.agencyCost += 1;
    costs.timeCost += 1;
  }
  if (kind === "appeal" && /decision final/.test(fullText) && !/appeal/.test(text)) {
    costs.agencyCost += 2;
    costs.exclusionCost += 1;
  }
  if (
    (kind === "support" || kind === "submit") &&
    /no accessibility|no support route|no accessibility path|accessibility is outside/.test(fullText)
  ) {
    costs.exclusionCost += 2;
  }

  return {
    clarityCost: clampCost(costs.clarityCost),
    agencyCost: clampCost(costs.agencyCost),
    timeCost: clampCost(costs.timeCost),
    knowledgeCost: clampCost(costs.knowledgeCost),
    exclusionCost: clampCost(costs.exclusionCost),
  };
}

function buildStepDraftFromSection(section: PolicySection): ProcessStepDraft {
  const kind = inferKind(section.heading, section.body);
  return {
    title: inferTitle(kind, section.heading, section.body),
    description: inferDescription(kind, section.body),
    actor: inferActor(kind, section.heading, section.body),
    kind,
    isBlockingStep: kind === "evidence" || kind === "submit" || kind === "meeting",
    isDelayStep: kind === "review" || kind === "outcome" || kind === "followup" || kind === "appeal",
    evidenceRequired: kind === "evidence" ? extractEvidenceRequired(section.body) : undefined,
    policyClause: `${section.heading}\n${section.body}`.trim(),
  };
}

export function buildProcessStepFromDraft(
  draft: ProcessStepDraft,
  rawText: string,
  order: number,
  inferenceSource: StepInferenceMode,
): ProcessStep {
  const title = draft.title.trim() || `Step ${order}`;

  return {
    id: slugify(`${draft.kind}-${order}-${title}`),
    title,
    description: draft.description.trim(),
    actor: draft.actor,
    kind: draft.kind,
    order,
    baseCosts: adjustBaseCosts(draft.kind, draft.policyClause, rawText),
    isBlockingStep: draft.isBlockingStep,
    isDelayStep: draft.isDelayStep,
    evidenceRequired: draft.evidenceRequired?.filter(Boolean),
    policyClause: draft.policyClause,
    inferenceSource,
  };
}

export function buildProcessSteps(rawText: string): ProcessStep[] {
  const sections = splitPolicySections(rawText)
    .map((section) => buildStepDraftFromSection(section))
    .slice(0, 10);

  if (sections.length > 0) {
    const seenTitles = new Map<string, number>();
    const normalizedDrafts = sections.map((draft) => {
      const lowerTitle = draft.title.toLowerCase();
      const seenCount = seenTitles.get(lowerTitle) ?? 0;
      seenTitles.set(lowerTitle, seenCount + 1);

      if (seenCount === 0) {
        return draft;
      }

      const clause = draft.policyClause.toLowerCase();
      let fallbackTitle = draft.title;
      if (draft.kind === "evidence" && /(delayed|not immediately available|later|missing)/.test(clause)) {
        fallbackTitle = "Upload delayed evidence";
      } else if (draft.kind === "submit" && /(deadline|late)/.test(clause)) {
        fallbackTitle = "Check deadline or late-request route";
      } else if (draft.kind === "followup" || /(follow[- ]?up|clarification|respond)/.test(clause)) {
        fallbackTitle = "Respond to follow-up";
      } else if (draft.kind === "support") {
        fallbackTitle = "Request support or accessibility adjustment";
      } else if (draft.kind === "appeal") {
        fallbackTitle = "Appeal refusal";
      } else if (/(emergency|urgent)/.test(clause)) {
        fallbackTitle = "Use emergency route";
      } else {
        fallbackTitle = `${draft.title} (${seenCount + 1})`;
      }

      return {
        ...draft,
        title: fallbackTitle,
      };
    });

    return normalizedDrafts.map((draft, index) =>
      buildProcessStepFromDraft(draft, rawText, index + 1, "heuristic"),
    );
  }

  return [
    buildProcessStepFromDraft(
      {
        title: "Understand the process",
        description: "Figure out what the policy asks for before taking action.",
        actor: "student",
        kind: "qualify",
        isBlockingStep: false,
        isDelayStep: false,
        policyClause: rawText,
      },
      rawText,
      1,
      "heuristic",
    ),
  ];
}
