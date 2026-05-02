import type { Persona, SystemReport } from "@/types";

import { DemoModeBadge } from "@/components/dashboard/DemoModeBadge";
import { FrictionMap } from "@/components/dashboard/FrictionMap";
import { JudgeSummaryCard } from "@/components/dashboard/JudgeSummaryCard";
import { NotChatbotCard } from "@/components/dashboard/NotChatbotCard";
import { PersonaImpactSnapshot } from "@/components/dashboard/PersonaImpactSnapshot";
import { PersonaResultCard } from "@/components/dashboard/PersonaResultCard";
import { RepairBrief } from "@/components/dashboard/RepairBrief";
import { RedesignPanel } from "@/components/dashboard/RedesignPanel";
import { ReportPreview } from "@/components/dashboard/ReportPreview";
import { ScoreSummary } from "@/components/dashboard/ScoreSummary";
import { Card } from "@/components/ui/Card";

interface SimulationDashboardProps {
  report: SystemReport;
  personas: Persona[];
  markdown: string;
  isEnriching?: boolean;
}

export function SimulationDashboard({
  report,
  personas,
  markdown,
  isEnriching = false,
}: SimulationDashboardProps) {
  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
        <div>
          <p className="section-kicker">Simulation output</p>
          <h2 className="mt-2 max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-[#fff5ea]">
            The policy works on paper, not equally in practice.
          </h2>
        </div>
        <div className="lg:justify-self-end">
          <DemoModeBadge isEnriching={isEnriching} report={report} />
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <ScoreSummary report={report} />
        <JudgeSummaryCard report={report} />
      </div>

      <FrictionMap report={report} />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <PersonaImpactSnapshot personas={personas} results={report.results} />
        <NotChatbotCard />
      </div>

      <Card className="space-y-6 p-6 md:p-8">
        <div className="grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div>
            <p className="section-kicker">Persona outcomes</p>
            <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">Who absorbs the friction</h3>
          </div>
          <p className="max-w-3xl text-sm leading-7 text-[#c4b0a2]">
            These are written like dossier summaries rather than feature cards. Each row shows what
            breaks first for a person, where the burden spikes, and which policy phrase is doing the damage.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {report.results.map((result) => {
            const persona = personas.find((entry) => entry.id === result.personaId);
            if (!persona) return null;
            return <PersonaResultCard key={result.id} persona={persona} result={result} />;
          })}
        </div>
      </Card>

      <RepairBrief suggestions={report.redesignSuggestions} />

      <section className="space-y-5" id="report">
        <div>
          <p className="section-kicker">Redesign priorities</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">What to change first</h3>
        </div>
        <RedesignPanel suggestions={report.redesignSuggestions} personas={personas} />
      </section>
      <ReportPreview markdown={markdown} report={report} />
    </div>
  );
}
