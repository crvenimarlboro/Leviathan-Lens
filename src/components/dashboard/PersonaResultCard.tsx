import type { Persona, SimulationResult } from "@/types";

import { FrictionPointCard } from "@/components/dashboard/FrictionPointCard";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface PersonaResultCardProps {
  persona: Persona;
  result: SimulationResult;
}

export function PersonaResultCard({ persona, result }: PersonaResultCardProps) {
  return (
    <Card className="space-y-5 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-xl font-semibold text-[#fff5ea]">{persona.name}</h4>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#c4b0a2]">{result.summary}</p>
        </div>
        <Badge tone={result.scores.overallFriction >= 75 ? "danger" : "warning"}>
          {result.scores.overallFriction}/100
        </Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Hidden knowledge</p>
          <p className="mt-2 text-3xl font-semibold text-[#fff5ea]">
            {result.scores.hiddenKnowledgeBurden}
          </p>
        </div>
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Time pressure</p>
          <p className="mt-2 text-3xl font-semibold text-[#fff5ea]">{result.scores.timeBurden}</p>
        </div>
        <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
          <p className="text-xs tracking-[0.18em] text-[#98857a] uppercase">Exclusion risk</p>
          <p className="mt-2 text-3xl font-semibold text-[#fff5ea]">{result.scores.exclusionRisk}</p>
        </div>
      </div>

      <div className="grid gap-3">
        {result.frictionPoints.slice(0, 2).map((point) => (
          <FrictionPointCard key={point.id} point={point} />
        ))}
      </div>
    </Card>
  );
}
