# AI Workflow Method - Leviathan Lens

## Project summary

Leviathan Lens is a friction simulator for human systems. It stress-tests a policy through different personas, exposes hidden burdens, and produces a redesign report. The live demo focuses on a fictional student coursework extension and appeal process.

## Why the workflow mattered

LEVIATHAN explicitly requires a written AI workflow method and frames it as half the submission. We treated the build process itself as a human system: one builder, limited time, many tempting wrong paths, and AI tools that could help with framing, critique, scoping, and implementation.

Workflow sequence:

```text
ORION → ATLAS → EVIDENCE → FORGE → CODEX → VERDICT
```

## ORION

Role: challenge autopsy.

What it did:

- Interpreted the official hackathon thesis and requirements
- Highlighted that the project needed to represent or optimize a human system, not just automate one
- Warned against generic chatbots and generic productivity wrappers

Where it helped:

- Narrowed the field early
- Made the AI workflow requirement impossible to ignore

Where it fell short:

- It did not pick the final product shape on its own

## ATLAS

Role: idea divergence.

What it did:

- Generated multiple candidate projects
- Compared emotional strength, demo clarity, and build risk
- Surfaced the student extension / bureaucracy mirror direction as a strong fit

Where it helped:

- Gave several buildable concepts instead of one premature answer

Where it fell short:

- Some ideas were still too broad or too dependent on live AI

## EVIDENCE

Role: hostile judge.

What it did:

- Red-teamed the candidate ideas
- Warned that a student appeal tool could look like an “AI writes letters” wrapper
- Recommended reframing the concept as a system mirror plus repair packet

Where it helped:

- Prevented the most obvious generic-build failure mode

Where it fell short:

- Critique alone still needed product judgment and implementation tradeoffs

## FORGE

Role: binding product spec.

What it did:

- Chose the final product name and thesis
- Specified the deterministic formulas
- Defined the file structure, routes, data model, UI expectations, and docs requirements
- Locked the demo to a narrow system: student extension and appeal requests

Where it helped:

- Turned abstract ideas into a build plan that could actually be executed

Where it fell short:

- The plan still assumed human judgment during coding, especially around polish and simplification

## CODEX

Role: implementation.

What it did in this repo:

- Scaffolded the Next.js App Router project
- Implemented seeded policy + persona data
- Built the deterministic scoring engine and report generation
- Added demo-safe fallback behavior in `/api/analyze`
- Built the polished landing page, dashboard, friction map, and export flow
- Wrote tests, README, and workflow artifacts

Where it helped:

- Shipping speed
- Keeping product, code, and docs aligned
- Turning the spec into a coherent prototype quickly

Where it fell short:

- It still required deliberate human choices on what not to build
- It could have overbuilt the runtime AI path if left unchecked

## VERDICT

Role: final red-team mindset.

What it checked:

- Does the project look like a chatbot?
- Is the human system obvious within 30 seconds?
- Can the demo work without an API key?
- Are the limitations honest?
- Does the repo clearly show the workflow?

What it changed:

- Emphasis on deterministic fallback
- Stronger judge-demo path on the homepage
- More explicit before/after framing and human-system explanation

## Where AI helped most

- Understanding the challenge quickly
- Generating multiple directions
- Killing weak ideas before code was written
- Producing a clean typed architecture
- Accelerating implementation and test scaffolding
- Drafting documentation that could then be edited into an honest final version

## Where AI helped least

- Final taste
- Knowing exactly how much polish was enough
- Deciding when to stop adding features
- Guaranteeing a concept would read as a real system rather than an AI wrapper

## Human decisions that overrode AI

- Chose not to make live AI the core experience
- Kept the demo deterministic even though live AI could have looked more “impressive”
- Avoided auth, a database, and multi-agent runtime theatrics
- Kept the scope fixed on one policy rather than broadening to multiple institutions

## Why the final app is not a generic chatbot

The app has no chat-first interface. Its main outputs are:

- a process map
- friction scores
- persona outcomes
- redesign priorities
- a downloadable system report

AI is visible in the build workflow and optional in the API route, but it is not the product’s core trick.

## How deterministic fallback protects the demo

- The main demo does not require an API key
- Scores always come from `src/lib/scoring.ts`
- Seeded sample data is built into the repo
- `/api/analyze` safely falls back instead of failing
- Tests cover scoring, simulation, and report generation

## Honest final note

AI was most useful here as a partner in analysis, critique, specification, and implementation velocity. It was less useful as a source of trustworthy runtime judgment. That is why the final prototype uses AI visibly in the workflow but keeps the core product deterministic and auditable.
