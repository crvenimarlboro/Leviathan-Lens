import { Card } from "@/components/ui/Card";

export function NotChatbotCard() {
  return (
    <Card className="space-y-3 border-[#6b4a3a] bg-[#221814]/95 p-6 md:p-7">
      <p className="section-kicker">Method clarity</p>
      <h3 className="text-2xl font-semibold text-[#fff5ea]">Not a chatbot answer</h3>
      <p className="max-w-4xl text-sm leading-7 text-[#d8c3b4]">
        Leviathan Lens does not simply answer policy questions. It converts policy text into a
        process map, applies deterministic burden scoring, runs fixed personas through the same
        system path, and uses AI only to explain the computed results.
      </p>
    </Card>
  );
}
