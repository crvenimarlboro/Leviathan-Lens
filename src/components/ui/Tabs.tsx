"use client";

import { cn } from "@/lib/utils";

interface TabsProps {
  tabs: { id: string; label: string }[];
  value: string;
  onChange(value: string): void;
}

export function Tabs({ tabs, value, onChange }: TabsProps) {
  return (
    <div className="inline-flex rounded-full border border-[#4b3b35] bg-[#151211] p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={cn(
            "rounded-full px-4 py-2 text-sm transition-colors",
            value === tab.id
              ? "bg-[#d86d44] text-[#140f0d]"
              : "text-[#c7b3a4] hover:text-[#fff1e4]",
          )}
          onClick={() => onChange(tab.id)}
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
