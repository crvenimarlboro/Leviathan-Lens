import { personas } from "@/data/personas";
import { samplePolicies } from "@/data/samplePolicies";
import { analyzeReport } from "@/lib/ai";
import { generateSystemReport } from "@/lib/simulation";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as
      | { report?: ReturnType<typeof generateSystemReport> }
      | null;
    const report = body?.report ?? generateSystemReport(samplePolicies[0], personas, true);
    const analysis = await analyzeReport(report);
    return Response.json(analysis);
  } catch {
    return Response.json(await analyzeReport(generateSystemReport(samplePolicies[0], personas, true)));
  }
}
