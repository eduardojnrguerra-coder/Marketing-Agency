"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Command, Sparkles } from "lucide-react";
import { navigation } from "@/lib/navigation";
import { agency } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import { useDemo } from "@/components/demo/demo-context";

const groups = ["Command", "Revenue", "Delivery", "Control", "System"] as const;

export function Sidebar() {
  const pathname = usePathname();
  const { state } = useDemo();
  const isInDemoMode = state.isGuidedMode;

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r bg-background/88 px-3 py-4 backdrop-blur-xl lg:block">
      <div className="flex h-full flex-col">
        <Link href="/command-center" className="mb-5 flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-premium">
            <Command className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-normal">AGENCY OS</p>
            <p className="text-xs text-muted-foreground">{agency.name}</p>
          </div>
        </Link>

        {isInDemoMode && (
          <div className="mb-4 rounded-lg border-2 border-dashed border-primary/50 bg-primary/5 p-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-xs font-medium text-primary">Demo Mode Active</p>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Following guided tour
            </p>
          </div>
        )}

        <nav className="flex-1 space-y-5 overflow-y-auto pr-1">
          {groups.map((group) => {
            const items = navigation.filter((item) => item.group === group);
            return (
              <div key={group}>
                <p className="mb-2 px-2 text-[11px] font-semibold uppercase text-muted-foreground">{group}</p>
                <div className="space-y-1">
                  {items.map((item) => {
                    const active = pathname === item.href;
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "group flex items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors",
                          active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ChevronRight
                          className={cn("h-3.5 w-3.5 opacity-0 transition-opacity", active ? "opacity-90" : "group-hover:opacity-60")}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="mt-4 rounded-lg border bg-card p-3">
          <p className="text-xs font-medium text-muted-foreground">Operational posture</p>
          <p className="mt-1 text-sm font-semibold">3 critical signals</p>
          <p className="mt-1 text-xs text-muted-foreground">Profitability, approvals, and renewal risk need owner review today.</p>
        </div>
      </div>
    </aside>
  );
}

