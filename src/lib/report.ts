import { formatDateTime, scoreToLabel } from "@/lib/utils";
import type { SystemReport } from "@/types";

export function generateMarkdownReport(report: SystemReport) {
  const personaLines = report.results
    .map((result) => {
      const persona = report.personas.find((entry) => entry.id === result.personaId);
      return `- **${persona?.name ?? result.personaId}**: ${result.scores.overallFriction}/100 overall friction (${scoreToLabel(result.scores.overallFriction)})\n  ${result.summary}`;
    })
    .join("\n");

  const redesignLines = report.redesignSuggestions
    .map(
      (suggestion, index) =>
        `### ${index + 1}. ${suggestion.title}\n- Priority: ${suggestion.priorityScore}/100\n- Affected personas: ${suggestion.affectedPersonaIds.length}\n- Before: ${suggestion.before}\n- After: ${suggestion.after}\n- Why it matters: ${suggestion.rationale}`,
    )
    .join("\n\n");

  const topStepLines = report.topRiskSteps
    .map(
      (step) =>
        `- **${step.title}**: ${step.averageFriction}/100 average friction across ${Math.max(step.affectedPersonaIds.length, 1)} affected personas${step.narrative ? `\n  ${step.narrative}` : ""}`,
    )
    .join("\n");

  return `# Leviathan Lens - System Mirror Report

Generated: ${formatDateTime(report.generatedAt)}
Policy: ${report.policy.title}
Mode: ${report.demoMode ? "Demo mode: deterministic fallback active" : "AI-assisted enrichment"}

## Executive summary

${report.executiveSummary}

## Aggregate scores

- Clarity friction: ${report.aggregateScores.clarity}/100
- Agency friction: ${report.aggregateScores.agency}/100
- Time burden: ${report.aggregateScores.timeBurden}/100
- Hidden knowledge burden: ${report.aggregateScores.hiddenKnowledgeBurden}/100
- Exclusion risk: ${report.aggregateScores.exclusionRisk}/100
- Overall friction: ${report.aggregateScores.overallFriction}/100

## Highest-risk personas

${personaLines}

## Most harmful steps

${topStepLines}

## Redesign priorities

${redesignLines}

## Student-facing checklist

${report.studentChecklist.map((item) => `- ${item}`).join("\n")}

## Staff-side checklist

${report.staffChecklist.map((item) => `- ${item}`).join("\n")}

## Limitations

${report.limitations.map((item) => `- ${item}`).join("\n")}
`;
}
