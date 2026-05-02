import type { SystemReport } from "@/types";

interface PrintableReportProps {
  report: SystemReport;
}

export function PrintableReport({ report }: PrintableReportProps) {
  return (
    <article className="print-page overflow-hidden rounded-[32px] border border-[#d6c7b8] bg-[#fffaf3] text-[#1d1715] shadow-[0_28px_80px_rgba(2,6,23,0.24)]">
      <div className="border-b border-[#dccfc1] bg-[linear-gradient(135deg,_#221816_0%,_#3b2620_55%,_#6d3a2b_100%)] px-8 py-10 text-white md:px-12">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#f0d4c5] uppercase">
          Leviathan Lens - System Mirror Report
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight md:text-5xl">
          {report.policy.title}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#f5e8de] md:text-base">
          {report.executiveSummary}
        </p>
        <div className="mt-6 grid gap-4 text-sm text-[#f2e5db] md:grid-cols-3">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#f0d4c5] uppercase">Mode</p>
            <p className="mt-2 font-semibold">
              {report.demoMode ? "Deterministic demo mode" : "AI-assisted enrichment"}
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.16em] text-[#f0d4c5] uppercase">Organization</p>
            <p className="mt-2 font-semibold">{report.policy.organization}</p>
          </div>
          <div>
            <p className="text-xs tracking-[0.16em] text-[#f0d4c5] uppercase">Overall friction</p>
            <p className="mt-2 font-semibold">{report.aggregateScores.overallFriction}/100</p>
          </div>
        </div>
      </div>

      <div className="space-y-10 px-8 py-8 md:px-12 md:py-10">
        <section className="space-y-5">
          <h2 className="text-2xl font-semibold">Score summary</h2>
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {[
              ["Clarity", report.aggregateScores.clarity],
              ["Agency", report.aggregateScores.agency],
            ["Time burden", report.aggregateScores.timeBurden],
            ["Hidden knowledge", report.aggregateScores.hiddenKnowledgeBurden],
            ["Exclusion risk", report.aggregateScores.exclusionRisk],
            ["Overall", report.aggregateScores.overallFriction],
          ].map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-[#ddd1c4] bg-[#f7f0e7] p-4">
                <p className="text-xs tracking-[0.16em] text-[#7f6a5d] uppercase">{label}</p>
                <p className="mt-3 text-3xl font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4 rounded-[28px] border border-[#ddd1c4] bg-[#f7f0e7] p-6">
            <h2 className="text-2xl font-semibold">Highest-risk personas</h2>
            <div className="space-y-3">
              {report.highRiskPersonas.map((persona) => (
                <div
                  key={persona.personaId}
                  className="flex items-center justify-between rounded-2xl border border-[#ddd1c4] bg-[#fffaf3] px-4 py-3"
                >
                  <p className="font-medium">{persona.name}</p>
                  <p className="text-lg font-semibold">{persona.overallFriction}/100</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 rounded-[28px] border border-[#ddd1c4] bg-[#f7f0e7] p-6">
            <h2 className="text-2xl font-semibold">Most harmful steps</h2>
            <div className="space-y-3">
              {report.topRiskSteps.map((step) => (
                <div
                  key={step.stepId}
                  className="rounded-2xl border border-[#ddd1c4] bg-[#fffaf3] px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium">{step.title}</p>
                    <p className="text-lg font-semibold">{step.averageFriction}/100</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#615349]">
                    {step.narrative ??
                      `${step.affectedPersonaIds.length} personas are meaningfully affected at this point in the process.`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-semibold">Redesign priorities</h2>
          <div className="space-y-4">
            {report.redesignSuggestions.map((suggestion, index) => (
              <div
                key={suggestion.id}
                className="rounded-[28px] border border-[#ddd1c4] bg-[#f7f0e7] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-3xl">
                    <p className="text-xs tracking-[0.16em] text-[#7f6a5d] uppercase">
                      Priority {index + 1}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold">{suggestion.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#53473f]">{suggestion.rationale}</p>
                  </div>
                  <div className="rounded-2xl border border-[#ddd1c4] bg-[#fffaf3] px-4 py-3 text-right">
                    <p className="text-xs tracking-[0.16em] text-[#7f6a5d] uppercase">Priority</p>
                    <p className="mt-2 text-3xl font-semibold">{suggestion.priorityScore}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-[#e0c9bf] bg-[#f6e7e1] p-5">
                    <p className="text-sm font-semibold text-[#6f2f25]">Before</p>
                    <p className="mt-3 text-sm leading-7 text-[#53473f]">{suggestion.before}</p>
                  </div>
                  <div className="rounded-2xl border border-[#e4d4b9] bg-[#f8f0df] p-5">
                    <p className="text-sm font-semibold text-[#6c4b12]">After</p>
                    <p className="mt-3 text-sm leading-7 text-[#53473f]">{suggestion.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-[#ddd1c4] bg-[#f7f0e7] p-6">
            <h2 className="text-2xl font-semibold">Student checklist</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#53473f]">
              {report.studentChecklist.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] border border-[#ddd1c4] bg-[#f7f0e7] p-6">
            <h2 className="text-2xl font-semibold">Staff checklist</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#53473f]">
              {report.staffChecklist.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[28px] border border-[#ddd1c4] bg-[#f7f0e7] p-6">
          <h2 className="text-2xl font-semibold">Limitations</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-[#53473f]">
            {report.limitations.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
