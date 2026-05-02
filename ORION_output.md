1\. Challenge summary



LEVIATHAN is asking teams to use AI to rebuild, optimize, or represent a human system: a system where people are the moving parts, such as education, social media, government, markets, universities, communities, teams, queues, institutions, or decision workflows. The page’s core thesis is that many systems were optimized for scale and efficiency, but not for the humans inside them. The project should either make such a system work better for people, or make the system legible through simulation, visualization, or modeling.



This is not mainly a “make a cool AI app” hackathon. The challenge is closer to: pick a real human system, understand where it creates friction or invisibility, then build a working AI-assisted tool that exposes or improves that system. The judges explicitly care about both what you build and how you used AI to build it, and the AI workflow method is described as “half the submission.”



2\. Binding requirements



Confirmed hard requirements:



Requirement	Confirmed detail

Eligibility	Ages 18+; all countries/territories except standard exceptions.

Team size	Maximum 3 people; solo is allowed.

Duration	24 hours: Saturday May 2, 2026 at 10:00 BST to Sunday May 3, 2026 at 10:00 BST. That is 11:00–11:00 in Zagreb/CEST.

Deadline	May 3, 2026 at 10:00 BST.

Winner announcement	May 3, 2026 at 10:30 BST.

Deliverable	Public GitHub repo containing the project and written AI workflow method.

AI workflow method	Required document explaining tools used, stages, how AI influenced decisions, where it helped, and where it failed. Markdown in repo is acceptable. The page says this is not optional and is “half the submission.”

Demo	3-minute video walkthrough or live demo showing the thing working and explaining the human system addressed.

Tech stack	Open. Only requirement is that AI is meaningfully part of the build.

Originality	Work must be original and built during the hackathon window. Pre-existing codebases are allowed as scaffolding, but the core project must be new.

Sponsor resource	Participants receive 100 credits for Lovable tools.



Not confirmed: there is no detailed point weighting, no required programming language, no mandatory use of Lovable, no required dataset, and no requirement that the final app itself must use an LLM at runtime. The page only requires meaningful AI use in the build/process.



3\. Judging criteria autopsy



The explicit criteria are only two items:



Optimization/Representation of a human system

Use of AI in a novel or efficient manner



The hidden meaning is much sharper.



Optimization/Representation of a human system does not mean “make a productivity app.” It means the project must clearly identify a system with human consequences, show how people move through it, expose where the system creates friction, and then either improve the workflow or make the system understandable. The page explicitly contrasts “faster/cheaper” with “better for the humans inside it,” which means generic automation is dangerous unless it restores agency, visibility, fairness, or comprehension.



Use of AI in a novel or efficient manner probably rewards AI as a serious design/build instrument, not just “we used ChatGPT.” The AI workflow method asks what tools were used, at what stages, how they shaped decisions, and where they fell short. That means a strong submission should show AI as an auditable workflow: ideation, critique, system mapping, prototype generation, test-case generation, UX copy, failure analysis, and final limitations.



The real meta-prize is not just $300. AXI0M says LEVIATHAN is a founding event for a larger student builder community, and top builders may be invited as founding members. So the judges likely care about people who look thoughtful, ambitious, independent, and capable of using AI to build serious things quickly.



4\. What “human system” means here



Operational definition:



A human system is a repeatable structure where people, rules, incentives, information, waiting, decisions, or institutions interact — and where the system’s design affects human agency, fairness, stress, visibility, or outcomes.



The challenge itself defines a human system as “any structure where people are the moving parts,” and gives examples including social media, education, government, and markets.



Strong examples:



Human system	Why it fits

University extension requests	Students, tutors, deadlines, evidence, discretion, stress, unclear decisions.

Financial aid/bursary applications	People need help, rules are hard to interpret, missing documents cause rejection.

Group projects	Contribution, trust, resentment, unclear accountability.

Housing repair complaints	Tenants, landlords, evidence, delays, escalation.

Office hours / academic help queues	Limited time, unequal access, silent confusion.

Student society event funding	Committees, budgets, opaque approvals, politics.

Mental-health support waitlists	Demand exceeds supply; representation must be careful, not medical diagnosis.

Lost-and-found / campus security reports	People, evidence, routing, poor feedback loops.

Local council complaint routing	Citizens submit issues; systems are opaque and slow.

Peer review / feedback in classes	Students give and receive uneven-quality feedback under weak incentives.



Non-examples:



Weak “system”	Why it fails

Generic chatbot for students	It does not model or improve the system; it just answers questions.

AI todo app	Personal productivity is not enough unless tied to a real institutional workflow.

Basic study planner	Too generic; weak relation to power, institutions, or hidden friction.

AI therapy bot	Risky, overclaimed, likely unsafe in 24 hours.

“Ask your PDF” app	Wrapper unless it maps decisions, bottlenecks, or agency.

Dashboard with fake metrics	Representation must expose real dynamics, not invented analytics theater.

5\. What judges probably do NOT want



They probably do not want:



