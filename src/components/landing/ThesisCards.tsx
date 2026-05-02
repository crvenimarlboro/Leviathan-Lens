import { Card } from "@/components/ui/Card";

const theses = [
  {
    title: "Hidden knowledge is still a cost",
    body: "A fair-looking rule can still punish people who do not know the office, phrase, or proof format the system quietly expects.",
  },
  {
    title: "The same process lands differently",
    body: "Commuting, caregiving, disability, grief, and language barriers change how much friction the same policy creates.",
  },
  {
    title: "A mirror is a useful product outcome",
    body: "Before rewriting the system, Leviathan Lens makes the weak points visible in a way a team can actually act on.",
  },
];

export function ThesisCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {theses.map((item) => (
        <Card key={item.title} className="space-y-3 p-5">
          <p className="section-kicker">Thesis</p>
          <h3 className="text-xl font-semibold text-[#fff5ea]">{item.title}</h3>
          <p className="text-sm leading-7 text-[#c4b0a2]">{item.body}</p>
        </Card>
      ))}
    </div>
  );
}
