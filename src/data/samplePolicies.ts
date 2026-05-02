export { createPolicyFromText, createPolicyFromTextWithAi } from "@/lib/policyInference";
import { createPolicyFromText } from "@/lib/policyInference";
import type { PolicyInput } from "@/types";

export const northbridgeOpaquePolicyText = `Northbridge Coursework Extension Policy — opaque version

Students may request an extension for assessed coursework when unexpected circumstances prevent timely submission.

1. Eligibility
Extensions may be considered in exceptional circumstances where appropriate.

2. Deadline
Requests should normally be made before the deadline. Late requests may be rejected without exceptions.

3. Evidence
Students should provide appropriate evidence. Evidence requirements are considered case by case.

4. Submission route
Students should submit to the correct office using the formal route.

5. Decision process
Requests are reviewed and a decision is made in due course. Staff may consult relevant parties where needed.

6. Communication
Students are expected to manage time, monitor email, and respond to any follow-up promptly.

7. Finality
The review decision is final.
`;

export const northbridgeRepairedPolicyText = `Northbridge Coursework Extension Policy — repaired version

This policy explains exactly how to request a coursework extension, including late requests, accessibility support, and emergency fallback routes.

1. Understand eligibility
Eligible circumstances include illness, bereavement, caring responsibilities, technical failure outside your control, disability-related disruption, religious observance, and other serious unexpected events affecting study. Normal workload and routine travel are usually not eligible on their own.

2. Check deadline or late-request route
Submit requests before the coursework deadline where possible. Late requests may still be considered when you explain why earlier submission was not possible.

3. Submit request
Submit through the Academic Support Office portal. If the portal is unavailable, send your request by email to extensions@northbridge.ac.uk and include module code and deadline.

4. Gather evidence
Accepted evidence examples include a medical note, bereavement notice, employer or carer statement, travel disruption record, disability support-plan note, or a dated technical outage screenshot.

5. Upload delayed evidence
If evidence is delayed, submit the request first and state what is missing and when it can be provided. Delayed evidence does not block initial review.

6. Wait for review
The Academic Support Office reviews requests within two working days. If more context is needed, staff send one clear follow-up question listing exactly what is missing.

7. Receive decision
You receive a written outcome with the new deadline or refusal reason, plus next steps.

8. Request support or accessibility adjustment
Accessibility support is part of the same request route. You can request communication adjustments, alternative evidence formats, or form-completion support without sharing full medical details with teaching staff.

9. Appeal refusal
If refused, you can appeal within five working days. Appeals are reviewed by a different staff member and must explain what relevant context or evidence was missed.

10. Use emergency route
If a deadline is within 24 hours and you cannot complete the portal or email route, send a short emergency message to emergency.extensions@northbridge.ac.uk. This creates a temporary hold while full evidence follows.`;

export const samplePolicies: PolicyInput[] = [
  createPolicyFromText(
    northbridgeOpaquePolicyText,
    "northbridge-coursework-extension-opaque",
  ),
  createPolicyFromText(
    northbridgeRepairedPolicyText,
    "northbridge-coursework-extension-repaired",
  ),
];
