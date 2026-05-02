import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface HeroProps {
  onRunDemo(): void;
}

const principles = [
  {
    label: "Input",
    value: "Any policy, process, or decision route with real constraints.",
  },
  {
    label: "Method",
    value: "Deterministic burden scoring plus AI-written narrative explanation.",
  },
  {
    label: "Output",
    value: "Persona outcomes, friction trail, and a visible repair brief.",
  },
];

export function Hero({ onRunDemo }: HeroProps) {
  return (
    <div className="border-b border-[#2f2522]">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 md:px-8 lg:grid-cols-[minmax(0,1fr)_25rem] xl:px-10 xl:py-18">
        <div className="motion-fade-up space-y-10">
          <div className="space-y-6">
            <p className="section-kicker">Policy stress test for human systems</p>
            <h1 className="section-title max-w-5xl text-[3rem] font-semibold leading-[0.95] tracking-[-0.055em] text-[#fff5ea] md:text-[5rem]">
              A policy can sound fair and still break people in practice.
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-[#c7b3a4]">
              Leviathan Lens turns policy text into a process map, runs fixed personas through the
              same route, scores the burden locally, and lets Gemini write the visible explanation
              on top. The result is a fast, judge-friendly way to show where a human system fails.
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

          <div className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="rounded-[28px] border border-[#3a2f2b] bg-[#181413]/86 p-6">
              <div className="grid gap-4 md:grid-cols-3">
                {principles.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <p className="section-kicker">{item.label}</p>
                    <p className="text-base font-semibold leading-7 text-[#fff5ea]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[28px] border border-[#5d463d] bg-[#201614] p-6">
              <p className="section-kicker">Why it lands fast</p>
              <ul className="mt-4 space-y-4 text-sm leading-7 text-[#d8c3b4]">
                <li>One-click sample systems already in the repo.</li>
                <li>Scores do not depend on live AI or hidden prompts.</li>
                <li>Every run ends in persona evidence and repair priorities.</li>
              </ul>
            </div>
          </div>
        </div>

        <Card className="motion-fade-up motion-delay-2 h-fit space-y-5 p-6" tone="dark">
          <div className="space-y-3">
            <p className="section-kicker">3-minute demo path</p>
            <h2 className="section-title text-2xl font-semibold text-[#fff5ea]">
              One policy, eight personas, one visible repair brief
            </h2>
            <p className="text-sm leading-7 text-[#c7b3a4]">
              Use the opaque course-extension policy first, then flip to the better system to show
              how design decisions change burden.
            </p>
          </div>

          <div className="space-y-3">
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
          <div className="rounded-[20px] border border-[#3a2f2b] bg-[#181413] p-4">
            <p className="data-label">Submission fit</p>
            <p className="mt-3 text-sm leading-7 text-[#cbb8aa]">
              The app is not a generic chatbot. It shows a visible AI workflow and keeps the main
              scoring path deterministic, inspectable, and demo-safe.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
