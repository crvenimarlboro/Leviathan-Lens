import type { WorkflowStage } from "@/types";

import { Card } from "@/components/ui/Card";

interface WorkflowStageCardProps {
  stage: WorkflowStage;
}

export function WorkflowStageCard({ stage }: WorkflowStageCardProps) {
  return (
    <Card className="motion-card h-full p-6">
      <p className="section-kicker">{stage.label}</p>
      <h3 className="mt-3 text-2xl font-semibold text-[#fff5ea]">{stage.title}</h3>
      <p className="mt-2 text-sm text-[#9f8d80]">{stage.role}</p>
      <p className="mt-4 text-sm leading-7 text-[#c4b0a2]">{stage.summary}</p>
      <div className="mt-5 space-y-4 text-sm text-[#c4b0a2]">
        <div>
          <p className="font-semibold text-[#fff5ea]">Inputs</p>
          <p className="mt-2 leading-7">{stage.inputs.join(" / ")}</p>
        </div>
        <div>
          <p className="font-semibold text-[#fff5ea]">Outputs</p>
          <p className="mt-2 leading-7">{stage.outputs.join(" / ")}</p>
        </div>
        <div>
          <p className="font-semibold text-[#fff5ea]">Honest caveat</p>
          <p className="mt-2 leading-7">{stage.caveats.join(" / ")}</p>
        </div>
      </div>
    </Card>
  );
}