Generic AI chatbot

“Chat with a bot about campus life” is weak because it does not rebuild, optimize, or represent a human system. It just adds a conversational layer.

Generic AI wrapper around documents

A PDF/RAG assistant only works if it is embedded inside a clear human workflow: decisions, paths, bottlenecks, missing evidence, escalation, or accountability.

Mental-health chatbot pretending to provide care

This can look irresponsible. A safer version would be a waitlist/triage-system visualizer or support-navigation tool with clear boundaries.

Fake “social good” with no working mechanism

The challenge wording is philosophical, but the deliverable still needs a working project and 3-minute demo.

Pure simulation with no user action

Representation is allowed, but it must reveal something useful. A pretty graph without decisions or consequences will feel shallow.

Pure automation that removes humans further

The page explicitly says the goal is not faster or cheaper, but better for people inside the system.

Overambitious civic platform

“Fix government” or “rebuild education” is too large. Pick one painful sub-system.

Unverifiable claims

“This reduces inequality by 40%” will fail unless you have real data. Better: “This exposes where the process becomes unfair and lets users test policy changes.”

6\. What judges probably DO want



High-scoring projects likely have these traits:



Trait	Why it matters

Tiny system, deep insight	Better than broad system, shallow insight.

Working demo	The project must be shown working in 3 minutes.

Human-centered mechanism	Shows who is helped, where agency is restored, what friction is removed.

Visual system map	Makes the “human system” legible instantly.

Before/after comparison	Judges can see the improvement fast.

Deterministic core logic	Avoids looking like a random LLM wrapper.

AI workflow artifact	The AI method is explicitly required and “half the submission.”

Honest limitations	The page asks where AI helped and where it did not.

Crisp demo narrative	“Here is the system, here is where it fails, here is our tool, here is the human improvement.”

Ethical humility	Especially important for systems involving students, welfare, health, housing, or law.

7\. Best opportunity zones



These are 12 buildable zones that fit the challenge and can be implemented by Codex in 24 hours.



1\. Extension Request Navigator



Human system: student deadline extensions.

Build: a workflow tool that maps a student’s situation to required evidence, likely decision path, missing information, and escalation options.

Why strong: clear human pain, institutional rules, anxiety, deadlines, fairness.



2\. Group Project Fairness Board



Human system: group project contribution and conflict.

Build: private contribution logs, responsibility map, imbalance detector, meeting evidence, and “repair plan” generator.

Why strong: every student understands it; demo is easy.



3\. Office Hours Queue Optimizer



Human system: academic help access.

Build: students submit confusion points; system clusters similar problems, prioritizes urgent blockers, and gives tutors a live map of demand.

Why strong: optimizes for learning access, not speed.



4\. University Bureaucracy Friction Map



Human system: admin forms and student support.

Build: choose a process, then visualize steps, hidden dependencies, bottlenecks, missing documents, and emotional burden.

Why strong: direct fit to “make system legible.”



5\. Housing Repair Escalation Tracker



Human system: tenant repair complaints.

Build: evidence timeline, landlord-response tracker, severity classification, next-step checklist, and escalation packet.

Why strong: real-world stakes, concrete workflow, no need for heavy AI.



6\. Student Society Funding Allocator



Human system: society budgets and committee approvals.

Build: transparent budget request intake, criteria scoring, conflict-of-interest flags, and allocation simulator.

Why strong: represents power and fairness in a small institution.



7\. Mental Health Waitlist Mirror



Human system: support access waitlists.

Build: simulation showing how triage rules, appointment supply, and demand affect waiting time and unmet need.

Why strong if careful: representation, not diagnosis. Avoid giving medical advice.



8\. Peer Feedback Quality System



Human system: student peer review.

Build: rubric-guided peer feedback, specificity scoring, bias checks, and before/after feedback improvement.

Why strong: small, demoable, education-focused.



9\. Accessibility Accommodation Pathway



Human system: disability/accommodation requests.

Build: process map, evidence checklist, delay-risk detector, and communication packet generator.

Why strong: agency restoration; but must avoid pretending to give legal/medical determinations.



10\. Campus Lost-Item Recovery System



Human system: lost property reporting.

Build: structured reports, match confidence, handoff states, ownership proof, and notification workflow.

Why strong: extremely buildable; weaker philosophical depth unless framed as trust/coordination.



11\. Local Complaint Routing Simulator



Human system: citizens reporting local issues.

Build: classifies issue type, routes to department, shows expected process, and visualizes where reports get stuck.

Why strong: good “system legibility” angle.



12\. Scholarship/Bursary Application Debugger



Human system: financial support access.

Build: eligibility map, missing document detector, rejection-risk explanation, and appeal packet.

Why strong: high human stakes, clear decision workflow, good demo.



Best three for winning probability:



Group Project Fairness Board — easiest, relatable, demoable.

Extension Request Navigator — strong human-system fit, very student-relevant.

Housing Repair Escalation Tracker — strongest real-world stakes, but less campus-specific.

