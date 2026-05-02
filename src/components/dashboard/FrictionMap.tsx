import type { SystemReport } from "@/types";

import { Card } from "@/components/ui/Card";
import { formatScoreTone } from "@/lib/utils";

interface FrictionMapProps {
  report: SystemReport;
}

export function FrictionMap({ report }: FrictionMapProps) {
  const stepLookup = new Map(report.topRiskSteps.map((step) => [step.stepId, step]));
  const highestStepId = report.topRiskSteps[0]?.stepId;

  return (
    <Card className="space-y-6 p-6 md:p-7">
      <div className="grid gap-5 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div>
          <p className="section-kicker">Friction trail</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">
            Where the process gets punishing
          </h3>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[#c4b0a2]">
          This is the ordered route through the policy, not a generic category view. It helps
          explain whether burden comes from proof, waiting, routing, or appeals.
        </p>
      </div>

      <div className="space-y-3">
        {report.policy.processSteps.map((step) => {
          const insight = stepLookup.get(step.id);
          const averageFriction = insight?.averageFriction ?? 35;
          const tone = formatScoreTone(averageFriction);
          const narrative = insight?.narrative ?? step.description;

          return (
            <div
              key={step.id}
              className={`grid gap-4 rounded-[24px] border px-5 py-5 lg:grid-cols-[4rem_minmax(0,1fr)_9rem] ${
                tone === "critical"
                  ? "border-[#7b453f] bg-[#241614]"
                  : tone === "high"
                    ? "border-[#6d5030] bg-[#201814]"
                    : "border-[#3a2f2b] bg-[#181413]"
              }`}
            >
              <div>
                <p className="text-xs tracking-[0.18em] text-[#978478] uppercase">Step</p>
                <p className="mt-2 text-3xl font-semibold text-[#fff5ea]">{step.order}</p>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h4 className="text-lg font-semibold text-[#fff5ea]">{step.title}</h4>
                  <span className="rounded-full border border-[#50403a] px-3 py-1 text-xs text-[#c8b4a7]">
                    {step.actor}
                  </span>
                </div>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-[#cab7a9]">{narrative}</p>
              </div>

              <div className="lg:text-right">
                <p className="text-xs tracking-[0.18em] text-[#978478] uppercase">
                  Avg. friction
                </p>
                <p className="mt-2 text-3xl font-semibold text-[#fff5ea]">{averageFriction}</p>
                <p className="mt-2 text-xs leading-6 text-[#978478]">
                  {(() => {
                    const affectedCount = insight?.affectedPersonaIds.length ?? 0;
                    if (affectedCount === 0) {
                      return "Not a primary hotspot";
                    }
                    if (step.id === highestStepId) {
                      return `Most stressful step for ${affectedCount} personas`;
                    }
                    return `Primary burden for ${affectedCount} personas`;
                  })()}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
