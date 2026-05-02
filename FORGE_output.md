# FORGE Final Build Spec — LEVIATHAN

The official challenge asks for AI to **rebuild, optimize, or represent a human system**, defines a human system as “any structure where people are the moving parts,” and requires a public GitHub repo, written AI workflow method, and 3-minute demo. It also says the AI workflow method is “half the submission.” ([LEVIATHAN Hackathon [AXI0M x Lovable]][1])
The uploaded ORION analysis correctly frames the winning pattern as a small human system, deterministic logic, visible before/after, and an auditable AI workflow.  EVIDENCE recommends building the Appeal Architect / RedTape Router direction, but reframed as a **system mirror + repair packet**, not an appeal-letter wrapper.  ATLAS also identifies Appeal Architect / RedTape Router as the best Codex build because it is emotionally strong, buildable, and demo-friendly. 

---

# 1. Final project decision

## Final name

**Leviathan Lens**

## Subtitle

**A friction simulator for human systems**

## One-sentence pitch

**Leviathan Lens stress-tests a policy or process through different human personas, exposes hidden friction, and generates a practical redesign report.**

## Final build choice

Build **Leviathan Lens**, but demo it on one narrow system:

> **Student extension and appeal requests.**

This combines the best parts of:

| Idea                              | Keep                                                     | Kill                                             |
| --------------------------------- | -------------------------------------------------------- | ------------------------------------------------ |
| RedTape Router / Appeal Architect | Student pain, evidence checklist, routing, packet export | Do not make it only “AI writes appeals”          |
| Bureaucracy Mirror                | Persona-based system simulation                          | Do not make live multi-agent simulation the core |
| Rule Ripple                       | Stress-testing a rule before it harms people             | Do not rely on prompt-generated complaints only  |
| DominoDeadline                    | Visual system path and downstream consequences           | Do not attempt hard graph extraction live        |

## Why this idea beats alternatives

It wins because it has the right hackathon triangle:

1. **Human-system clarity:** student extension policies are rules, people, deadlines, evidence, staff discretion, anxiety, and unequal access.
2. **Visible demo:** a confusing policy becomes a dashboard with friction scores, persona impacts, missing evidence, and redesign suggestions.
3. **Buildability:** deterministic scoring + seeded demo data + optional AI reasoning works in 24 hours.

## Why it fits the official challenge

The challenge rewards projects that optimize or represent human systems, not generic automation. Leviathan Lens directly represents a system by showing how different humans experience the same policy, then optimizes it by recommending practical redesigns. ([LEVIATHAN Hackathon [AXI0M x Lovable]][1])

## Why judges will understand it quickly

The demo story is simple:

> “This student extension policy looks fair on paper. Leviathan Lens shows that it is not experienced equally. A working parent, international student, neurodivergent student, and first-generation student face different hidden burdens. The app turns that invisible friction into a map and redesign plan.”

## What could make it lose and how to prevent that

| Risk                              | Prevention                                                                                           |
| --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Looks like a chatbot              | No chat UI. Use structured dashboard, scoring engine, system map, export report.                     |
| Looks like fake AI theater        | Show deterministic formulas and tests in repo.                                                       |
| Too broad                         | Demo only one policy: student extension requests.                                                    |
| Too text-heavy                    | Use cards, meters, map, before/after comparison.                                                     |
| Live AI fails                     | App works fully in fallback demo mode.                                                               |
| Judges ask “where is the AI?”     | AI workflow doc explains ORION → ATLAS → EVIDENCE → FORGE → CODEX → VERDICT and optional runtime AI. |
| Judges ask “where is the system?” | Show actors: student, tutor, office, evidence, deadline, escalation, decision.                       |

---

# 2. Product thesis

A policy can look neutral while quietly punishing people with less time, less institutional knowledge, less documentation, or less confidence. Leviathan Lens makes that invisible burden measurable. It does not replace human decision-makers; it gives them a mirror before the system harms people. The core product is not “ask AI about policy.” The core product is a deterministic policy stress test with AI-assisted reasoning and a redesign report.

---

# 3. Exact MVP scope

## Must-have features

1. Landing page explaining the human system.
2. Sample policy selector.
3. Policy input text area.
4. Persona cards for 8 student profiles.
5. Deterministic friction scoring engine.
6. Simulation dashboard.
7. Friction map by process step.
8. Persona result cards.
9. Redesign suggestions.
10. Exportable report as HTML/Markdown copy.
11. AI workflow page or section.
12. Demo mode that works with zero API keys.
13. Unit tests for scoring logic.

## Nice-to-have features

1. Optional live AI analysis via `/api/analyze`.
2. PDF export.
3. Before/after policy rewrite comparison.
4. Animated process path.
5. “Judge demo” one-click preload button.
6. Dark polished visual style.

## Forbidden features

Do **not** build:

1. Authentication.
2. Real university scraping.
3. Real legal/medical advice.
4. Live PDF parsing.
5. Multi-agent live simulation as required path.
6. Chatbot-first UI.
7. Claims like “this guarantees your appeal is approved.”
8. Any sensitive-data storage.
9. Real staff/person identification.
10. Complex database.

---

# 4. User flow

1. User lands on homepage.
2. User clicks **Run demo**.
3. App loads sample policy: “Student Extension Request Policy.”
4. App shows policy text and process steps.
5. User clicks **Stress-test this system**.
6. App runs deterministic simulation across 8 personas.
7. Dashboard appears:

   * Overall friction score
   * Highest-risk personas
   * Most harmful policy steps
   * Hidden knowledge burden
   * Time burden
   * Exclusion risk
8. User opens persona cards to see:

   * What blocks this person
   * What evidence they lack
   * Which step causes friction
   * Recommended redesign
9. User opens **Friction Map**:

   * Step 1: identify policy
   * Step 2: gather evidence
   * Step 3: contact tutor
   * Step 4: submit form
   * Step 5: wait for decision
   * Step 6: appeal if rejected
10. User opens **Redesign Report**.
11. App generates:

* Top redesign priorities
* Policy rewrite suggestions
* Staff-side checklist
* Student-facing checklist

12. User clicks **Copy report** or **Download Markdown**.
13. User opens **AI Workflow** section showing ORION → ATLAS → EVIDENCE → FORGE → CODEX → VERDICT.

---

# 5. Demo scenario

## Demo human system

**University student extension and appeal request process.**

## Sample policy/process text to include in the app

Use this as seeded text in `src/data/samplePolicies.ts`.

