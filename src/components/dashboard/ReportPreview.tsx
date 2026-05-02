"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { SystemReport } from "@/types";

interface ReportPreviewProps {
  markdown: string;
  report: SystemReport;
}

export function ReportPreview({ markdown, report }: ReportPreviewProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  async function handleDownload() {
    const response = await fetch("/api/export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ markdown }),
    });

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "leviathan-lens-report.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  function handlePrintLayout() {
    sessionStorage.setItem("leviathan-lens-report", JSON.stringify(report));
    window.open("/report", "_blank", "noopener,noreferrer");
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="grid gap-0 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="border-b border-[#3a2f2b] px-5 py-6 xl:border-r xl:border-b-0">
          <p className="section-kicker">System Mirror Report</p>
          <h3 className="mt-3 text-2xl font-semibold text-[#fff5ea]">
            Export the judge-facing report
          </h3>
          <pre className="mt-6 max-h-[460px] overflow-auto rounded-[24px] border border-[#473933] bg-[#141111] p-5 text-sm leading-7 text-[#f1e4d8]">
            {markdown}
          </pre>
        </div>

        <div className="space-y-5 px-5 py-6">
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleCopy}>
              {copied ? "Copied" : "Copy report"}
            </Button>
            <Button variant="secondary" onClick={handlePrintLayout}>
              Print layout
            </Button>
            <Button onClick={handleDownload}>Download Markdown</Button>
          </div>

          <div className="rounded-[24px] border border-[#3a2f2b] bg-[#181413] p-5">
            <p className="data-label">Export contains</p>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-[#c4b0a2]">
              <li>Overall friction and burden breakdown</li>
              <li>Top risk personas and policy steps</li>
              <li>AI-written summary plus repair priorities</li>
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#3a2f2b] bg-[#181413] p-5">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-[#fff5ea]">Student checklist</h4>
              <Badge tone="success">Immediate</Badge>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#c4b0a2]">
              {report.studentChecklist.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#3a2f2b] bg-[#181413] p-5">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-[#fff5ea]">Staff checklist</h4>
              <Badge tone="warning">Redesign</Badge>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#c4b0a2]">
              {report.staffChecklist.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Card>
  );
}
