import type { ChangeEvent } from "react";

import type { PolicyInput } from "@/types";

import { ProcessStepList } from "@/components/policy/ProcessStepList";
import { SamplePolicySelector } from "@/components/policy/SamplePolicySelector";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface PolicyInputPanelProps {
  policy: PolicyInput;
  samples: PolicyInput[];
  selectedPolicyId: string;
  onSampleSelect(policy: PolicyInput): void;
  onPolicyTextChange(value: string): void;
  onRunSimulation(): void;
  isRunning: boolean;
}

export function PolicyInputPanel({
  policy,
  samples,
  selectedPolicyId,
  onSampleSelect,
  onPolicyTextChange,
  onRunSimulation,
  isRunning,
}: PolicyInputPanelProps) {
  const lineCount = policy.rawText.split("\n").length;
  const textareaRows = Math.min(22, Math.max(16, lineCount + 1));

  return (
    <div className="grid gap-6 xl:grid-cols-[18rem_minmax(0,1fr)]">
      <div>
        <SamplePolicySelector
          samples={samples}
          selectedPolicyId={selectedPolicyId}
          onSelect={onSampleSelect}
        />
      </div>

      <Card className="space-y-6 p-6 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <p className="section-kicker">Policy under test</p>
            <h3 className="section-title max-w-3xl text-3xl font-semibold leading-tight text-[#fff5ea]">
              {policy.title}
            </h3>
            <p className="max-w-3xl text-sm leading-7 text-[#c6b2a5]">
              Paste a real policy or use the seeded samples. The process map updates locally first,
              then the simulation route sends the scored structure to Gemini for the visible
              explanation layer.
            </p>
          </div>
          <Badge tone="warning">Deterministic core / AI narrative</Badge>
        </div>

        <div className="space-y-5">
          <div className="grid gap-3 rounded-[22px] border border-[#3a2f2b] bg-[#181413] px-4 py-3 text-xs tracking-[0.16em] text-[#9a8679] uppercase md:grid-cols-4">
            <span>{policy.processSteps.length} inferred steps</span>
            <span>{lineCount} lines of policy text</span>
            <span>{policy.systemType} system</span>
            <span>{policy.stepInferenceMode} route parsing</span>
          </div>
          <textarea
            rows={textareaRows}
            className="editor-surface w-full resize-y rounded-[26px] border border-[#463731] px-5 py-5 font-mono text-sm leading-7 text-[#f3e7dc] outline-none ring-0 placeholder:text-[#8d7b70]"
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onPolicyTextChange(event.target.value)}
            value={policy.rawText}
          />
        </div>

        <div className="space-y-4 border-t border-[#3a2f2b] pt-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Process map</p>
              <h3 className="mt-2 text-lg font-semibold text-[#fff5ea]">
                What the policy asks someone to do
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#9d8a7f]">
              The map below is the route the user actually experiences. If the policy hides timing,
              evidence, appeals, or support, that burden shows up here before the simulation even runs.
            </p>
          </div>
          <ProcessStepList steps={policy.processSteps} columns={2} />
        </div>

        <div className="flex justify-end border-t border-[#3a2f2b] pt-5">
          <Button onClick={onRunSimulation} size="lg" disabled={isRunning}>
            {isRunning ? "Stress-testing..." : "Stress-test this system"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