```text
Northbridge University — Coursework Extension and Appeal Policy

Students may request an extension for assessed coursework when unexpected circumstances prevent timely submission.

1. Eligibility
Extensions may be considered for illness, bereavement, caring responsibilities, technical failure outside the student’s control, disability-related disruption, religious observance, or other serious unexpected events. Normal workload, poor time management, routine employment, or predictable travel are not normally grounds for an extension.

2. Deadline
Students should submit an extension request no later than 48 hours before the coursework deadline. Requests submitted after the deadline may be considered only where the student can explain why earlier submission was not possible.

3. Evidence
Students should provide appropriate evidence where available. Evidence may include a medical note, death notice, employer letter, carer statement, official travel disruption record, disability support plan, or a dated screenshot showing a technical outage. Where evidence is not immediately available, the student must explain when it can be provided.

4. Submission route
Students should first contact their module tutor. The tutor may advise the student but cannot approve an extension. Formal requests must be submitted through the Academic Support Office online form.

5. Decision process
The Academic Support Office reviews the request and may consult the module tutor. Decisions are normally issued within three working days. Approved extensions are normally limited to seven calendar days unless exceptional circumstances apply.

6. Rejection and appeal
If a request is rejected, the student may appeal within five working days by explaining what relevant information was missing or misunderstood. Appeals are reviewed by a different staff member.

7. Accessibility
Students with disability support plans may request reasonable adjustments through Student Support. Students are not required to disclose full medical details to their module tutor.

8. Communication
Students remain responsible for checking email and submitting all required information. Failure to use the correct form may delay the request.
```

## Demo narrative

The policy looks reasonable. Leviathan Lens shows that it creates hidden friction:

* The tutor cannot approve, but students are told to contact the tutor first.
* Evidence requirements assume students know what counts.
* Late requests are allowed, but only with an explanation many students will not know how to write.
* Disability-related requests have a separate route.
* Appeals require understanding what was “missing or misunderstood.”

---

# 6. Persona model

Create these in `src/data/personas.ts`.

## 1. Maya Chen

**Description:** International student in her first semester.
**Constraints:** Time zone calls with family, unfamiliar with UK-style university bureaucracy, nervous about formal English.
**Risk factors:** Hidden knowledge burden, fear of saying the wrong thing, unclear office names.
**Needs:** Plain-language route, examples of acceptable evidence, reassurance about appeal rights.
**Likely friction points:** Submission route, evidence, appeal language.

## 2. Samir Patel

**Description:** Commuter student working 25 hours per week.
**Constraints:** Limited office-hour availability, shift schedule, long commute.
**Risk factors:** Time burden, deadline pressure, employment not normally accepted as grounds.
**Needs:** Early warning, exact deadline, evidence checklist, realistic next step.
**Likely friction points:** 48-hour rule, evidence gathering, waiting time.

## 3. Elena Morris

**Description:** Student with a disability support plan.
**Constraints:** Fatigue, medical appointments, privacy concerns.
**Risk factors:** Disclosure burden, wrong route, repeated explanation.
**Needs:** Separate accessibility pathway, minimal disclosure, support office routing.
**Likely friction points:** Tutor contact, evidence, accessibility clause.

## 4. Jordan Williams

**Description:** First-generation student.
**Constraints:** Does not know institutional language, assumes rejection is final.
**Risk factors:** Agency loss, appeal underuse, hidden process knowledge.
**Needs:** Clear rights, what to say, what happens next.
**Likely friction points:** Appeal process, formal request form, decision timeline.

## 5. Aisha Robinson

**Description:** Student with caring responsibilities for a younger sibling.
**Constraints:** Unpredictable home responsibilities, limited quiet time, cannot easily get official documents.
**Risk factors:** Evidence gap, late request, emotional burden.
**Needs:** Evidence alternatives, late-request explanation, compassionate routing.
**Likely friction points:** Evidence, deadline, eligibility.

## 6. Leo Stein

**Description:** Neurodivergent student who struggles with executive function.
**Constraints:** Hard to parse long policy text, misses multi-step processes.
**Risk factors:** Cognitive load, wrong order of steps, email checking burden.
**Needs:** Step-by-step checklist, reminders, simplified language.
**Likely friction points:** Process sequence, evidence, communication.

## 7. Priya Nair

**Description:** High-performing student facing sudden bereavement.
**Constraints:** Emotional shock, travel, limited ability to write formal explanation.
**Risk factors:** Late request, distress, documentation delay.
**Needs:** Compassionate template, delayed evidence option, appeal safety.
**Likely friction points:** Deadline, evidence, wording.

## 8. Tom Hughes

**Description:** Student with laptop failure before deadline.
**Constraints:** Technical evidence may be hard to prove, panic, unclear if reason qualifies.
**Risk factors:** Rejection due to “technical failure” ambiguity.
**Needs:** Screenshot/log checklist, route clarity, fallback action.
**Likely friction points:** Eligibility, evidence, decision delay.

---

# 7. Simulation model

## Deterministic scoring logic

The deterministic engine must:

1. Parse the policy into known process steps from seeded schema.
2. Evaluate each persona against each step.
3. Score burden categories:

   * clarity
   * agency
   * time burden
   * hidden knowledge burden
   * exclusion risk
4. Generate friction points using rule-based triggers.
5. Rank redesign suggestions by severity and number of affected personas.

No AI is required for demo mode.

## AI-generated reasoning

Live AI is optional. When enabled, it only adds:

1. Plain-language explanation.
2. Policy rewrite suggestions.
3. Staff-facing summary.
4. Persona-specific narrative.

The AI does **not** decide scores. The deterministic engine decides scores.

## Fallback demo data

If no API key exists:

1. Use seeded policy.
2. Use seeded personas.
3. Use deterministic scoring.
4. Use prewritten explanation fragments from `src/data/fallbackAnalysis.ts`.
5. Display a badge: **Demo mode: deterministic fallback active**.

---

# 8. Scoring formulas

Use scores from `0` to `100`.

Higher friction = worse.

## Category inputs

Each process step has base properties:

```ts
{
  clarityCost: 0-5,
  agencyCost: 0-5,
  timeCost: 0-5,
  knowledgeCost: 0-5,
  exclusionCost: 0-5
}
```

Each persona has vulnerability weights:

```ts
{
  claritySensitivity: 0-2,
  agencySensitivity: 0-2,
  timeSensitivity: 0-2,
  knowledgeSensitivity: 0-2,
  exclusionSensitivity: 0-2
}
```

## Formula

