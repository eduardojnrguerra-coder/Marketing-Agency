"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { navigation, quickActions } from "@/lib/navigation";
import { universalSearch } from "@/lib/search";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => universalSearch(query), [query]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-16 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-lg border bg-card shadow-premium">
          <div className="flex items-center gap-2 border-b p-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find anything across sales, delivery, finance, approvals..."
              className="border-0 bg-transparent px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              autoFocus
            />
            <Dialog.Close className="rounded-md p-1 hover:bg-muted">
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>
          <div className="max-h-[70vh] overflow-auto p-3">
            {query ? (
              <div className="space-y-1">
                {results.map((result) => (
                  <Link
                    key={`${result.type}-${result.title}`}
                    href={result.href}
                    onClick={() => onOpenChange(false)}
                    className="block rounded-lg px-3 py-2 hover:bg-muted"
                  >
                    <p className="text-sm font-medium">{result.title}</p>
                    <p className="text-xs text-muted-foreground">{result.type} - {result.subtitle}</p>
                  </Link>
                ))}
                {!results.length ? <p className="px-3 py-6 text-center text-sm text-muted-foreground">No matching agency memory found.</p> : null}
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-2 px-2 text-xs font-semibold uppercase text-muted-foreground">Navigate</p>
                  {navigation.slice(0, 9).map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => onOpenChange(false)} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted">
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div>
                  <p className="mb-2 px-2 text-xs font-semibold uppercase text-muted-foreground">Quick actions</p>
                  {quickActions.map((action) => (
                    <button key={action.label} className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-muted">
                      <span className="flex items-center gap-2">
                        <action.icon className="h-4 w-4 text-muted-foreground" />
                        {action.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{action.shortcut}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

