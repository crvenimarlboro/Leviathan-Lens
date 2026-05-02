import type { SystemReport } from "@/types";

import { Card } from "@/components/ui/Card";

interface JudgeSummaryCardProps {
  report: SystemReport;
}

export function JudgeSummaryCard({ report }: JudgeSummaryCardProps) {
  const mainFinding = report.executiveSummary.split(". ")[0] ?? report.executiveSummary;
  const topPersonas = report.highRiskPersonas
    .slice(0, 3)
    .map((persona) => persona.name)
    .join(", ");
  const highestRiskStep = report.topRiskSteps[0];
  const topPriority = report.redesignSuggestions[0];

  return (
    <Card className="space-y-6 p-6 md:p-7">
      <div className="grid gap-4 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div>
          <p className="section-kicker">Judge summary</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">What this run proves</h3>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[#c4b0a2]">
          Deterministic scoring computes each burden signal locally. Gemini writes the surface
          explanation after the engine has already ranked the pressure points.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="rounded-[24px] border border-[#5b4338] bg-[#241916] p-5">
          <p className="data-label">Main finding</p>
          <p className="mt-3 text-lg leading-8 text-[#f3e4d8]">{mainFinding}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
            <p className="data-label">System tested</p>
            <p className="mt-2 text-sm font-semibold text-[#fff5ea]">{report.policy.title}</p>
          </div>
          <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
            <p className="data-label">Most affected</p>
            <p className="mt-2 text-sm font-semibold text-[#fff5ea]">
              {topPersonas || "No personas ranked"}
            </p>
          </div>
          <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
            <p className="data-label">Highest-risk step</p>
            <p className="mt-2 text-sm font-semibold text-[#fff5ea]">
              {highestRiskStep
                ? `${highestRiskStep.title} (${highestRiskStep.averageFriction}/100)`
                : "No step risk available"}
            </p>
          </div>
          <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
            <p className="data-label">Top repair</p>
            <p className="mt-2 text-sm font-semibold text-[#fff5ea]">
              {topPriority?.title ?? "No redesign suggestion available"}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
