import type { WorkflowStage } from "@/types";

import { WorkflowStageCard } from "@/components/workflow/WorkflowStageCard";

interface WorkflowTimelineProps {
  stages: WorkflowStage[];
}

export function WorkflowTimeline({ stages }: WorkflowTimelineProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
      {stages.map((stage) => (
        <WorkflowStageCard key={stage.id} stage={stage} />
      ))}
    </div>
  );
}