```ts
categoryScore = clamp(
  (stepBaseCost * (1 + personaSensitivity)) * 10,
  0,
  100
)
```

## Clarity score

```ts
clarity = average(step.clarityCost * (1 + persona.claritySensitivity) * 10)
```

High clarity friction means the user does not understand the rule, route, wording, or order.

## Agency score

```ts
agency = average(step.agencyCost * (1 + persona.agencySensitivity) * 10)
```

High agency friction means the person has few choices, unclear appeal rights, or no meaningful control.

## Time burden

```ts
timeBurden = average(step.timeCost * (1 + persona.timeSensitivity) * 10)
```

High time burden means the process demands fast action, repeated checking, or daytime availability.

## Hidden knowledge burden

```ts
hiddenKnowledgeBurden = average(step.knowledgeCost * (1 + persona.knowledgeSensitivity) * 10)
```

High hidden knowledge burden means success depends on knowing institutional language, office names, evidence norms, or unwritten expectations.

## Exclusion risk

```ts
exclusionRisk = average(step.exclusionCost * (1 + persona.exclusionSensitivity) * 10)
```

High exclusion risk means the process is more likely to fail for a persona because of disability, language, work, caregiving, documentation gaps, or fear of disclosure.

## Overall friction

```ts
overallFriction = Math.round(
  clarity * 0.20 +
  agency * 0.20 +
  timeBurden * 0.20 +
  hiddenKnowledgeBurden * 0.25 +
  exclusionRisk * 0.15
)
```

## Redesign priority

```ts
redesignPriority = Math.round(
  averageAffectedFriction * 0.55 +
  affectedPersonaCountNormalized * 0.25 +
  severityBonus * 0.20
)
```

Where:

```ts
affectedPersonaCountNormalized = (affectedPersonas.length / totalPersonas) * 100
severityBonus = step.isBlockingStep ? 100 : step.isDelayStep ? 70 : 40
```

---

# 9. Data model

Create `src/types/index.ts`.

```ts
export type BurdenCategory =
  | "clarity"
  | "agency"
  | "time"
  | "knowledge"
  | "exclusion";

export interface PolicyInput {
  id: string;
  title: string;
  organization: string;
  systemType: "education" | "housing" | "government" | "workplace" | "other";
  rawText: string;
  processSteps: ProcessStep[];
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  actor: "student" | "staff" | "office" | "system";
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
  executiveSummary: string;
  demoMode: boolean;
}
```

---

# 10. App architecture

Assume **Next.js App Router + TypeScript + Tailwind**.

## Exact file tree

```txt
leviathan-lens/
  README.md
  AI_WORKFLOW.md
  package.json
  next.config.ts
  tsconfig.json
  tailwind.config.ts
  postcss.config.mjs
  vitest.config.ts
  .env.example

  public/
    og-image.png

  src/
    app/
      globals.css
      layout.tsx
      page.tsx
      report/
        page.tsx
      workflow/
        page.tsx
      api/
        analyze/
          route.ts
        export/
          route.ts

    components/
      layout/
        Header.tsx
        Footer.tsx
        Section.tsx

      landing/
        Hero.tsx
        ThesisCards.tsx
        ChallengeFit.tsx

      policy/
        PolicyInputPanel.tsx
        SamplePolicySelector.tsx
        ProcessStepList.tsx

      personas/
        PersonaGrid.tsx
        PersonaCard.tsx

      dashboard/
        SimulationDashboard.tsx
        ScoreSummary.tsx
        FrictionMap.tsx
        FrictionPointCard.tsx
        PersonaResultCard.tsx
        RedesignPanel.tsx
        ReportPreview.tsx
        DemoModeBadge.tsx

      workflow/
        WorkflowTimeline.tsx
        WorkflowStageCard.tsx

      ui/
        Button.tsx
        Card.tsx
        Badge.tsx
        Meter.tsx
        Tabs.tsx

    data/
      samplePolicies.ts
      personas.ts
      processSteps.ts
      fallbackAnalysis.ts
      workflowStages.ts

    lib/
      scoring.ts
      simulation.ts
      redesign.ts
      report.ts
      ai.ts
      validators.ts
      utils.ts

    types/
      index.ts

    tests/
      scoring.test.ts
      simulation.test.ts
      report.test.ts
```

---

# 11. UI specification

## `Hero.tsx`

**Purpose:** Explain the product in 10 seconds.
**Content:**

* Title: “Leviathan Lens”
* Subtitle: “Stress-test human systems before they quietly punish people.”
* CTA: “Run the extension policy demo”
* Secondary CTA: “View AI workflow”

**Visual style:** Dark gradient background, large typography, glass cards, one simple diagram: Policy → Personas → Friction Map → Redesign Report.
**Props:** `onRunDemo: () => void`

---

## `PolicyInputPanel.tsx`

**Purpose:** Show the policy being tested.
**Content:**

* Text area with sample policy.
* “Load student extension policy”
* “Stress-test this system”
* Badge: “No live AI required”

**Visual style:** Large editor-like card, monospace policy preview, right-side process summary.
**Props:**

```ts
policy: PolicyInput
onPolicyChange(policy: PolicyInput): void
onRunSimulation(): void
```

---

## `SamplePolicySelector.tsx`

**Purpose:** Make demo instant.
**Content:** One selected sample: “Student extension and appeal process.”
**Visual style:** Compact dropdown/card selector.
**Props:** `samples: PolicyInput[]`

---

## `ProcessStepList.tsx`

**Purpose:** Make the human system visible before scoring.
**Content:** Ordered process:

1. Interpret eligibility
2. Meet 48-hour deadline
3. Gather evidence
4. Contact tutor
5. Submit office form
6. Wait for decision
7. Appeal rejection

**Visual style:** Vertical timeline.
**Props:** `steps: ProcessStep[]`

---

## `PersonaGrid.tsx`

**Purpose:** Show who is inside the system.
**Content:** 8 persona cards with constraints and risk factors.
**Visual style:** Responsive grid, color-coded risk chips.
**Props:** `personas: Persona[]`

---

## `PersonaCard.tsx`

**Purpose:** Humanize the simulation.
**Content:**

* Name
* Description
* Constraints
* Needs
* Likely friction

**Visual style:** Card with avatar initials, chips, compact text.
**Props:** `persona: Persona`

---

## `SimulationDashboard.tsx`

**Purpose:** Main result screen.
**Content:**

* Overall friction score
* Top 3 affected personas
* Top 3 broken steps
* Category meters
* Demo-mode badge

