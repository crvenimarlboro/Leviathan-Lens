import Link from "next/link";

import { Section } from "@/components/layout/Section";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#3b2f2a] bg-[#120f0f]/86 backdrop-blur-xl">
      <Section className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl border border-[#6a4739] bg-[#d86d44] text-sm font-black text-[#150f0c]">
            LL
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#e6ad92] uppercase">Leviathan Lens</p>
            <p className="text-xs text-[#a89384]">Policy stress test for human systems</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-[#c9b3a5] md:flex">
          <Link href="/#demo" className="hover:text-[#fff4e8]">
            Demo
          </Link>
          <Link href="/#personas" className="hover:text-[#fff4e8]">
            Personas
          </Link>
          <Link href="/#report" className="hover:text-[#fff4e8]">
            Report
          </Link>
          <Link href="/workflow" className="hover:text-[#fff4e8]">
            AI workflow
          </Link>
          <Link
            href="/report"
            className="rounded-full border border-[#453631] px-4 py-2 text-[#f2e5d9] transition-colors hover:border-[#6a4739] hover:bg-[#221b19]"
          >
            Sample export
          </Link>
        </nav>
      </Section>
    </header>
  );
}
