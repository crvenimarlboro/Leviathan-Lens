import type { Persona, RiskPersonaSummary } from "@/types";

import { PersonaCard } from "@/components/personas/PersonaCard";

interface PersonaGridProps {
  personas: Persona[];
  riskSummaries?: RiskPersonaSummary[];
}

export function PersonaGrid({ personas, riskSummaries }: PersonaGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {personas.map((persona) => (
        <PersonaCard
          key={persona.id}
          persona={persona}
          riskSummary={riskSummaries?.find((summary) => summary.personaId === persona.id)}
        />
      ))}
    </div>
  );
}