**Visual style:** Executive dashboard; big number + small explanatory cards.
**Props:** `report: SystemReport`

---

## `ScoreSummary.tsx`

**Purpose:** Show aggregate scores.
**Content:**

* Clarity
* Agency
* Time burden
* Hidden knowledge burden
* Exclusion risk
* Overall friction

**Visual style:** Horizontal meters.
**Props:** `scores: SystemReport["aggregateScores"]`

---

## `FrictionMap.tsx`

**Purpose:** Make the process legible.
**Content:** Process steps as nodes. Each node shows affected personas and severity.
**Visual style:** Horizontal/vertical flow map. Use red/yellow/green severity indicators.
**Props:**

```ts
steps: ProcessStep[]
frictionPoints: FrictionPoint[]
personas: Persona[]
```

---

## `FrictionPointCard.tsx`

**Purpose:** Explain a specific failure.
**Content:**

* Title
* Severity
* Persona affected
* Policy evidence
* Explanation
* Suggested fix

**Visual style:** Compact card with severity badge.
**Props:** `frictionPoint: FrictionPoint`

---

## `PersonaResultCard.tsx`

**Purpose:** Show how each persona experiences the same system.
**Content:**

* Persona name
* Overall friction score
* Highest-risk step
* Top 2 blockers
* “What they need”

**Visual style:** Expandable card.
**Props:**

```ts
persona: Persona
result: SimulationResult
```

---

## `RedesignPanel.tsx`

**Purpose:** Show actionable redesigns.
**Content:**

* Priority score
* Before
* After
* Rationale
* Affected personas
* Effort/impact

**Visual style:** Ranked list with “high impact / low effort” tag.
**Props:** `suggestions: RedesignSuggestion[]`

---

## `ReportPreview.tsx`

**Purpose:** Provide exportable artifact for judges.
**Content:**

* Executive summary
* Aggregate scores
* Top friction points
* Redesign plan
* Copy Markdown button
* Download Markdown button

**Visual style:** White report card inside dark UI.
**Props:** `report: SystemReport`

---

## `WorkflowTimeline.tsx`

**Purpose:** Satisfy AI workflow requirement visibly.
**Content:**

* ORION: challenge autopsy
* ATLAS: idea generation
* EVIDENCE: hostile judge
* FORGE: build spec
* CODEX: implementation
* VERDICT: final red-team

**Visual style:** Timeline with stage cards.
**Props:** `stages: WorkflowStage[]`

---

# 12. AI integration design

## Where live AI is used

Live AI is used only in `/api/analyze` to enrich deterministic output.

It may generate:

1. Persona-specific reasoning.
2. Plain-language policy summary.
3. Better redesign wording.
4. Staff-facing explanation.

It must not generate scores.

## Demo behavior when no API key exists

If `process.env.AI_API_KEY` is missing:

* Return deterministic fallback.
* Show `DemoModeBadge`.
* Never throw an error.
* Never block dashboard rendering.

## Prompt template for live AI

Create `src/lib/ai.ts`.

```ts
export function buildAnalysisPrompt(input: {
  policyTitle: string;
  policyText: string;
  personas: Persona[];
  deterministicReport: SystemReport;
}) {
  return `
You are an AI policy stress-test assistant for Leviathan Lens.

Your job:
Explain the deterministic friction analysis in clear human language.

Hard rules:
- Do not change numeric scores.
- Do not invent policy clauses.
- Do not provide legal advice.
- Do not claim the system guarantees approval.
- Base every explanation on the provided policy text, personas, and deterministic report.
- Output valid JSON only.

Policy title:
${input.policyTitle}

Policy text:
${input.policyText}

Personas:
${JSON.stringify(input.personas, null, 2)}

Deterministic report:
${JSON.stringify(input.deterministicReport, null, 2)}

Return JSON matching this schema:
{
  "executiveSummary": "string",
  "personaNarratives": [
    {
      "personaId": "string",
      "narrative": "string",
      "mainBarrier": "string",
      "safeNextStep": "string"
    }
  ],
  "redesignNarratives": [
    {
      "suggestionId": "string",
      "whyItMatters": "string",
      "implementationNote": "string"
    }
  ],
  "limitations": [
    "string"
  ]
}
`;
}
```

## JSON output schema expected from AI

```ts
export interface AIAnalysisOutput {
  executiveSummary: string;
  personaNarratives: {
    personaId: string;
    narrative: string;
    mainBarrier: string;
    safeNextStep: string;
  }[];
  redesignNarratives: {
    suggestionId: string;
    whyItMatters: string;
    implementationNote: string;
  }[];
  limitations: string[];
}
```

## Validation and fallback behavior

Create `src/lib/validators.ts`.

Rules:

1. Validate JSON parse.
2. Validate all persona IDs exist.
3. Validate all suggestion IDs exist.
4. Reject if output changes numeric scores.
5. Reject if it includes unsafe phrases:

   * “guaranteed approval”
   * “legal advice”
   * “must sue”
   * “diagnosis”
6. If invalid, use `fallbackAnalysis.ts`.

---

# 13. Codex build plan

## Ticket 1: Project setup

**Goal:** Create Next.js app with TypeScript, Tailwind, Vitest.

**Files:**

* `package.json`
* `src/app/layout.tsx`
* `src/app/page.tsx`
* `src/app/globals.css`
* config files

**Acceptance criteria:**

* `npm install` works.
* `npm run dev` starts.
* Homepage renders.

**Commands:**

```bash
npm install
npm run dev
```

---

## Ticket 2: Data models

**Goal:** Add TypeScript interfaces.

**Files:**

* `src/types/index.ts`

**Acceptance criteria:**

* Types compile.
* No `any` for core data.

**Commands:**

```bash
npm run typecheck
```

---

## Ticket 3: Sample data

**Goal:** Add sample policy, steps, personas, workflow stages.

**Files:**

* `src/data/samplePolicies.ts`
* `src/data/processSteps.ts`
* `src/data/personas.ts`
* `src/data/workflowStages.ts`
* `src/data/fallbackAnalysis.ts`

**Acceptance criteria:**

* App can load sample policy.
* 8 personas render.

**Commands:**

```bash
npm run dev
```

---

## Ticket 4: Deterministic scoring engine

**Goal:** Implement scoring and simulation.

**Files:**

* `src/lib/scoring.ts`
* `src/lib/simulation.ts`
* `src/lib/redesign.ts`
* `src/tests/scoring.test.ts`
* `src/tests/simulation.test.ts`

**Acceptance criteria:**

