"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

interface TabItem {
  value: string;
  label: string;
  content: React.ReactNode;
}

interface TabSwitcherProps {
  tabs: TabItem[];
  defaultValue?: string;
  className?: string;
}

export function TabSwitcher({ tabs, defaultValue, className }: TabSwitcherProps) {
  return (
    <Tabs.Root
      defaultValue={defaultValue || tabs[0]?.value}
      className={cn("w-full", className)}
    >
      <Tabs.List className="mb-[var(--space-4)] flex gap-1 rounded-[var(--radius-md)] bg-ceramic-dark p-1">
        {tabs.map((tab) => (
          <Tabs.Trigger
            key={tab.value}
            value={tab.value}
            className={cn(
              "flex-1 rounded-[var(--radius-sm)] px-[var(--space-2)] py-[10px] text-[14px] font-medium transition-all duration-[var(--duration-fast)]",
              "text-slate hover:text-anthracite",
              "data-[state=active]:bg-off-white data-[state=active]:text-anthracite data-[state=active]:shadow-sm"
            )}
          >
            {tab.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Content key={tab.value} value={tab.value}>
          {tab.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
