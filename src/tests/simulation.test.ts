import { personas } from "@/data/personas";
import { createPolicyFromText, samplePolicies } from "@/data/samplePolicies";
import { generateSystemReport } from "@/lib/simulation";
import { describe, expect, it } from "vitest";

describe("simulation", () => {
  it("builds a complete deterministic system report", () => {
    const report = generateSystemReport(samplePolicies[0], personas, true);
    expect(report.results).toHaveLength(8);
    expect(report.redesignSuggestions.length).toBeGreaterThan(0);
    expect(report.demoMode).toBe(true);
    expect(report.aggregateScores.overallFriction).toBeGreaterThan(0);
  });

  it("supports the second seeded human system", () => {
    const report = generateSystemReport(samplePolicies[1], personas, true);
    expect(samplePolicies).toHaveLength(2);
    expect(report.policy.title).toContain("repaired version");
    expect(report.results).toHaveLength(8);
  });

  it("creates clear contrast between opaque and repaired coursework policies", () => {
    const opaqueReport = generateSystemReport(samplePolicies[0], personas, true);
    const repairedReport = generateSystemReport(samplePolicies[1], personas, true);

    expect(opaqueReport.aggregateScores.overallFriction).toBeGreaterThanOrEqual(68);
    expect(opaqueReport.aggregateScores.overallFriction).toBeLessThanOrEqual(82);
    expect(repairedReport.aggregateScores.overallFriction).toBeGreaterThanOrEqual(28);
    expect(repairedReport.aggregateScores.overallFriction).toBeLessThanOrEqual(45);
    expect(opaqueReport.aggregateScores.overallFriction).toBeGreaterThan(
      repairedReport.aggregateScores.overallFriction,
    );
  });

  it("infers distinct coursework steps and avoids repeated submit labels", () => {
    const repairedPolicy = samplePolicies[1];
    const titles = repairedPolicy.processSteps.map((step) => step.title);
    const submitCount = titles.filter((title) => title === "Submit request").length;
    expect(submitCount).toBeLessThanOrEqual(1);
    expect(titles).toContain("Understand eligibility");
    expect(titles).toContain("Check deadline or late-request route");
    expect(titles).toContain("Upload delayed evidence");
    expect(titles).toContain("Use emergency route");
  });

  it("deduplicates redesign priorities by action", () => {
    const report = generateSystemReport(samplePolicies[0], personas, true);
    const normalizedTitles = report.redesignSuggestions.map((entry) =>
      entry.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
    );
    expect(new Set(normalizedTitles).size).toBe(normalizedTitles.length);
  });

  it("changes outcomes when the policy language changes", () => {
    const strictPolicy = createPolicyFromText(`Strict Intake Policy

1. Eligibility
Only limited emergencies qualify. Other serious circumstances may be rejected.

2. Deadline
Requests must be submitted no later than 48 hours before the deadline.

3. Evidence
Students must provide appropriate evidence where available. Failure to provide the correct form may delay review.

4. Submission route
Students should first contact their tutor. The tutor cannot approve the request.

5. Decision process
Decisions are normally issued after review.

6. Rejection and appeal
Rejected students may appeal by explaining what was missing or misunderstood.

7. Accessibility
Accessibility requests may be considered separately.

8. Communication
Students remain responsible for checking email and using the correct form.`);
    const supportivePolicy = createPolicyFromText(`Supportive Intake Policy

1. Eligibility
Qualifying issues include illness, caring, technical failure, travel disruption, disability-related disruption, or other serious unexpected events.

2. Deadline
Requests should be submitted as soon as possible. Late requests may still be considered when earlier submission was not possible.

3. Evidence
Evidence may include a medical note, support-plan note, screenshot, statement, invoice, or a short explanation of what is delayed and when it can be provided.

4. Submission route
Students are encouraged to speak with a tutor for context, but formal requests go straight to the support office form.

5. Decision process
Urgent cases may receive same-day triage and decisions are normally issued within three working days.

6. Rejection and appeal
If rejected, students may request a review by a different staff member and explain any missing context.

7. Accessibility
Students may request reasonable adjustments and are not required to disclose full medical details to tutors.

8. Communication
The office explains next steps clearly and follows up if clarification is needed.`);

    const strictReport = generateSystemReport(strictPolicy, personas, true);
    const supportiveReport = generateSystemReport(supportivePolicy, personas, true);

    expect(strictReport.aggregateScores.overallFriction).toBeGreaterThan(
      supportiveReport.aggregateScores.overallFriction,
    );
    expect(strictReport.executiveSummary).not.toEqual(supportiveReport.executiveSummary);
  });

  it("infers dynamic steps for a non-intake housing policy", () => {
    const housingPolicy = createPolicyFromText(`City Housing Authority - Emergency Repair Rehousing Policy

Residents may request emergency rehousing when a property becomes unsafe because of fire, flood, structural damage, or prolonged utility failure.

1. Eligibility
Emergency rehousing may be considered where the current property is unsafe to occupy, where essential utilities cannot be restored quickly, or where a disability-related accessibility failure makes the home unusable.

2. Evidence
Residents should provide a repair report, landlord notice, utility outage confirmation, or photographs where available. If evidence is delayed, the resident should explain what is missing and when it can be provided.

3. Inspection
The authority may schedule a same-day inspection or remote assessment before confirming temporary placement.

4. Temporary placement request
Residents must submit the rehousing request through the emergency housing line or online form. Informal contact with a housing officer does not replace the formal request.

5. Placement decision
The emergency housing team reviews the case and normally confirms temporary placement within one working day.

6. Review and appeal
If temporary placement is refused, the resident may request a review within three working days and explain what evidence or context was missed.

7. Communication
Residents remain responsible for answering calls, checking messages, and responding to follow-up questions while the case is active.`);

    expect(housingPolicy.organization).toContain("City Housing Authority");
    expect(housingPolicy.systemType).toBe("housing");
    expect(housingPolicy.processSteps.some((step) => step.kind === "meeting")).toBe(true);
    expect(housingPolicy.processSteps.some((step) => step.title.includes("inspection"))).toBe(true);
    expect(housingPolicy.processSteps.every((step) => step.title !== "Navigate the tutor-first detour")).toBe(true);
  });
});
