import { personas } from "@/data/personas";
import { samplePolicies } from "@/data/samplePolicies";
import { generateMarkdownReport } from "@/lib/report";
import { generateSystemReport } from "@/lib/simulation";
import { describe, expect, it } from "vitest";

describe("report generation", () => {
  it("includes deterministic fallback language in the markdown export", () => {
    const report = generateSystemReport(samplePolicies[0], personas, true);
    const markdown = generateMarkdownReport(report);
    expect(markdown).toContain("Demo mode: deterministic fallback active");
    expect(markdown).toContain("Redesign priorities");
    expect(markdown).toContain("Highest-risk personas");
    expect(markdown).toContain("opaque version");
  });
});
