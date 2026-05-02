import { personas } from "@/data/personas";
import { samplePolicies } from "@/data/samplePolicies";
import { generateMarkdownReport } from "@/lib/report";
import { generateSystemReport } from "@/lib/simulation";

export async function GET() {
  const report = generateSystemReport(samplePolicies[0], personas, true);
  return new Response(generateMarkdownReport(report), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="leviathan-lens-report.md"',
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { markdown?: string };
    const markdown =
      body.markdown ?? generateMarkdownReport(generateSystemReport(samplePolicies[0], personas, true));

    return new Response(markdown, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Disposition": 'attachment; filename="leviathan-lens-report.md"',
      },
    });
  } catch {
    return GET();
  }
}
