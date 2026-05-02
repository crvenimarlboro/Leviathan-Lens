import Link from "next/link";

import { Section } from "@/components/layout/Section";

export function Footer() {
  return (
    <footer className="border-t border-[#332925] bg-[#0f0d0c]/94">
      <Section className="grid gap-8 py-12 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-3">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#e0a286] uppercase">Leviathan Lens</p>
          <p className="max-w-2xl text-sm leading-7 text-[#bea99b]">
            Built for the LEVIATHAN Hackathon to represent a human system, expose hidden
            friction, and turn deterministic burden scoring into a judge-friendly Gemini narrative.
          </p>
        </div>
        <div className="space-y-3 text-sm text-[#bea99b]">
          <Link href="/workflow" className="block hover:text-[#fff3e8]">
            View the AI workflow
          </Link>
          <Link href="/report" className="block hover:text-[#fff3e8]">
            Open the sample report
          </Link>
          <p className="text-xs uppercase tracking-[0.18em] text-[#8f7b70]">
            Deterministic scoring, AI-written narrative layer
          </p>
        </div>
      </Section>
    </footer>
  );
}