* Generates `SystemReport`.
* Produces scores from 0–100.
* Identifies friction points.
* Tests pass.

**Commands:**

```bash
npm test
```

---

## Ticket 5: UI shell

**Goal:** Build landing, header, layout, reusable UI.

**Files:**

* `src/components/layout/*`
* `src/components/ui/*`
* `src/components/landing/*`

**Acceptance criteria:**

* Polished hero.
* CTA scrolls or runs demo.
* Responsive layout.

**Commands:**

```bash
npm run dev
```

---

## Ticket 6: Dashboard

**Goal:** Build main simulation interface.

**Files:**

* `src/components/policy/*`
* `src/components/personas/*`
* `src/components/dashboard/*`
* `src/app/page.tsx`

**Acceptance criteria:**

* One-click demo.
* Policy visible.
* Personas visible.
* Dashboard appears after simulation.
* Friction map and redesign suggestions render.

**Commands:**

```bash
npm run dev
npm test
```

---

## Ticket 7: Export report

**Goal:** Generate Markdown report.

**Files:**

* `src/lib/report.ts`
* `src/components/dashboard/ReportPreview.tsx`
* `src/app/report/page.tsx`
* `src/app/api/export/route.ts`

**Acceptance criteria:**

* Copy Markdown works.
* Download Markdown works.
* Report includes scores, friction points, redesigns, and limitations.

**Commands:**

```bash
npm run dev
```

---

## Ticket 8: AI workflow docs

**Goal:** Add required written AI workflow method.

**Files:**

* `AI_WORKFLOW.md`
* `README.md`
* `src/app/workflow/page.tsx`
* `src/components/workflow/*`

**Acceptance criteria:**

* Repo contains `AI_WORKFLOW.md`.
* App has workflow page.
* Workflow includes ORION, ATLAS, EVIDENCE, FORGE, CODEX, VERDICT.

**Commands:**

```bash
npm run dev
```

---

## Ticket 9: Polish

**Goal:** Make it judge-ready.

**Files:**

* `src/app/globals.css`
* all components as needed

**Acceptance criteria:**

* No ugly default UI.
* Good spacing.
* Clear 3-minute demo path.
* Mobile acceptable, desktop excellent.
* Demo-mode badge visible.

**Commands:**

```bash
npm run dev
```

---

## Ticket 10: Tests/build fix

**Goal:** Final quality gate.

**Files:** Any broken files.

**Acceptance criteria:**

* Lint passes.
* Typecheck passes.
* Tests pass.
* Build passes.

**Commands:**

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

---

# 14. Exact Codex master prompt

Paste this into Codex:

```text
You are CODEX, acting as a senior full-stack engineer and hackathon build commander.

Build a complete Next.js App Router + TypeScript + Tailwind project called Leviathan Lens.

Official challenge URL:
https://leviathan-hackathon.devpost.com/?ref_feature=challenge&ref_medium=discover

Challenge context:
LEVIATHAN asks builders to use AI to rebuild, optimize, or represent a human system. The submission must include a public GitHub repo, a written AI workflow method, and a 3-minute demo. The project must not be a generic chatbot. It must show the human system, how people move through it, where it creates friction, and how the product makes it better or more legible.

Final project:
Leviathan Lens — a friction simulator for human systems.

One-sentence pitch:
Leviathan Lens stress-tests a policy or process through different human personas, exposes hidden friction, and generates a practical redesign report.

Demo system:
University student extension and appeal requests.

Core requirement:
The app must work fully without any live AI API key. Use deterministic scoring and seeded data. Live AI enrichment is optional and must fall back safely.

Build stack:
- Next.js App Router
- TypeScript
- Tailwind
- Vitest for tests
- No auth
- No database
- Local seeded data
- Optional /api/analyze route for AI enrichment, but demo must not depend on it

Implement this exact file structure:

src/app/globals.css
src/app/layout.tsx
src/app/page.tsx
src/app/report/page.tsx
src/app/workflow/page.tsx
src/app/api/analyze/route.ts
src/app/api/export/route.ts

src/components/layout/Header.tsx
src/components/layout/Footer.tsx
src/components/layout/Section.tsx

src/components/landing/Hero.tsx
src/components/landing/ThesisCards.tsx
src/components/landing/ChallengeFit.tsx

src/components/policy/PolicyInputPanel.tsx
src/components/policy/SamplePolicySelector.tsx
src/components/policy/ProcessStepList.tsx

src/components/personas/PersonaGrid.tsx
src/components/personas/PersonaCard.tsx

src/components/dashboard/SimulationDashboard.tsx
src/components/dashboard/ScoreSummary.tsx
src/components/dashboard/FrictionMap.tsx
src/components/dashboard/FrictionPointCard.tsx
src/components/dashboard/PersonaResultCard.tsx
src/components/dashboard/RedesignPanel.tsx
src/components/dashboard/ReportPreview.tsx
src/components/dashboard/DemoModeBadge.tsx

src/components/workflow/WorkflowTimeline.tsx
src/components/workflow/WorkflowStageCard.tsx

src/components/ui/Button.tsx
src/components/ui/Card.tsx
src/components/ui/Badge.tsx
src/components/ui/Meter.tsx
src/components/ui/Tabs.tsx

src/data/samplePolicies.ts
src/data/personas.ts
src/data/processSteps.ts
src/data/fallbackAnalysis.ts
src/data/workflowStages.ts

src/lib/scoring.ts
src/lib/simulation.ts
src/lib/redesign.ts
src/lib/report.ts
src/lib/ai.ts
src/lib/validators.ts
src/lib/utils.ts

src/types/index.ts

src/tests/scoring.test.ts
src/tests/simulation.test.ts
src/tests/report.test.ts

Root docs:
README.md
AI_WORKFLOW.md
.env.example

Data model:
Create TypeScript interfaces:
PolicyInput, ProcessStep, Persona, SimulationResult, FrictionPoint, RedesignSuggestion, SystemReport.

Seed policy:
Use a fictional “Northbridge University — Coursework Extension and Appeal Policy” with these clauses:
- Eligibility
- Deadline: submit no later than 48 hours before deadline
- Evidence
- Submission route: contact module tutor first, but formal request goes through Academic Support Office
- Decision within three working days
- Rejection and appeal within five working days
- Accessibility route through Student Support
- Student responsible for checking email and correct form

Seed personas:
1. Maya Chen — international student
2. Samir Patel — commuter working 25 hours/week
3. Elena Morris — disability support plan
4. Jordan Williams — first-generation student
5. Aisha Robinson — caring responsibilities
6. Leo Stein — neurodivergent student
7. Priya Nair — bereavement
8. Tom Hughes — laptop failure

Scoring:
Implement deterministic formulas:
categoryScore = clamp((stepBaseCost * (1 + personaSensitivity)) * 10, 0, 100)

Scores:
- clarity
- agency
- timeBurden
- hiddenKnowledgeBurden
- exclusionRisk
- overallFriction = clarity*0.20 + agency*0.20 + timeBurden*0.20 + hiddenKnowledgeBurden*0.25 + exclusionRisk*0.15

Redesign priority:
redesignPriority = averageAffectedFriction*0.55 + affectedPersonaCountNormalized*0.25 + severityBonus*0.20

UI:
Make the app polished and judge-ready:
- Dark gradient hero
- Glass-like cards
- Clear CTA: Run demo
- No chatbot UI
- Dashboard with score meters
- Friction map as process nodes
- Persona result cards
- Redesign suggestions ranked by priority
- Exportable Markdown report
- AI workflow page

Main user flow:
Landing → Run demo → Policy appears → Personas appear → Stress-test this system → Dashboard appears → Friction map → Redesign report → Copy/download report → AI workflow page.

AI behavior:
Create /api/analyze. If AI_API_KEY is missing, return fallback analysis with demoMode: true. Never crash. Do not let AI alter numeric scores. Validate AI JSON before use.

Docs:
README.md must explain project, challenge fit, features, architecture, local setup, demo instructions, deterministic engine, fallback mode, and limitations.
AI_WORKFLOW.md must document ORION, ATLAS, EVIDENCE, FORGE, CODEX, VERDICT and explain where AI helped and where it failed.

Testing:
Add Vitest tests for scoring, simulation, and report generation.

Commands in package.json:
- dev
- build
- start
- lint
- typecheck
- test

Quality bar:
npm run lint must pass.
npm run typecheck must pass.
npm test must pass.
npm run build must pass.

Do not ask me follow-up questions. Make reasonable decisions and build the full project.
```

