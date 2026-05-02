import { personas } from "@/data/personas";
import { samplePolicies } from "@/data/samplePolicies";
import { createPolicyFromText } from "@/lib/policyInference";
import { simulatePersona } from "@/lib/scoring";
import { generateSystemReport } from "@/lib/simulation";
import { describe, expect, it } from "vitest";

describe("scoring", () => {
  it("keeps category scores inside the 0-100 range", () => {
    const { result } = simulatePersona(samplePolicies[0], personas[0]);
    expect(result.scores.clarity).toBeGreaterThanOrEqual(0);
    expect(result.scores.clarity).toBeLessThanOrEqual(100);
    expect(result.scores.overallFriction).toBeGreaterThanOrEqual(0);
    expect(result.scores.overallFriction).toBeLessThanOrEqual(100);
  });

  it("produces friction points for high-burden personas", () => {
    const { result } = simulatePersona(samplePolicies[0], personas[5]);
    expect(result.frictionPoints.length).toBeGreaterThan(0);
    expect(result.highestRiskStepId).toBeTruthy();
  });

  it("scores a supportive policy lower than a restrictive version", () => {
    const supportivePolicy = createPolicyFromText(
      `Harbor College - Inclusive Coursework Extension Policy

1. Eligibility
Extensions may be considered for illness, bereavement, caring responsibilities, disability-related disruption, urgent housing problems, travel disruption, serious technical failure, or other unexpected events affecting study. Students do not need to prove that their situation is extreme before asking for help.

2. Timing
Students should submit a request before the deadline where possible. Late requests may still be considered if the student explains why earlier submission was not possible.

3. Evidence
Students should provide supporting evidence where available, but lack of immediate documentation does not block first review. Students may upload delayed evidence later or explain what is missing and when it can be provided.

4. Submission route
Students may request an extension directly through the Academic Support form. Contacting a tutor is optional and is not required before submission.

5. Review process
Requests are reviewed within two working days. If more context is needed, staff must ask one clear follow-up message listing exactly what is missing.

6. Outcomes
Approved students receive a written confirmation showing the new deadline, any conditions, and who to contact if the extension still does not resolve the issue.

7. Accessibility
Students may request communication adjustments, alternative evidence routes, or help completing the form. Students are not required to disclose detailed medical information to teaching staff.

8. Review of refusals
If a request is refused, the student may request a review within seven working days. A different staff member will reconsider the decision and explain the reason in plain language.`,
      "supportive-policy",
    );

    const restrictivePolicy = createPolicyFromText(
      `Riverton University - Strict Coursework Extension Control Policy

1. Eligibility
Only hospitalisation, major acute illness, or immediate family bereavement will normally be considered. Stress, transport problems, workload pressure, employment commitments, internet issues, caring strain, and housing instability are not acceptable grounds.

2. Timing
Requests must be submitted no later than 72 hours before the deadline. Requests submitted after that point will not normally be reviewed.

3. Evidence
Complete formal evidence must be uploaded at the time of submission. Requests without full evidence cannot proceed. Screenshots, personal statements, and pending documentation are not sufficient.

4. Submission route
Students must first contact their tutor, then obtain written tutor confirmation, and then submit the formal request to the Academic Standards Office. Requests sent to the wrong team may be rejected without review.

5. Review process
The Academic Standards Office reviews requests and may consult teaching staff. Decisions are normally issued within five working days.

6. Student responsibility
Students are responsible for monitoring email, responding immediately to any request for clarification, and ensuring all documents meet the required standard. Failure to respond may invalidate the request.

7. Accessibility
Students with support needs may separately contact Student Services, but this does not affect extension deadlines or evidence requirements.

8. Appeal
If a request is refused, the student may appeal within two working days by explaining what relevant evidence was missing or misunderstood.`,
      "restrictive-policy",
    );

    const supportiveReport = generateSystemReport(supportivePolicy, personas, true);
    const restrictiveReport = generateSystemReport(restrictivePolicy, personas, true);

    expect(supportiveReport.aggregateScores.overallFriction).toBeLessThan(
      restrictiveReport.aggregateScores.overallFriction,
    );
    expect(supportiveReport.aggregateScores.exclusionRisk).toBeLessThan(
      restrictiveReport.aggregateScores.exclusionRisk,
    );
  });
});
