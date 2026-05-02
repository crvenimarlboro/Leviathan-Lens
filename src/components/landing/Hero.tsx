import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface HeroProps {
  onRunDemo(): void;
}

const principles = [
  {
    label: "What it does",
    value: "Turns policy text into a human-system stress test.",
  },
  {
    label: "What stays fixed",
    value: "Scores are computed locally; the narrative layer is AI-assisted.",
  },
  {
    label: "What judges see",
    value: "Persona outcomes, friction trail, and repair priorities in one pass.",
  },
];

export function Hero({ onRunDemo }: HeroProps) {
  return (
    <div className="border-b border-[#2f2522]">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 md:px-8 lg:grid-cols-[minmax(0,1fr)_24rem] xl:px-10 xl:py-20">
        <div className="motion-fade-up space-y-8">
          <div className="space-y-5">
            <p className="section-kicker">Policy stress test for human systems</p>
            <h1 className="max-w-5xl text-[3rem] font-semibold leading-[0.96] tracking-[-0.05em] text-[#fff5ea] md:text-[4.8rem]">
              A policy can sound fair and still break people in practice.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[#c7b3a4]">
              Leviathan Lens maps the process, measures hidden burden, and turns the result into a
              clear report judges can read quickly without depending on a fragile live AI workflow.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={onRunDemo}>
              Run the live case
            </Button>
            <Link href="/workflow">
              <Button size="lg" variant="secondary">
                View AI workflow
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item.label}
                className="motion-card rounded-[24px] border border-[#3a2f2b] bg-[#171312]/88 p-5"
              >
                <p className="section-kicker">{item.label}</p>
                <p className="mt-3 text-lg font-semibold leading-7 text-[#fff5ea]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="motion-fade-up motion-delay-2 h-fit space-y-5 p-6" tone="dark">
          <div>
            <p className="section-kicker">3-minute demo path</p>
            <h2 className="mt-3 text-2xl font-semibold text-[#fff5ea]">
              One policy, eight personas, one visible repair brief
            </h2>
          </div>

          <div className="space-y-4">
            {[
              "Load a sample policy or paste your own.",
              "Run the same process through unequal human constraints.",
              "Inspect the friction trail and persona outcomes.",
              "Export the report and walk the redesign priorities.",
            ].map((item, index) => (
              <div key={item} className="flex gap-4 rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#5b4338] text-sm font-semibold text-[#fff5ea]">
                  {index + 1}
                </div>
                <p className="text-sm leading-7 text-[#cbb8aa]">{item}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
