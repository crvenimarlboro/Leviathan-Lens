export type BurdenCategory =
  | "clarity"
  | "agency"
  | "time"
  | "knowledge"
  | "exclusion";

export type SystemType =
  | "education"
  | "housing"
  | "government"
  | "workplace"
  | "other";

export type ProcessActor = "student" | "staff" | "office" | "system";
export type ProcessStepKind =
  | "qualify"
  | "evidence"
  | "handoff"
  | "submit"
  | "meeting"
  | "review"
  | "outcome"
  | "appeal"
  | "support"
  | "followup"
  | "other";

export type StepInferenceMode = "heuristic" | "ai";

export interface PolicyInput {
  id: string;
  title: string;
  organization: string;
  systemType: SystemType;
  rawText: string;
  processSteps: ProcessStep[];
  stepInferenceMode: StepInferenceMode;
  aiProvider?: string;
  aiModel?: string;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  actor: ProcessActor;
  kind: ProcessStepKind;
  order: number;
  baseCosts: {
    clarityCost: number;
    agencyCost: number;
    timeCost: number;
    knowledgeCost: number;
    exclusionCost: number;
  };
  isBlockingStep: boolean;
  isDelayStep: boolean;
  evidenceRequired?: string[];
  policyClause?: string;
  inferenceSource?: StepInferenceMode;
}

export interface Persona {
  id: string;
  name: string;
  description: string;
  constraints: string[];
  riskFactors: string[];
  needs: string[];
  likelyFrictionPoints: string[];
  sensitivities: {
    claritySensitivity: number;
    agencySensitivity: number;
    timeSensitivity: number;
    knowledgeSensitivity: number;
    exclusionSensitivity: number;
  };
}

export interface FrictionPoint {
  id: string;
  personaId: string;
  stepId: string;
  category: BurdenCategory;
  severity: "low" | "medium" | "high" | "critical";
  score: number;
  title: string;
  explanation: string;
  evidenceFromPolicy: string;
}

export interface SimulationResult {
  id: string;
  policyId: string;
  personaId: string;
  scores: {
    clarity: number;
    agency: number;
    timeBurden: number;
    hiddenKnowledgeBurden: number;
    exclusionRisk: number;
    overallFriction: number;
  };
  frictionPoints: FrictionPoint[];
  summary: string;
  highestRiskStepId: string;
}

export interface RedesignSuggestion {
  id: string;
  title: string;
  targetStepIds: string[];
  affectedPersonaIds: string[];
  priorityScore: number;
  effort: "low" | "medium" | "high";
  impact: "low" | "medium" | "high";
  before: string;
  after: string;
  rationale: string;
}

export interface RiskPersonaSummary {
  personaId: string;
  name: string;
  overallFriction: number;
}

export interface RiskStepSummary {
  stepId: string;
  title: string;
  averageFriction: number;
  affectedPersonaIds: string[];
  narrative?: string;
}

export interface SystemReport {
  id: string;
  generatedAt: string;
  policy: PolicyInput;
  personas: Persona[];
  results: SimulationResult[];
  frictionPoints: FrictionPoint[];
  redesignSuggestions: RedesignSuggestion[];
  aggregateScores: {
    clarity: number;
    agency: number;
    timeBurden: number;
    hiddenKnowledgeBurden: number;
    exclusionRisk: number;
    overallFriction: number;
  };
  highRiskPersonas: RiskPersonaSummary[];
  topRiskSteps: RiskStepSummary[];
  executiveSummary: string;
  studentChecklist: string[];
  staffChecklist: string[];
  limitations: string[];
  demoMode: boolean;
  aiProvider?: string;
  aiModel?: string;
  aiNarrativeComplete?: boolean;
  aiNarrativeSections?: string[];
}

export interface WorkflowStage {
  id: string;
  label: string;
  title: string;
  role: string;
  summary: string;
  inputs: string[];
  outputs: string[];
  caveats: string[];
}

export interface AiAnalysisPayload {
  demoMode: boolean;
  executiveSummary: string;
  studentChecklist: string[];
  staffChecklist: string[];
  personaNarratives: Record<string, string>;
  frictionPointNarratives: Record<
    string,
    {
      title: string;
      explanation: string;
    }
  >;
  stepNarratives: Record<string, string>;
  redesignNarratives: Record<string, string>;
  aiProvider?: string;
  aiModel?: string;
  aiNarrativeComplete?: boolean;
  aiNarrativeSections?: string[];
}
