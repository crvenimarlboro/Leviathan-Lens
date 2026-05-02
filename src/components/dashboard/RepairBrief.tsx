import type { RedesignSuggestion } from "@/types";

import { Card } from "@/components/ui/Card";

interface RepairBriefProps {
  suggestions: RedesignSuggestion[];
}

export function RepairBrief({ suggestions }: RepairBriefProps) {
  return (
    <Card className="space-y-5 p-6 md:p-7">
      <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <div>
          <p className="section-kicker">Visible Repair Brief</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">What to fix next</h3>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[#c4b0a2]">
          Fast redesign view for demo judges: current flaw, concrete repair action, and the expected
          effect on burden.
        </p>
      </div>

      <div className="space-y-3">
        {suggestions.length === 0 ? (
          <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] px-4 py-4">
            <p className="text-sm leading-7 text-[#c4b0a2]">
              No redesign suggestions were generated for this run.
            </p>
          </div>
        ) : (
          suggestions.slice(0, 5).map((suggestion, index) => (
            <div
              key={suggestion.id}
              className="grid gap-4 rounded-[20px] border border-[#3a2f2b] bg-[#181413] px-4 py-4 lg:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]"
            >
              <div className="grid h-10 w-10 place-items-center rounded-full border border-[#58453e] bg-[#221916] text-sm font-semibold text-[#fff5ea]">
                {index + 1}
              </div>
              <div>
                <p className="data-label">Current system flaw</p>
                <p className="mt-2 text-sm leading-6 text-[#c4b0a2]">{suggestion.before}</p>
              </div>
              <div>
                <p className="data-label">Redesign action</p>
                <p className="mt-2 text-sm font-semibold text-[#fff5ea]">{suggestion.title}</p>
                <p className="mt-2 text-sm leading-6 text-[#e4d2c4]">{suggestion.after}</p>
              </div>
              <div>
                <p className="data-label">Expected effect</p>
                <p className="mt-2 text-sm leading-6 text-[#c4b0a2]">{suggestion.rationale}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
