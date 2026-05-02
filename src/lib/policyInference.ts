import { buildProcessStepFromDraft, buildProcessSteps } from "@/data/processSteps";
import { callProviderJson, getConfiguredProvider } from "@/lib/aiProvider";
import { derivePolicyTitle, sanitizePolicyText } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import type {
  PolicyInput,
  ProcessActor,
  ProcessStep,
  ProcessStepKind,
  SystemType,
} from "@/types";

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

interface InferredStepResponse {
  steps: ProcessStepDraft[];
}

function inferOrganization(rawText: string) {
  const firstLine = sanitizePolicyText(rawText).split("\n")[0]?.trim() ?? "";

  if (!firstLine) {
    return "Custom policy";
  }

  if (firstLine.includes(" - ")) {
    return firstLine.split(" - ")[0].trim();
  }

  if (firstLine.includes(":")) {
    return firstLine.split(":")[0].trim();
  }

  return firstLine.length <= 60 ? firstLine : "Custom policy";
}

function inferSystemType(rawText: string): SystemType {
  const text = rawText.toLowerCase();

  if (/(student|course|university|module|academic|tuition|exam)/.test(text)) {
    return "education";
  }

  if (/(rent|tenancy|housing|landlord|shelter|property)/.test(text)) {
    return "housing";
  }

  if (/(employee|workplace|manager|hr|leave|payroll)/.test(text)) {
    return "workplace";
  }

  if (/(application|permit|benefit|council|government|appeal tribunal)/.test(text)) {
    return "government";
  }

  return "other";
}

function buildBasePolicy(rawText: string, seedId?: string, processSteps?: ProcessStep[]): PolicyInput {
  const sanitized = sanitizePolicyText(rawText);
  const title = derivePolicyTitle(sanitized);
  return {
    id: slugify(seedId || title || "custom-policy"),
    title,
    organization: inferOrganization(sanitized),
    systemType: inferSystemType(sanitized),
    rawText: sanitized,
    processSteps: processSteps ?? buildProcessSteps(sanitized),
    stepInferenceMode: processSteps ? "ai" : "heuristic",
  };
}

function buildStepSchema() {
  return {
    type: "object",
    propertyOrdering: ["steps"],
    properties: {
      steps: {
        type: "array",
        minItems: 4,
        maxItems: 10,
        items: {
          type: "object",
          propertyOrdering: [
            "title",
            "description",
            "actor",
            "kind",
            "isBlockingStep",
            "isDelayStep",
            "policyClause",
            "evidenceRequired",
          ],
          properties: {
            title: { type: "string" },
            description: { type: "string" },
            actor: {
              type: "string",
              enum: ["student", "staff", "office", "system"],
            },
            kind: {
              type: "string",
              enum: [
                "qualify",
                "evidence",
                "handoff",
                "submit",
                "meeting",
                "review",
                "outcome",
                "appeal",
                "support",
                "followup",
                "other",
              ],
            },
            isBlockingStep: { type: "boolean" },
            isDelayStep: { type: "boolean" },
            policyClause: { type: "string" },
            evidenceRequired: {
              type: "array",
              items: { type: "string" },
            },
          },
          required: [
            "title",
            "description",
            "actor",
            "kind",
            "isBlockingStep",
            "isDelayStep",
            "policyClause",
          ],
          additionalProperties: false,
        },
      },
    },
    required: ["steps"],
    additionalProperties: false,
  };
}

function isValidActor(value: unknown): value is ProcessActor {
  return value === "student" || value === "staff" || value === "office" || value === "system";
}

function isValidKind(value: unknown): value is ProcessStepKind {
  return (
    value === "qualify" ||
    value === "evidence" ||
    value === "handoff" ||
    value === "submit" ||
    value === "meeting" ||
    value === "review" ||
    value === "outcome" ||
    value === "appeal" ||
    value === "support" ||
    value === "followup" ||
    value === "other"
  );
}

function validateStepDrafts(payload: unknown): payload is InferredStepResponse {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const candidate = payload as Partial<InferredStepResponse>;

  return (
    Array.isArray(candidate.steps) &&
    candidate.steps.length >= 4 &&
    candidate.steps.length <= 10 &&
    candidate.steps.every((step) => {
      const entry = step as Partial<ProcessStepDraft>;
      return (
        typeof entry.title === "string" &&
        typeof entry.description === "string" &&
        typeof entry.policyClause === "string" &&
        typeof entry.isBlockingStep === "boolean" &&
        typeof entry.isDelayStep === "boolean" &&
        isValidActor(entry.actor) &&
        isValidKind(entry.kind) &&
        (entry.evidenceRequired === undefined ||
          (Array.isArray(entry.evidenceRequired) &&
            entry.evidenceRequired.every((item) => typeof item === "string")))
      );
    })
  );
}

async function inferProcessStepsWithAi(rawText: string) {
  const provider = getConfiguredProvider();

  if (!provider) {
    return null;
  }

  const prompt = JSON.stringify(
    {
      task: "Infer the real human process steps described by this policy for a deterministic friction simulator.",
      rules: [
        "Return 4 to 8 ordered steps.",
        "Use the actual policy structure, not a canned extension-policy template.",
        "Every step must be anchored in the provided policy text.",
        "Titles must be concise and action-oriented.",
        "Descriptions must explain what the human has to do or endure at that step.",
        "Classify each step with one kind from the allowed enum.",
        "Use student for applicant-facing actions, office or staff for institution-owned review stages, and system only for automated gatekeeping.",
        "Keep policyClause as the most relevant excerpt or short paraphrase of the exact clause behind the step.",
        "Return JSON only.",
      ],
      allowedKinds: [
        "qualify",
        "evidence",
        "handoff",
        "submit",
        "meeting",
        "review",
        "outcome",
        "appeal",
        "support",
        "followup",
        "other",
      ],
      policyText: rawText,
    },
    null,
    2,
  );

  try {
    const payload = await callProviderJson<InferredStepResponse>({
      provider,
      prompt,
      instructions:
        "You infer human-system process steps from policy text. Return valid JSON only.",
      responseSchema: buildStepSchema(),
    });

    if (!validateStepDrafts(payload)) {
      return null;
    }

    const steps = payload.steps.map((draft, index) =>
      buildProcessStepFromDraft(draft, rawText, index + 1, "ai"),
    );

    return {
      steps,
      provider: provider.provider,
      model: provider.model,
    };
  } catch {
    return null;
  }
}

export function createPolicyFromText(rawText: string, seedId?: string): PolicyInput {
  return buildBasePolicy(rawText, seedId);
}

export async function createPolicyFromTextWithAi(rawText: string, seedId?: string) {
  const sanitized = sanitizePolicyText(rawText);
  const aiSteps = await inferProcessStepsWithAi(sanitized);

  if (!aiSteps) {
    return createPolicyFromText(sanitized, seedId);
  }

  return {
    ...buildBasePolicy(sanitized, seedId, aiSteps.steps),
    stepInferenceMode: "ai" as const,
    aiProvider: aiSteps.provider,
    aiModel: aiSteps.model,
  };
}
