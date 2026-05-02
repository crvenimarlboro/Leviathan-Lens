import type { SystemReport } from "@/types";

import { Card } from "@/components/ui/Card";
import { Meter } from "@/components/ui/Meter";
import { scoreToLabel } from "@/lib/utils";

interface ScoreSummaryProps {
  report: SystemReport;
}

export function ScoreSummary({ report }: ScoreSummaryProps) {
  const { aggregateScores } = report;
  const riskLabel = scoreToLabel(aggregateScores.overallFriction);

  return (
    <Card className="space-y-8 p-6 md:p-7">
      <div className="grid gap-8 xl:grid-cols-[18rem_minmax(0,1fr)] xl:items-start">
        <div className="rounded-[24px] border border-[#463731] bg-[#181413] p-5">
          <p className="section-kicker">System readout</p>
          <p className="mt-4 text-sm leading-7 text-[#c4b0a2]">Overall friction</p>
          <p className="mt-2 text-6xl font-semibold tracking-[-0.05em] text-[#fff5ea]">
            {aggregateScores.overallFriction}
          </p>
          <p className="mt-3 text-sm font-semibold text-[#e7c0aa]">{riskLabel} burden profile</p>
          <p className="mt-5 text-sm leading-7 text-[#bda99a]">
            One score for how punishing the full route becomes once the same rule meets different
            human constraints.
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Meter
              label="Clarity"
              value={aggregateScores.clarity}
              caption="How understandable the route is without extra translation."
            />
            <Meter
              label="Agency"
              value={aggregateScores.agency}
              caption="How much control the person has over success or failure."
            />
            <Meter
              label="Time burden"
              value={aggregateScores.timeBurden}
              caption="How much waiting, deadline compression, and scheduling pressure appears."
            />
            <Meter
              label="Hidden knowledge"
              value={aggregateScores.hiddenKnowledgeBurden}
              caption="How much insider knowledge the policy quietly assumes."
            />
          </div>
          <div className="rounded-[24px] border border-[#463731] bg-[#181413] p-5">
            <Meter
              label="Exclusion risk"
              value={aggregateScores.exclusionRisk}
              caption="How likely the route is to fail people with fewer buffers, less language confidence, or less institutional literacy."
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
