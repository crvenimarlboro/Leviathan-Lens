import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-8 xl:px-10", className)}
      {...props}
    />
  );
}
