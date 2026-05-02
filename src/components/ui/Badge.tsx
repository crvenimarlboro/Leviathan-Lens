import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "success" | "warning" | "danger";
}

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-[0.14em] uppercase",
        tone === "neutral" && "bg-[#2c2321] text-[#e8d8ca]",
        tone === "success" && "bg-[#213126] text-[#b6ddbf]",
        tone === "warning" && "bg-[#382a1d] text-[#efc892]",
        tone === "danger" && "bg-[#412220] text-[#f0b0aa]",
        className,
      )}
      {...props}
    />
  );
}
