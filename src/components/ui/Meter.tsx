import { cn, formatScoreTone } from "@/lib/utils";

interface MeterProps {
  label: string;
  value: number;
  caption?: string;
}

export function Meter({ label, value, caption }: MeterProps) {
  const tone = formatScoreTone(value);

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#fff5ea]">{label}</p>
          {caption ? <p className="text-xs text-[#9f8d80]">{caption}</p> : null}
        </div>
        <p className="text-lg font-semibold text-[#fff5ea]">{value}</p>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-[#302623]">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            tone === "critical" && "bg-[#df7669]",
            tone === "high" && "bg-[#d69b49]",
            tone === "medium" && "bg-[#d86d44]",
            tone === "low" && "bg-[#6fa179]",
          )}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
