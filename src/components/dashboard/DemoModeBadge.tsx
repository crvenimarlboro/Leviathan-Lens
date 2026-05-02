import { Badge } from "@/components/ui/Badge";
import type { SystemReport } from "@/types";

interface DemoModeBadgeProps {
  report: SystemReport;
  isEnriching?: boolean;
}

export function DemoModeBadge({ report, isEnriching = false }: DemoModeBadgeProps) {
  if (isEnriching) {
    return <Badge tone="warning">AI enrichment running...</Badge>;
  }

  if (report.demoMode) {
    return <Badge tone="success">Demo mode: deterministic fallback active</Badge>;
  }

  if (report.aiNarrativeComplete && report.aiProvider === "gemini") {
    return <Badge tone="success">Scores computed locally · Narrative AI-assisted</Badge>;
  }

  return <Badge tone="success">Deterministic scores + AI-assisted narrative</Badge>;
}
