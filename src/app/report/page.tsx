"use client";

import { useState } from "react";

import { PrintableReport } from "@/components/dashboard/PrintableReport";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { personas } from "@/data/personas";
import { samplePolicies } from "@/data/samplePolicies";
import { generateSystemReport } from "@/lib/simulation";
import type { SystemReport } from "@/types";

const defaultReport = generateSystemReport(samplePolicies[0], personas, true);

export default function ReportPage() {
  const [report] = useState<SystemReport>(() => {
    if (typeof window === "undefined") {
      return defaultReport;
    }

    const stored = window.sessionStorage.getItem("leviathan-lens-report");
    if (!stored) {
      return defaultReport;
    }

    try {
      return JSON.parse(stored) as SystemReport;
    } catch {
      return defaultReport;
    }
  });

  return (
    <Section className="print-shell space-y-8 py-10 md:py-16">
      <div className="print-toolbar flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <p className="section-kicker">Printable report</p>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#fff5ea] md:text-5xl">
            Clean report layout for screenshots, print, and final submission.
          </h1>
          <p className="text-sm leading-7 text-[#c4b0a2]">
            This view is optimized for printing and presentation capture. If you opened it from the
            dashboard, it will use the latest simulated report stored in the browser.
          </p>
        </div>
        <Button onClick={() => window.print()}>Print or Save PDF</Button>
      </div>
      <PrintableReport report={report} />
    </Section>
  );
}
