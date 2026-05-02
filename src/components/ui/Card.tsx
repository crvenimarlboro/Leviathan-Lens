import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "default" | "dark" | "accent";
}

export function Card({ className, tone = "default", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[26px] border p-6 shadow-[0_28px_80px_rgba(0,0,0,0.26)]",
        tone === "default" && "border-[#3a2f2b] bg-[#1d1918]/94",
        tone === "dark" && "border-[#453631] bg-[#141111]/96",
        tone === "accent" && "border-[#8e533d] bg-[#271c18]/96",
        className,
      )}
      {...props}
    />
  );
}
