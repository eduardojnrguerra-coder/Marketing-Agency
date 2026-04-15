"use client";

import { useState } from "react";
import Image from "next/image";
import { Bell, Command, Menu, Plus, Search, Play, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CommandPalette } from "./command-palette";
import { NotificationPanel } from "./notification-panel";
import { LiveModeToggle } from "./live-mode-toggle";
import { getDemoSession } from "@/lib/auth";
import { useDemo } from "@/components/demo/demo-context";

export function Topbar() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const session = getDemoSession();
  const { state, setCurrentStep } = useDemo();

  const isInDemoMode = state.isGuidedMode;

  return (
    <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>

        <button
          onClick={() => setCommandOpen(true)}
          className="focus-ring hidden h-10 min-w-0 flex-1 items-center gap-2 rounded-lg border bg-card px-3 text-left text-sm text-muted-foreground md:flex"
        >
          <Search className="h-4 w-4" />
          <span className="truncate">Search clients, deals, approvals, reports...</span>
          <Badge variant="outline" className="ml-auto gap-1">
            <Command className="h-3 w-3" /> K
          </Badge>
        </button>

        <div className="ml-auto flex items-center gap-2">
          <Button
            variant={isInDemoMode ? "default" : "outline"}
            size="sm"
            onClick={() => isInDemoMode ? setCurrentStep("intro") : setCurrentStep("intro")}
            className={isInDemoMode ? "bg-primary" : ""}
          >
            {isInDemoMode ? <Eye className="h-4 w-4 mr-1.5" /> : <Play className="h-4 w-4 mr-1.5" />}
            {isInDemoMode ? "Demo Mode" : "Start Demo"}
          </Button>
          <LiveModeToggle />
          <Button variant="outline" className="hidden sm:inline-flex">
            <Plus className="h-4 w-4" />
            Quick create
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setNotificationsOpen((value) => !value)}>
            <Bell className="h-5 w-5" />
          </Button>
          <div className="hidden items-center gap-3 rounded-lg border bg-card px-2.5 py-1.5 sm:flex">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded-md object-cover"
            />
            <div className="leading-tight">
              <p className="text-sm font-medium">{session.name}</p>
              <p className="text-xs text-muted-foreground">Owner view</p>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden">
        <Input placeholder="Search AGENCY OS..." onFocus={() => setCommandOpen(true)} />
      </div>
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <NotificationPanel open={notificationsOpen} />
    </header>
  );
}
