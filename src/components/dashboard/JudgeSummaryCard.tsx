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
      <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <div>
          <p className="section-kicker">Judge summary</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">What this run proves</h3>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[#c4b0a2]">
          Deterministic scoring computes each burden signal locally; narrative AI only explains what
          those computed scores show.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">System tested</p>
          <p className="mt-2 text-sm font-semibold text-[#fff5ea]">{report.policy.title}</p>
        </div>
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Main finding</p>
          <p className="mt-2 text-sm leading-6 text-[#e4d2c4]">{mainFinding}</p>
        </div>
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Most affected personas</p>
          <p className="mt-2 text-sm font-semibold text-[#fff5ea]">{topPersonas || "No personas ranked"}</p>
        </div>
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Highest-risk step</p>
          <p className="mt-2 text-sm font-semibold text-[#fff5ea]">
            {highestRiskStep
              ? `${highestRiskStep.title} (${highestRiskStep.averageFriction}/100)`
              : "No step risk available"}
          </p>
        </div>
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Top redesign priority</p>
          <p className="mt-2 text-sm font-semibold text-[#fff5ea]">
            {topPriority?.title ?? "No redesign suggestion available"}
          </p>
        </div>
      </div>
    </Card>
  );
}
