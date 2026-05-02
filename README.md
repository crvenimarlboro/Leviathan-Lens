# Leviathan Lens

Leviathan Lens is a friction simulator for human systems. It stress-tests a policy or process through different human personas, exposes hidden burdens, and generates a practical redesign report.

Built for the LEVIATHAN Hackathon.

## One-sentence pitch

Leviathan Lens stress-tests a policy or process through different human personas, exposes hidden friction, and generates a practical redesign report.

## Challenge fit

LEVIATHAN asks builders to rebuild, optimize, or represent a human system and to document the AI workflow used to build it. This project fits by representing a university extension-and-appeal process as a human system made of students, tutors, staff discretion, evidence norms, deadlines, and accessibility routing.

The app is not a chatbot. Its core is a deterministic policy stress test and redesign packet.

## Features

- One-click judge demo
- Two seeded human systems with editable policy text
- 8 realistic personas with different constraints
- Deterministic friction scoring across clarity, agency, time burden, hidden knowledge burden, and exclusion risk
- Heuristic process-step inference for pasted policies, with optional AI-assisted step inference when a provider key exists
- Process-level friction map
- Persona outcome cards
- Ranked redesign suggestions
- Copyable and downloadable Markdown report
- Workflow page plus root AI workflow documentation
- Demo mode that works without any API key

## Stack choice

This repo uses `Next.js App Router + TypeScript + Tailwind + Vitest`.

Why this stack:

- `Next.js` matched the binding spec in `FORGE_output.md`
- `TypeScript` kept the scoring model and report structures explicit
- `Tailwind` made it fast to ship a polished UI without a heavy component dependency
- `Vitest` was the quickest low-friction option for deterministic logic tests
- No database or auth kept the demo reliable and easy to run locally

## How it works

1. Load a policy or paste your own.
2. Infer a process map from the policy text.
3. Run eight personas through each step.
4. Score friction deterministically.
5. Surface the highest-risk personas and steps.
6. Rank redesign suggestions.
7. Ask Gemini or OpenAI to write the visible narrative layer on top of the scored structure.
8. Export a System Mirror Report.

## Deterministic engine

The numeric scores always come from `src/lib/scoring.ts`.

Per-category scoring:

```ts
const sensitivityFactor = 0.7 + personaSensitivity * 0.25;
categoryScore = clamp((stepBaseCost / 5) * 100 * sensitivityFactor, 0, 100);
```

Overall friction:

```ts
overallFriction =
  clarity * 0.20 +
  agency * 0.20 +
  timeBurden * 0.20 +
  hiddenKnowledgeBurden * 0.25 +
  exclusionRisk * 0.15
```

Runtime AI is optional and does not control numeric scoring.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Optional only:

```bash
AI_PROVIDER=
GEMINI_API=
GEMINI_MODEL=gemini-2.0-flash
OPENAI_API=
OPENAI_MODEL=gpt-5-mini
```

No key is required. If missing, the app stays in deterministic demo mode.

If both providers are configured, Gemini is used by default. Set `AI_PROVIDER=openai` if a judge wants to force the OpenAI path instead.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## 3-minute demo path

1. Open the homepage.
2. Click `Run the live case`.
3. Scroll to the policy editor and click `Stress-test this system`.
4. Show the overall friction score and the friction map.
5. Open a few persona cards.
6. Show the redesign priorities.
7. Copy or download the Markdown report.
8. Open `/workflow` and point to the AI workflow stages.

## Important files

- `src/app/page.tsx` - main experience
- `src/lib/scoring.ts` - deterministic scoring formulas
- `src/lib/simulation.ts` - report generation
- `src/lib/report.ts` - Markdown export
- `src/data/*` - seeded policy, personas, workflow stages, fallback analysis
- `AI_WORKFLOW.md` - full build workflow
- `workflow/*.md` - concise artifact summaries

## Limitations

- Custom pasted policies are inferred into a finite process-step vocabulary rather than a full legal or policy ontology
- The simulator surfaces likely friction, not objective truth or advice
- Live AI enrichment is intentionally optional so the demo remains stable

## Future improvements

- Support stronger custom-policy parsing
- Add before/after rewrite comparison mode
- Add a printable PDF export
