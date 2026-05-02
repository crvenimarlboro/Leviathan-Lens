import { Card } from "@/components/ui/Card";

export function ChallengeFit() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <Card className="space-y-5 p-6">
        <div>
          <p className="section-kicker">Why this works</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#fff5ea]">
            The product is easier to trust when the interface is calm and the story is specific.
          </h3>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[#cab5a7]">
          Judges do not need visual tricks to understand the product. They need a clear thesis, an
          obvious input area, and a report view that feels dependable when the simulation finishes.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#3a2f2b] bg-[#181413] p-5">
            <p className="section-kicker">Before</p>
            <p className="mt-3 text-sm leading-7 text-[#cab5a7]">
              A long policy feels abstract, and the burden lives in the reader’s head.
            </p>
          </div>
          <div className="rounded-[22px] border border-[#3a2f2b] bg-[#181413] p-5">
            <p className="section-kicker">After</p>
            <p className="mt-3 text-sm leading-7 text-[#cab5a7]">
              The same system becomes a visible route, a ranked burden profile, and a repair brief.
            </p>
          </div>
        </div>
      </Card>

      <Card tone="accent" className="space-y-4 p-6">
        <p className="section-kicker">Challenge fit</p>
        <h3 className="text-2xl font-semibold text-[#fff5ea]">
          This is a human system because the moving parts are people, proof, routing, and delay.
        </h3>
        <p className="text-sm leading-7 text-[#dbc7b9]">
          Leviathan Lens represents that system by showing how those parts behave when different
          people hit the same process under unequal conditions.
        </p>
      </Card>
    </div>
  );
}