8\. AI workflow opportunity



Your multi-AI workflow should be part of the submission, not just a private trick. The page explicitly says the written method must explain tools, stages, influence on decisions, and limitations.



A serious workflow:



Stage	AI role	Output artifact

ORION	Challenge autopsy and opportunity zones	docs/01\_orion\_challenge\_autopsy.md

ATLAS	Human-system research and examples	docs/02\_atlas\_system\_research.md

VERDICT	Hostile judge: kill weak ideas	docs/03\_verdict\_idea\_audit.md

FORGE	Final product spec for Codex	docs/04\_forge\_build\_spec.md

CODEX	Implements app, tests, fixes	Git commits + docs/05\_build\_log.md

REDTEAM	Tests demo failure cases	docs/06\_failure\_cases.md

FINAL	Writes AI workflow method	AI\_WORKFLOW.md



This becomes impressive because it mirrors the challenge thesis: you are a human inside a build system, and you redesigned that system using AI. That directly matches the page’s line that the thesis applies to your own process too.



The workflow should admit limits. For example: AI generated candidate ideas, but the team rejected generic wrappers; AI helped build UI quickly, but humans chose the system framing; AI suggested edge cases, but humans decided safety boundaries.



9\. Constraints for Codex build



To make Codex succeed fast, constrain the project hard:



Constraint	Recommendation

Stack	Next.js + TypeScript + Tailwind + local JSON or SQLite.

Runtime AI	Optional. Do not depend on paid APIs for the demo.

Core logic	Deterministic scoring, routing, simulation, or workflow rules.

Data	Use seed demo scenarios. No scraping required.

Auth	Avoid auth unless absolutely needed. Fake “persona switch” is enough.

Backend	Minimal API routes or server actions.

UI	One polished dashboard + one workflow screen + one demo scenario.

Demo	Include “Load broken system” and “Show improved system” buttons.

Repo	Include README, AI\_WORKFLOW.md, demo script, screenshots, and seed data.

Testing	Add basic unit tests for the core scoring/routing/simulation logic.

Deployment	Vercel or Lovable-hosted output if available.

Failure fallback	App must work without external LLM calls.



Lovable is relevant because the sponsor’s platform is explicitly about creating apps and websites through AI chat, with iteration and one-click deployment, and the hackathon resources give participants 100 Lovable credits. But the challenge page does not require Lovable specifically, so Codex + normal full-stack tools are valid as long as the AI workflow is documented.



10\. Recommended winning strategy



The strongest strategy is:



Build a System Mirror + Repair Tool for one painful student-facing workflow.



Do not build “an AI assistant.” Build a product that says:



Here is the human system.

Here is how people move through it.

Here is where the system creates friction, silence, unfairness, or delay.

Here is our working tool that makes the system visible or improves the process.

Here is how AI helped us understand, build, test, and refine it.

Here is where AI was wrong or insufficient.



My recommended final direction:



CivicFlow / SystemLens / FrictionMap



A tool that lets a user model a human workflow, identify friction points, simulate policy/process changes, and generate a human-readable repair plan.



But for a hackathon demo, narrow it to one use case:



Best concrete version: ExtensionFlow — a Student Extension Request System Mirror



Demo story:



A student is overwhelmed and needs an extension. Normally, the process is confusing: unclear evidence, unclear deadlines, unclear decision logic, unclear escalation. The app turns that invisible bureaucracy into a visible workflow.



Working features:



Student scenario input.

Process map visualization.

Required evidence checklist.

Missing-info detector.

Risk/friction score.

Staff-side queue view.

Before/after: “current opaque process” vs “human-centered process.”

Generated communication packet.

AI workflow document explaining how the build system worked.



Why this is strong:



It is obviously a human system.

It is student-relevant.

It is small enough to build.

It can be demoed in 3 minutes.

It uses AI workflow seriously without depending on AI magic.

It avoids generic chatbot failure.

It directly matches “strip out friction,” “surface buried information,” and “give people agency.”

11\. Evaluation rubric — 100 points



Use this to judge every idea before building.



Category	Points	What earns full points

Human-system clarity	15	The system is specific, real, and easy to explain in one sentence.

Human insight	15	Shows who is harmed, where friction appears, and why the system fails.

Optimization/representation fit	15	Clearly improves the system or makes it legible, not just faster.

Working prototype	15	Demo works end-to-end with seed data and no fragile dependencies.

AI workflow quality	15	AI is used across ideation, critique, building, testing, and reflection; limitations are documented.

Originality	8	Not a generic chatbot, planner, dashboard, or wrapper.

Demo strength	7	3-minute story is obvious: before → tool → after → impact.

Technical credibility	5	Deterministic logic, clear data model, tests, sensible architecture.

Ethical maturity	3	No unsafe overclaims; clear boundaries.

Polish	2	Clean UI, README, screenshots, workflow docs.



Minimum build threshold: 75/100.

Potential winner threshold: 85+/100.

Anything under 70/100 should be killed before Codex touches it.