---

# 15. Codex repair prompts

## Fixing build errors

```text
You are CODEX repair mode.

The project currently has build/type/lint errors. Do not redesign the app. Fix only what is necessary.

Tasks:
1. Run:
   npm run lint
   npm run typecheck
   npm test
   npm run build
2. Read every error carefully.
3. Fix TypeScript types without weakening the data model.
4. Do not use any unless absolutely unavoidable.
5. Keep deterministic scoring behavior unchanged.
6. After fixes, rerun all commands.

Return:
- Summary of root causes
- Files changed
- Final command results
```

## Improving UI polish

```text
You are CODEX UI polish mode.

Improve Leviathan Lens so it looks like a serious hackathon finalist.

Do not change core logic.

Polish goals:
- Strong dark hero
- Clear 3-minute demo path
- Better spacing and typography
- Cards with clear hierarchy
- Score meters easy to read
- Friction map visually obvious
- Redesign suggestions feel like a real report
- Demo mode badge visible but not ugly

Keep:
- Next.js + TypeScript + Tailwind
- No external UI framework required
- No chatbot UI

After changes run:
npm run lint
npm run typecheck
npm run build
```

## Improving demo clarity

```text
You are CODEX demo clarity mode.

Make the project easier for judges to understand in 3 minutes.

Add:
1. A one-click “Run judge demo” button.
2. A visible four-step progress strip:
   Policy → Personas → Friction Map → Redesign Report
3. A “Before Leviathan Lens / After Leviathan Lens” comparison card.
4. Short explanatory captions on the dashboard.
5. A final “Why this is a human system” card.

Do not add auth, database, or complex new features.

Run:
npm run lint
npm run typecheck
npm run build
```

## Adding deterministic fallback mode

```text
You are CODEX fallback hardening mode.

Ensure Leviathan Lens works perfectly with no AI API key.

Requirements:
1. If AI_API_KEY is missing, /api/analyze returns deterministic fallback content.
2. The UI shows “Demo mode: deterministic fallback active.”
3. No user-facing error appears.
4. Numeric scores always come from src/lib/scoring.ts.
5. Add tests proving fallback works.

Run:
npm test
npm run build
```

## Generating AI_WORKFLOW.md

```text
You are CODEX documentation mode.

Create or improve AI_WORKFLOW.md for the LEVIATHAN submission.

It must include:
- Short project summary
- Why the challenge required an AI workflow
- ORION: challenge autopsy
- ATLAS: idea generation
- EVIDENCE: hostile judging and idea kill list
- FORGE: final product spec
- CODEX: implementation
- VERDICT: final red-team and limitations
- Where AI helped
- Where AI failed or was limited
- Human decisions that overrode AI
- Why the final app is not a generic chatbot
- How deterministic fallback protects the demo

Keep it honest and specific. Do not overclaim.
```

## Preparing Devpost submission text

```text
You are CODEX Devpost polish mode.

Use the current README, AI_WORKFLOW.md, and app behavior to draft Devpost submission text.

Produce:
- Project title
- Tagline
- Short description
- Inspiration
- What it does
- How we built it
- Challenges
- Accomplishments
- What we learned
- What’s next
- 3-minute video script
- Repo checklist before submission

Tone:
Human, clear, professional, not hype-heavy.
```

---

# 16. README.md draft

````md
# Leviathan Lens

Leviathan Lens is a friction simulator for human systems. It stress-tests a policy or process through different human personas, exposes hidden burdens, and generates a practical redesign report.

Built for the LEVIATHAN Hackathon.

## One-sentence pitch

Leviathan Lens stress-tests a policy or process through different human personas, exposes hidden friction, and generates a practical redesign report.

## Demo system

The demo focuses on a fictional university student extension and appeal process.

This system includes:
- students
- tutors
- academic support staff
- deadlines
- evidence requirements
- appeal rights
- accessibility routes
- hidden institutional knowledge

## Why this fits LEVIATHAN

LEVIATHAN asks builders to use AI to rebuild, optimize, or represent a human system. Leviathan Lens represents a system by making invisible friction measurable, then optimizes it through redesign suggestions.

The project is not a chatbot. The core is a deterministic policy stress-test engine.

## Features

- One-click judge demo
- Sample student extension policy
- 8 realistic personas
- Deterministic friction scoring
- Clarity, agency, time burden, hidden knowledge burden, and exclusion risk scores
- Persona-specific impact cards
- Process-level friction map
- Ranked redesign suggestions
- Exportable Markdown report
- AI workflow documentation
- Demo mode that works without live AI

