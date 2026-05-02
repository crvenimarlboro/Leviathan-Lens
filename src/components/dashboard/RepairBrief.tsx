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
          suggestions.slice(0, 5).map((suggestion) => (
            <div
              key={suggestion.id}
              className="grid gap-3 rounded-[20px] border border-[#3a2f2b] bg-[#181413] px-4 py-4 lg:grid-cols-3"
            >
              <div>
                <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">
                  Current system flaw
                </p>
                <p className="mt-2 text-sm leading-6 text-[#c4b0a2]">{suggestion.before}</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Redesign action</p>
                <p className="mt-2 text-sm font-semibold text-[#fff5ea]">{suggestion.title}</p>
                <p className="mt-2 text-sm leading-6 text-[#e4d2c4]">{suggestion.after}</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Expected effect</p>
                <p className="mt-2 text-sm leading-6 text-[#c4b0a2]">{suggestion.rationale}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
