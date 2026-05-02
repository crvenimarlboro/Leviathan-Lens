export const fallbackAnalysis = {
  executiveSummary:
    "Leviathan Lens shows a policy that sounds reasonable but quietly depends on time, confidence, and insider knowledge. The biggest harms come from evidence ambiguity, the tutor-first detour, and an appeal path that assumes students already understand what was missing.",
  studentChecklist: [
    "Start from the formal office form, not the tutor inbox.",
    "Use the evidence menu to choose the closest proof you can provide now.",
    "If you are late, explain why earlier submission was not possible in one plain sentence.",
    "If you have a support plan, mention it without over-disclosing medical detail.",
  ],
  staffChecklist: [
    "Replace tutor-first wording with a single intake route and role explanation.",
    "Show acceptable evidence examples and acceptable alternatives side by side.",
    "Surface accessibility routing before students have to disclose sensitive detail.",
    "Tell rejected students exactly what was missing or misunderstood.",
  ],
  personaNarratives: {
    "maya-chen":
      "Maya can identify that help exists, but the office names, evidence norms, and appeal wording all assume institutional fluency she does not yet have.",
    "samir-patel":
      "Samir's main problem is time: each extra handoff burns commuting hours and makes the 48-hour rule feel like a trap instead of a support.",
    "elena-morris":
      "Elena is pushed toward repeated disclosure. The policy mentions accessibility, but the route is separate enough that privacy and clarity are still fragile.",
    "jordan-williams":
      "Jordan reads the policy as a one-shot process. Without explicit reassurance, the appeal step looks optional, complex, and easy to miss.",
    "aisha-robinson":
      "Aisha's friction comes from proving a real crisis with paperwork she may not be able to gather in time. The system values documentation over context.",
    "leo-stein":
      "Leo is penalized by process density. The policy expects the right order, the right form, and steady email follow-through without offering a scaffold.",
    "priya-nair":
      "Priya's distress converts flexible clauses into inaccessible work. The system technically allows late evidence, but the wording still assumes executive bandwidth.",
    "tom-hughes":
      "Tom's route depends on understanding what counts as technical failure evidence while already in panic mode. Ambiguity becomes avoidable rejection risk.",
  },
  redesignNarratives: {
    "gather-evidence":
      "Evidence needs an example menu and a fallback explanation path so students are not punished for not knowing the institution's preferred proof format.",
    "contact-tutor":
      "The tutor-first step creates false agency. The policy should explain roles in one sentence and direct students straight into the formal intake route.",
    "appeal-rejection":
      "Appeals are framed like a second exam in institutional language. Show a plain-language template and the exact kinds of missing information that qualify.",
    "wait-decision":
      "A status tracker and reminder language would reduce uncertainty without changing the core decision process.",
    "identify-policy":
      "The opening clauses should explain the human system: what counts, who decides, and when students should skip straight to support.",
    "submit-form":
      "Submission succeeds more often when the form previews the required evidence and reveals accessibility options before the final step.",
  },
  limitations: [
    "The seeded demos use fictional policies, not every real-world human system.",
    "Scores surface likely friction; they do not claim objective truth or legal advice.",
    "Custom pasted policies are parsed into inferred process steps, but the simulator still uses a finite step vocabulary rather than a full legal or policy ontology.",
  ],
};
