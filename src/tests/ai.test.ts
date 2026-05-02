import { afterEach, describe, expect, it } from "vitest";

import { personas } from "@/data/personas";
import { samplePolicies } from "@/data/samplePolicies";
import { analyzeReport } from "@/lib/ai";
import { generateSystemReport } from "@/lib/simulation";

const originalEnv = {
  AI_API_KEY: process.env.AI_API_KEY,
  AI_API_MODEL: process.env.AI_API_MODEL,
  GEMINI_API: process.env.GEMINI_API,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  GEMINI_MODEL: process.env.GEMINI_MODEL,
  OPENAI_API: process.env.OPENAI_API,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  OPENAI_MODEL: process.env.OPENAI_MODEL,
  AI_PROVIDER: process.env.AI_PROVIDER,
};

afterEach(() => {
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }
});

describe("ai fallback", () => {
  it("returns deterministic fallback content when no AI key exists", async () => {
    delete process.env.AI_API_KEY;
    delete process.env.AI_API_MODEL;
    delete process.env.GEMINI_API;
    delete process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_MODEL;
    delete process.env.OPENAI_API;
    delete process.env.OPENAI_API_KEY;
    delete process.env.OPENAI_MODEL;
    delete process.env.AI_PROVIDER;
    const report = generateSystemReport(samplePolicies[0], personas, true);
    const payload = await analyzeReport(report);

    expect(payload.demoMode).toBe(true);
    expect(payload.executiveSummary).toContain(report.policy.title);
    expect(payload.studentChecklist.length).toBeGreaterThan(0);
    expect(payload.personaNarratives["maya-chen"]).toContain("Maya");
  });
});