## How it works

1. Load a policy or process.
2. Map it into process steps.
3. Run personas through each step.
4. Score friction deterministically.
5. Identify high-risk steps and affected personas.
6. Generate redesign suggestions.
7. Export a report.

## Deterministic scoring

The scoring engine evaluates each process step against each persona.

Categories:
- clarity
- agency
- time burden
- hidden knowledge burden
- exclusion risk

Overall friction is calculated as:

```ts
overallFriction =
  clarity * 0.20 +
  agency * 0.20 +
  timeBurden * 0.20 +
  hiddenKnowledgeBurden * 0.25 +
  exclusionRisk * 0.15
````

## AI usage

Runtime AI is optional. The app works without an API key.

AI may be used to enrich explanations, but it cannot change numeric scores. If no API key exists, the app uses deterministic fallback analysis.

See `AI_WORKFLOW.md` for the full build workflow.

## Tech stack

* Next.js App Router
* TypeScript
* Tailwind CSS
* Vitest

## Local setup

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment variables

Create `.env.local` if using optional AI enrichment:

```bash
AI_API_KEY=your_key_here
```

No key is required for demo mode.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## Project structure

```txt
src/app
src/components
src/data
src/lib
src/types
src/tests
```

## Demo instructions

1. Open the homepage.
2. Click “Run judge demo.”
3. Review the loaded extension policy.
4. Click “Stress-test this system.”
5. Show the dashboard, friction map, persona cards, and redesign report.
6. Open the AI workflow page.
7. Export the report.

## Limitations

* The demo uses a fictional policy.
* The app does not provide legal, medical, or academic advice.
* Scores are a model for surfacing friction, not a claim of objective truth.
* Live AI is optional and only used for explanation.
* The system is designed to support better human judgment, not replace it.

## License

MIT

````

---

# 17. AI_WORKFLOW.md draft

```md
# AI Workflow Method — Leviathan Lens

## Project summary

Leviathan Lens is a friction simulator for human systems. It stress-tests a policy or process through different human personas, exposes hidden burdens, and generates a practical redesign report.

The demo system is a fictional university student extension and appeal process.

## Why AI workflow mattered

The LEVIATHAN challenge asks not only what we built, but how we built it. We treated the build itself as a human system: one person, limited time, many possible ideas, high risk of building something generic, and AI tools acting as accelerators, critics, and implementation partners.

## Workflow overview

```text
ORION → ATLAS → EVIDENCE → FORGE → CODEX → VERDICT
````

## ORION — Challenge autopsy

Role:
Challenge analyst and first-principles strategist.

What ORION did:

* Interpreted the official challenge.
* Identified that the project must optimize or represent a human system.
* Warned against generic chatbots and generic productivity tools.
* Recommended small, painful, demoable systems.

Output:

* Challenge summary
* Binding requirements
* Judging interpretation
* Opportunity zones

Human decision:
We accepted the focus on a narrow system and rejected broad “AI fixes bureaucracy” ideas.

## ATLAS — Divergent idea generation

Role:
Invention engine and project scout.

What ATLAS did:

* Generated multiple candidate ideas.
* Compared campus systems, bureaucracy systems, social systems, allocation systems, and mirror systems.
* Proposed Appeal Architect / RedTape Router as a strong build candidate.
* Also explored Bureaucracy Mirror and Rule Ripple.

Output:

* 15 candidate ideas
* Build complexity notes
* Demo risks
* AI/deterministic split for each idea

Human decision:
We kept the strongest ingredients but avoided the dangerous version of each idea.

## EVIDENCE — Hostile judge

Role:
Technical critic and anti-hype auditor.

What EVIDENCE did:

* Scored ideas against challenge fit, human depth, demo strength, buildability, originality, AI use, deterministic logic, and generic risk.
* Warned that Appeal Architect could look like an “AI writes letters” wrapper.
* Recommended reframing it as a system mirror and repair packet.
* Warned that a full Bureaucracy Mirror could collapse if it relied on live multi-agent simulation.

Output:

* Final ranking
* Kill/revise/build decisions
* Brutal build recommendation

Human decision:
We chose a hybrid: Leviathan Lens, demoed on the student extension system.

## FORGE — Final specification

Role:
Product architect and Codex build commander.

What FORGE did:

* Selected final product name and scope.
* Defined exact MVP features.
* Created deterministic scoring formulas.
* Defined TypeScript interfaces.
* Designed the Next.js architecture.
* Created Codex implementation tickets.
* Wrote demo script and Devpost draft.

Output:

* Codex-ready implementation plan
* Data model
* UI spec
* Prompts
* README and workflow drafts

Human decision:
We prioritized a working product over ambitious live AI.

## CODEX — Implementation

Role:
Full-stack implementation agent.

What CODEX did:

* Built the Next.js app.
* Implemented deterministic scoring.
* Added sample policy and personas.
* Built the dashboard, friction map, and report export.
* Added fallback behavior and tests.

Output:

* Working application
* Tests
* README
* AI workflow document

Human decision:
We reviewed build outputs and kept the demo path simple.

## VERDICT — Final red-team

Role:
Final hostile judge.

What VERDICT checked:

* Does this look like a chatbot?
* Can the demo work in 3 minutes?
* Does the app work without live AI?
* Is the human system obvious?
* Are the limitations honest?
* Are the scores deterministic and explainable?

Output:

* Final risk checklist
* Demo polish fixes
* Submission readiness check

## Where AI helped

AI helped with:

* Understanding the challenge
* Generating candidate ideas
* Killing weak ideas
* Designing a deterministic architecture
* Writing implementation tickets
* Producing code quickly
* Generating test cases
* Improving UI copy
* Drafting documentation

## Where AI fell short

AI was less reliable for:

* Knowing which idea would actually be buildable in 24 hours
* Avoiding overambitious simulations
* Distinguishing a real system mirror from a generic wrapper
* Making final product judgment without human taste
* Guaranteeing truthful policy interpretation

## Human decisions that overrode AI

We rejected:

* Generic chatbots
* Live multi-agent simulation as the core demo
* Real university scraping
* Legal or academic advice claims
* Complex auth/database features
* Any feature that could break the 3-minute demo

## Why the app is not a chatbot

Leviathan Lens has no chat-first interface. The core output is a deterministic system report:

* process steps
* persona impacts
* friction scores
* hidden burden map
* redesign priorities

AI may enrich explanations, but it does not control the simulation.

## Fallback and reliability

The app works without an AI API key. In demo mode, all scores, friction points, and redesign suggestions are generated by local deterministic logic. This prevents the live demo from depending on network calls or model behavior.

## Final reflection

The final project mirrors the challenge thesis: systems can look functional while failing the humans inside them. Leviathan Lens applies that idea both to the student extension process and to our own AI-assisted build process.

```

