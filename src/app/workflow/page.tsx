import Link from "next/link";

import { Section } from "@/components/layout/Section";
import { WorkflowTimeline } from "@/components/workflow/WorkflowTimeline";
import { Card } from "@/components/ui/Card";
import { workflowStages } from "@/data/workflowStages";

export default function WorkflowPage() {
  return (
    <Section className="space-y-10 py-16 md:py-20">
      <div className="max-w-4xl space-y-4">
        <p className="section-kicker">AI workflow requirement</p>
        <h1 className="text-5xl font-semibold tracking-[-0.03em] text-[#fff5ea]">
          ORION -&gt; ATLAS -&gt; EVIDENCE -&gt; FORGE -&gt; CODEX -&gt; VERDICT
        </h1>
        <p className="text-sm leading-7 text-[#c4b0a2]">
          LEVIATHAN makes the workflow part of the submission. This page mirrors the root
          documentation and shows where AI helped, where human judgment overruled it, and how the
          deterministic demo protects the build from runtime surprises.
        </p>
      </div>
      <WorkflowTimeline stages={workflowStages} />
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-2xl font-semibold text-[#fff5ea]">Repo artifacts</h2>
          <p className="mt-3 text-sm leading-7 text-[#c4b0a2]">
            The root docs explain the workflow honestly, and the `/workflow` folder adds concise
            artifact summaries for judges who want the short version first.
          </p>
          <div className="mt-4 space-y-2 text-sm text-[#c4b0a2]">
            <Link href="/report" className="block hover:text-[#fff4e8]">
              Open the sample report
            </Link>
            <p className="text-[#9f8d80]">Root repo doc: `AI_WORKFLOW.md`</p>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-2xl font-semibold text-[#fff5ea]">What the workflow proved</h2>
          <p className="mt-3 text-sm leading-7 text-[#c4b0a2]">
            The strongest AI contribution was narrowing the project and pressure-testing it, not
            producing the runtime magic. The live app keeps AI optional so the demo remains legible,
            testable, and stable.
          </p>
        </Card>
      </div>
    </Section>
  );
}
