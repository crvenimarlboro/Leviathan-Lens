"use client";

import { startTransition, useDeferredValue, useRef, useState } from "react";

import { Section } from "@/components/layout/Section";
import { ChallengeFit } from "@/components/landing/ChallengeFit";
import { Hero } from "@/components/landing/Hero";
import { ThesisCards } from "@/components/landing/ThesisCards";
import { SimulationDashboard } from "@/components/dashboard/SimulationDashboard";
import { PersonaGrid } from "@/components/personas/PersonaGrid";
import { PolicyInputPanel } from "@/components/policy/PolicyInputPanel";
import { personas } from "@/data/personas";
import { createPolicyFromText, samplePolicies } from "@/data/samplePolicies";
import { generateMarkdownReport } from "@/lib/report";
import { generateSystemReport } from "@/lib/simulation";
import type { PolicyInput, SystemReport } from "@/types";

export default function Home() {
  const defaultPolicy = samplePolicies[0];
  const [selectedPolicyId, setSelectedPolicyId] = useState(defaultPolicy.id);
  const [rawPolicyText, setRawPolicyText] = useState(defaultPolicy.rawText);
  const [report, setReport] = useState<SystemReport | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isEnriching, setIsEnriching] = useState(false);
  const latestRequestId = useRef(0);

  const deferredPolicyText = useDeferredValue(rawPolicyText);
  const activePolicy: PolicyInput = createPolicyFromText(deferredPolicyText, selectedPolicyId);
  const markdown = report ? generateMarkdownReport(report) : "";

  function scrollToDemo() {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleRunDemo() {
    setSelectedPolicyId(defaultPolicy.id);
    setRawPolicyText(defaultPolicy.rawText);
    scrollToDemo();
  }

  function handleSampleSelect(policy: PolicyInput) {
    setSelectedPolicyId(policy.id);
    setRawPolicyText(policy.rawText);
  }

  function handleRunSimulation() {
    latestRequestId.current += 1;
    const requestId = latestRequestId.current;
    setIsRunning(true);
    setIsEnriching(true);
    setReport(null);

    startTransition(() => {
      setIsRunning(true);
    });

    void fetch("/api/simulate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rawText: rawPolicyText,
        seedId: selectedPolicyId,
      }),
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Simulation request failed");
        }

        return (await response.json()) as {
          report: SystemReport;
        };
      })
      .then(({ report: enrichedReport }) => {
        if (latestRequestId.current !== requestId) {
          return;
        }

        setReport(enrichedReport);
        setIsRunning(false);
        window.setTimeout(() => {
          document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      })
      .catch(() => {
        if (latestRequestId.current !== requestId) {
          return;
        }

        const fallbackPolicy = createPolicyFromText(rawPolicyText, selectedPolicyId);
        setReport(generateSystemReport(fallbackPolicy, personas, true));
        setIsRunning(false);
      })
      .finally(() => {
        if (latestRequestId.current === requestId) {
          setIsEnriching(false);
        }
      });
  }

  return (
    <div className="pb-24">
      <Hero onRunDemo={handleRunDemo} />
      <Section className="space-y-16 py-16 md:py-24">
        <ThesisCards />
        <ChallengeFit />
      </Section>
      <Section className="space-y-8 py-8 md:py-12" id="demo">
        <div className="max-w-3xl space-y-4">
          <p className="section-kicker">Judge demo</p>
          <h2 className="section-title text-4xl font-semibold tracking-[-0.03em] text-[#fff5ea]">
            Put a policy under pressure and see who pays the hidden cost.
          </h2>
          <p className="text-sm leading-7 text-[#c4b0a2]">
            Start with a seeded system for the fastest live run, or paste your own process text.
            The app builds the route locally, scores burden deterministically, and then uses AI to
            write the visible explanation and repair language.
          </p>
        </div>
        <PolicyInputPanel
          isRunning={isRunning}
          onPolicyTextChange={setRawPolicyText}
          onRunSimulation={handleRunSimulation}
          onSampleSelect={handleSampleSelect}
          policy={activePolicy}
          samples={samplePolicies}
          selectedPolicyId={selectedPolicyId}
        />
      </Section>
      <Section className="space-y-8 py-10 md:py-16" id="personas">
        <div className="max-w-3xl space-y-4">
          <p className="section-kicker">Persona deck</p>
          <h2 className="section-title text-4xl font-semibold tracking-[-0.03em] text-[#fff5ea]">
            Eight ways the same rule can break differently.
          </h2>
          <p className="text-sm leading-7 text-[#c4b0a2]">
            These profiles represent the human constraints the policy quietly assumes away. Once the
            simulation runs, the grid highlights who absorbs the most friction first.
          </p>
        </div>
        <PersonaGrid personas={personas} riskSummaries={report?.highRiskPersonas} />
      </Section>
      {report ? (
        <Section className="pt-8" id="dashboard">
          <SimulationDashboard
            isEnriching={isEnriching}
            markdown={markdown}
            personas={personas}
            report={report}
          />
        </Section>
      ) : null}
    </div>
  );
}
