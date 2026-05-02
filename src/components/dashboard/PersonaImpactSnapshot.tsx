import type { Persona, SimulationResult } from "@/types";

import { Card } from "@/components/ui/Card";

interface PersonaImpactSnapshotProps {
  personas: Persona[];
  results: SimulationResult[];
}

type BurdenRow = {
  label: string;
  score: number;
};

function getTopBurden(result: SimulationResult): BurdenRow {
  const burdens: BurdenRow[] = [
    { label: "Clarity friction", score: result.scores.clarity },
    { label: "Agency friction", score: result.scores.agency },
    { label: "Time burden", score: result.scores.timeBurden },
    { label: "Hidden knowledge burden", score: result.scores.hiddenKnowledgeBurden },
    { label: "Exclusion risk", score: result.scores.exclusionRisk },
  ];

  return burdens.sort((left, right) => right.score - left.score)[0];
}

function getOneLineReason(summary: string) {
  const firstSentence = summary.split(". ")[0]?.trim();
  if (!firstSentence) {
    return "Friction concentrates in a single high-risk step.";
  }

  return firstSentence.endsWith(".") ? firstSentence : `${firstSentence}.`;
}

export function PersonaImpactSnapshot({ personas, results }: PersonaImpactSnapshotProps) {
  const ranked = [...results].sort(
    (left, right) => right.scores.overallFriction - left.scores.overallFriction,
  );

  return (
    <Card className="space-y-5 p-6 md:p-7">
      <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div>
          <p className="section-kicker">Persona impact snapshot</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">Who gets hit first</h3>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[#c4b0a2]">
          Quick read before the full cards: each persona, their strongest burden type, and why that
          burden spikes in this policy flow.
        </p>
      </div>

      <div className="hidden grid-cols-[12rem_13rem_5rem_minmax(0,1fr)] gap-3 px-4 text-xs tracking-[0.18em] text-[#98857a] uppercase lg:grid">
        <p>Persona</p>
        <p>Main burden</p>
        <p>Score</p>
        <p>Why</p>
      </div>

      <div className="space-y-3">
        {ranked.map((result) => {
          const persona = personas.find((entry) => entry.id === result.personaId);
          const topBurden = getTopBurden(result);
          return (
            <div
              key={result.id}
              className="grid gap-3 rounded-[20px] border border-[#3a2f2b] bg-[#181413] px-4 py-4 lg:grid-cols-[12rem_13rem_5rem_minmax(0,1fr)] lg:items-center"
            >
              <p className="text-sm font-semibold text-[#fff5ea]">{persona?.name ?? result.personaId}</p>
              <p className="text-sm text-[#e4d2c4]">{topBurden.label}</p>
              <p className="text-sm font-semibold text-[#fff5ea]">{topBurden.score}</p>
              <p className="text-sm leading-6 text-[#c4b0a2]">{getOneLineReason(result.summary)}</p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
