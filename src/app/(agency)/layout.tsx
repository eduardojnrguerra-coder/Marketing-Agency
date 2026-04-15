import { AppShell } from "@/components/app-shell/app-shell";
import { LiveModeProvider } from "@/components/simulation/live-mode-provider";
import { DemoProvider } from "@/components/demo/demo-context";
import { DemoOverlay } from "@/components/demo/demo-overlay";

export default function AgencyLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <LiveModeProvider>
        <AppShell>{children}</AppShell>
        <DemoOverlay />
      </LiveModeProvider>
    </DemoProvider>
  );
}
