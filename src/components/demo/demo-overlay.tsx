"use client";

import { DemoModeSelector } from "./demo-mode-selector";
import { GuidedDemoFlow } from "./guided-demo-flow";
import { ROIPanel, MiniROIPanel } from "./roi-panel";
import { BeforeAfterComparison, BeforeAfterTeaser } from "./before-after-comparison";
import { useDemo } from "./demo-context";

export function DemoOverlay() {
  const { state } = useDemo();

  if (state.currentStep === "intro" && state.isGuidedMode) {
    return <DemoModeSelector />;
  }

  if (!state.isGuidedMode) {
    return null;
  }

  return (
    <>
      <MiniROIPanel />
      <ROIPanel />
      <BeforeAfterTeaser />
      <BeforeAfterComparison />
      <GuidedDemoFlow />
    </>
  );
}
