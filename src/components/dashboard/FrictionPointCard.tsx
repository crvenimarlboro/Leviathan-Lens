import type { FrictionPoint } from "@/types";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface FrictionPointCardProps {
  point: FrictionPoint;
}

export function FrictionPointCard({ point }: FrictionPointCardProps) {
  return (
    <Card className="space-y-3 rounded-[24px] border-[#3d312c] p-4">
      <div className="flex items-start justify-between gap-3">
        <h5 className="text-sm font-semibold text-[#fff5ea]">{point.title}</h5>
        <Badge tone={point.score >= 75 ? "danger" : "warning"}>{point.score}</Badge>
      </div>
      <p className="text-sm leading-7 text-[#c4b0a2]">{point.explanation}</p>
      <p className="text-xs leading-6 text-[#978478]">{point.evidenceFromPolicy}</p>
    </Card>
  );
}
