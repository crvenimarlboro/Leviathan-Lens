import type { Persona, RedesignSuggestion } from "@/types";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface RedesignPanelProps {
  suggestions: RedesignSuggestion[];
  personas: Persona[];
}

export function RedesignPanel({ suggestions, personas }: RedesignPanelProps) {
  return (
    <div className="grid gap-4">
      {suggestions.map((suggestion, index) => (
        <Card key={suggestion.id} className="space-y-5 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <p className="section-kicker">Priority {index + 1}</p>
              <h4 className="mt-2 text-2xl font-semibold text-[#fff5ea]">{suggestion.title}</h4>
              <p className="mt-3 text-sm leading-7 text-[#c4b0a2]">{suggestion.rationale}</p>
            </div>
            <div className="rounded-[20px] border border-[#453631] bg-[#151211] px-4 py-3 text-right">
              <p className="text-xs text-[#978478]">Priority score</p>
              <p className="mt-2 text-3xl font-semibold text-[#fff5ea]">{suggestion.priorityScore}</p>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_1fr_0.85fr]">
            <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-5">
              <p className="text-sm font-semibold text-[#fff5ea]">Before</p>
              <p className="mt-3 text-sm leading-7 text-[#cab7a9]">{suggestion.before}</p>
            </div>
            <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-5">
              <p className="text-sm font-semibold text-[#fff5ea]">After</p>
              <p className="mt-3 text-sm leading-7 text-[#e4d2c4]">{suggestion.after}</p>
            </div>
            <div className="space-y-3 rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-5">
              <p className="text-sm font-semibold text-[#fff5ea]">Affected personas</p>
              <div className="flex flex-wrap gap-2">
                {suggestion.affectedPersonaIds.map((personaId) => {
                  const persona = personas.find((entry) => entry.id === personaId);
                  return (
                    <Badge key={personaId} tone="neutral">
                      {persona?.name.split(" ")[0] ?? personaId}
                    </Badge>
                  );
                })}
              </div>
              <p className="text-xs text-[#978478]">
                Effort: {suggestion.effort} / Impact: {suggestion.impact}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
