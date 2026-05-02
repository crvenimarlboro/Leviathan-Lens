import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  icon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d86d44] disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" &&
          "bg-[#d86d44] px-5 text-[#140f0d] shadow-[0_14px_32px_rgba(216,109,68,0.28)] hover:-translate-y-0.5 hover:bg-[#e47d56]",
        variant === "secondary" &&
          "border border-[#4e3c36] bg-[#231d1b]/84 px-5 text-[#f7ecdf] hover:-translate-y-0.5 hover:border-[#775247] hover:bg-[#2b2321]",
        variant === "ghost" &&
          "px-3 text-[#cbb6a6] hover:bg-[#241d1b] hover:text-[#fff5ea]",
        size === "sm" && "h-10 text-sm",
        size === "md" && "h-11 text-sm",
        size === "lg" && "h-13 px-6 text-base",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
