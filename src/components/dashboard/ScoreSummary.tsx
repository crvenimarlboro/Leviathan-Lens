import type { SystemReport } from "@/types";

import { Card } from "@/components/ui/Card";
import { Meter } from "@/components/ui/Meter";

interface ScoreSummaryProps {
  report: SystemReport;
}

export function ScoreSummary({ report }: ScoreSummaryProps) {
  const { aggregateScores } = report;

  return (
    <Card className="space-y-6 p-6 md:p-7">
      <div className="grid gap-5 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-end">
        <div>
          <p className="section-kicker">System readout</p>
          <p className="mt-3 text-sm leading-7 text-[#c4b0a2]">Overall friction</p>
          <p className="mt-2 text-6xl font-semibold tracking-[-0.05em] text-[#fff5ea]">
            {aggregateScores.overallFriction}
          </p>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[#c4b0a2]">
          The score is a combined read on clarity, agency, time burden, hidden knowledge burden,
          and exclusion risk across all personas moving through the same process.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Meter label="Clarity" value={aggregateScores.clarity} />
        <Meter label="Agency" value={aggregateScores.agency} />
        <Meter label="Time burden" value={aggregateScores.timeBurden} />
        <Meter label="Hidden knowledge" value={aggregateScores.hiddenKnowledgeBurden} />
        <Meter label="Exclusion risk" value={aggregateScores.exclusionRisk} />
      </div>
    </Card>
  );
}
