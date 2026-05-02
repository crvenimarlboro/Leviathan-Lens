import type { PolicyInput } from "@/types";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface SamplePolicySelectorProps {
  samples: PolicyInput[];
  selectedPolicyId: string;
  onSelect(policy: PolicyInput): void;
}

export function SamplePolicySelector({
  samples,
  selectedPolicyId,
  onSelect,
}: SamplePolicySelectorProps) {
  return (
    <Card className="sticky top-24 space-y-4 p-4">
      <div className="space-y-2">
        <p className="section-kicker">Sample systems</p>
        <h3 className="text-lg font-semibold text-[#fff5ea]">Choose a ready-to-demo process</h3>
        <p className="text-sm leading-6 text-[#c8b4a6]">
          Start with the opaque route, then switch to the repaired version so judges can see the
          contrast immediately.
        </p>
      </div>
      {samples.map((sample) => (
        <button
          key={sample.id}
          className={`w-full rounded-[22px] border p-4 text-left transition-colors ${
            sample.id === selectedPolicyId
              ? "border-[#8f5842] bg-[#2a1b18]"
              : "border-[#3a2f2b] bg-[#181413] hover:bg-[#201918]"
          }`}
          onClick={() => onSelect(sample)}
          type="button"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-semibold text-[#fff5ea]">{sample.title}</p>
            <span className="text-xs tracking-[0.18em] text-[#a78978] uppercase">
              {sample.systemType}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-[#c8b4a6]">
            {sample.id === "northbridge-coursework-extension-opaque"
              ? "Short, vague, high-friction route with hidden offices, unclear late handling, and no clear support path."
              : "Structured low-friction route with clear eligibility, fallback channels, evidence menu, support, appeal, and emergency path."}
          </p>
        </button>
      ))}
      <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
        <p className="data-label">What to paste</p>
        <p className="mt-2 text-sm leading-6 text-[#c8b4a6]">
          Policies work best when they include eligibility, timing, evidence, routing, review,
          support, and appeal language.
        </p>
      </div>
      <Button className="w-full" variant="secondary" onClick={() => onSelect(samples[0])}>
        Reset to opaque demo start
      </Button>
    </Card>
  );
}
