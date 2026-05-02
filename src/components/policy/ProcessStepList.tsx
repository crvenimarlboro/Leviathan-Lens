import type { ProcessStep } from "@/types";

interface ProcessStepListProps {
  steps: ProcessStep[];
  columns?: 1 | 2;
}

export function ProcessStepList({ steps, columns = 1 }: ProcessStepListProps) {
  return (
    <ol className={columns === 2 ? "grid gap-3 md:grid-cols-2" : "space-y-2"}>
      {steps.map((step) => (
        <li key={step.id} className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-3.5">
          <div className="flex items-start gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#55443d] bg-[#221916] text-xs font-semibold text-[#fff5ea]">
              {step.order}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-semibold text-[#fff5ea]">{step.title}</h4>
                <div className="inline-flex rounded-full border border-[#50403a] px-2.5 py-1 text-[11px] text-[#c8b4a7]">
                  {step.actor}
                </div>
              </div>
              <p className="mt-1.5 text-xs leading-6 text-[#c4b0a2]">{step.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