---

# 18. Demo video script

## 0:00–0:15 — Hook

“Leviathan Lens is a friction simulator for human systems. For this demo, we’re testing a university extension and appeal policy. The policy looks reasonable, but the question is: does it work equally well for the humans inside it?”

## 0:15–0:35 — Show system

“Here is the process: eligibility, 48-hour deadline, evidence, tutor contact, formal office form, decision, and appeal. This is not just text. It is a human system made of students, staff, rules, deadlines, and hidden knowledge.”

## 0:35–0:55 — Show personas

“We run the same policy through eight personas: an international student, a working commuter, a student with a disability support plan, a first-generation student, a carer, a neurodivergent student, a bereaved student, and a student with technical failure.”

## 0:55–1:15 — Run simulation

“Now I click ‘Stress-test this system.’ The live demo does not depend on an AI API. The scores come from deterministic logic, so the app works even if live AI fails.”

## 1:15–1:45 — Dashboard

“The overall friction score is high. The biggest problems are hidden knowledge burden, deadline pressure, and evidence ambiguity. The app shows which personas are most affected and which process steps create the most harm.”

## 1:45–2:15 — Friction map

“The friction map shows the process step by step. The policy says students should contact the tutor first, but the tutor cannot approve the extension. That creates false agency. The evidence clause also assumes students know what counts as acceptable evidence.”

## 2:15–2:40 — Redesign report

“Leviathan Lens ranks redesign suggestions: add a plain-language evidence menu, separate the accessibility route clearly, show late-request examples, and replace tutor-first confusion with a single intake checklist.”

## 2:40–2:55 — AI workflow

“The required AI workflow is documented in the repo: ORION analyzed the challenge, ATLAS generated ideas, EVIDENCE killed weak ones, FORGE made the build plan, CODEX implemented it, and VERDICT red-teamed the result.”

## 2:55–3:00 — Close

“Leviathan Lens does not replace human judgment. It gives institutions a mirror before their systems quietly punish people.”

---

# 19. Devpost submission draft

## Project title

**Leviathan Lens**

## Tagline

**Stress-test human systems before they quietly punish people.**

## Short description

Leviathan Lens simulates how different people experience the same policy or process, exposes hidden friction, and generates a practical redesign report. Our demo stress-tests a university student extension and appeal process.

## Inspiration

Many systems look fair because the rules are written down. But written rules are not the same as usable rules. A student extension policy may technically explain deadlines, evidence, forms, and appeals, while still being difficult for international students, carers, disabled students, working students, or first-generation students to navigate.

LEVIATHAN asked us to use AI to represent or optimize a human system. We wanted to build a mirror: something that shows how a system actually feels to the people inside it.

## What it does

Leviathan Lens takes a policy or process and runs it through realistic personas. It scores friction across five dimensions:

- clarity
- agency
- time burden
- hidden knowledge burden
- exclusion risk

The app then shows:

- an overall friction score
- which personas are most affected
- which process steps cause the most harm
- a visual friction map
- ranked redesign suggestions
- an exportable report

The demo focuses on a fictional university coursework extension and appeal policy.

## How we built it

We built the app with Next.js, TypeScript, Tailwind, and a deterministic scoring engine.

The core simulation does not depend on live AI. Each policy step has friction costs, each persona has sensitivity weights, and the engine calculates scores and friction points. Optional AI can enrich explanations, but it cannot change the numeric scores.

We also documented our AI workflow in the repo. We used a multi-stage process:

- ORION for challenge analysis
- ATLAS for idea generation
- EVIDENCE for hostile judging
- FORGE for product specification
- CODEX for implementation
- VERDICT for final red-team review

## Challenges we ran into

The biggest challenge was avoiding the obvious trap: building a chatbot. A chatbot could answer questions about a policy, but it would not truly represent the system.

We also had to avoid overbuilding. A full live multi-agent bureaucracy simulator sounds impressive, but it would be fragile in a 3-minute demo. We chose a more reliable architecture: deterministic scoring first, AI explanation second.

## Accomplishments that we’re proud of

We are proud that Leviathan Lens makes the human system visible. It does not just summarize a policy. It shows how the same policy creates different burdens for different people.

We are also proud that the demo works without an API key. The fallback mode makes the project reliable, testable, and honest.

## What we learned

We learned that “AI for human systems” is not about automating people out of the process. It is about making hidden friction visible enough that people can redesign the process responsibly.

We also learned that AI is most useful when it has a role inside a disciplined workflow: ideation, critique, specification, implementation, and red-team review.

## What’s next

Next, Leviathan Lens could support more human systems:

- housing repair complaints
- student funding applications
- disability accommodation requests
- office-hours allocation
- society funding decisions
- local council complaint routing

The bigger goal is to let institutions test policies before those policies fail real people.

---

# 20. Final risk checklist

| # | Failure reason | Prevention |
|---:|---|---|
| 1 | Judges see it as a chatbot | No chat UI. Lead with friction map, scores, personas, and report. |
| 2 | Scope feels too broad | Demo only student extension and appeal policy. |
| 3 | AI API fails | Deterministic fallback mode is default-safe. |
| 4 | Scores feel made up | Show formulas in README and tests. |
| 5 | Too much text in demo | Use dashboard first, details second. |
| 6 | It sounds like legal/academic advice | Add clear limitation: system mirror, not advice or approval guarantee. |
| 7 | Personas feel fake | Make constraints concrete and realistic. |
| 8 | Redesigns feel generic | Tie every redesign to affected steps and personas. |
| 9 | Repo misses AI workflow requirement | Put `AI_WORKFLOW.md` in root and link it from README/app. |
| 10 | Build breaks during judging | Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before submission. |

Final decision: **Build Leviathan Lens. Narrow the demo to student extension/appeal requests. Make the deterministic simulator the core. Use AI as workflow + explanation, not as the whole product.**
::contentReference[oaicite:5]{index=5}
```

[1]: https://leviathan-hackathon.devpost.com/?ref_feature=challenge&ref_medium=discover "LEVIATHAN Hackathon [AXI0M x Lovable]: Leveraging AI to build human systems - Sponsored by lovable - Devpost"
