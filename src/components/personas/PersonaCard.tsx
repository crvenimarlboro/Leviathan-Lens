import type { Persona, RiskPersonaSummary } from "@/types";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface PersonaCardProps {
  persona: Persona;
  riskSummary?: RiskPersonaSummary;
}

export function PersonaCard({ persona, riskSummary }: PersonaCardProps) {
  return (
    <Card className="motion-card h-full p-0">
      <div className="border-b border-[#3a2f2b] px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="section-kicker">Persona file</p>
            <h3 className="mt-2 text-lg font-semibold text-[#fff5ea]">{persona.name}</h3>
            <p className="mt-1 text-sm text-[#c4b0a2]">{persona.description}</p>
          </div>
          {riskSummary ? (
            <Badge tone={riskSummary.overallFriction >= 70 ? "danger" : "warning"}>
              {riskSummary.overallFriction}/100
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="px-5 py-5">
        <div className="space-y-4 text-sm text-[#c4b0a2]">
          <div>
            <p className="font-semibold text-[#fff5ea]">Constraints</p>
            <p className="mt-2 leading-7">{persona.constraints.join(" / ")}</p>
          </div>
          <div className="surface-rule pt-4">
            <p className="font-semibold text-[#fff5ea]">Needs</p>
            <p className="mt-2 leading-7">{persona.needs.join(" / ")}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
