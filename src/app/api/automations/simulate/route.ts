import { NextResponse } from "next/server";
import { simulateOperationalAutomations } from "@/lib/automations";

export async function GET() {
  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    results: simulateOperationalAutomations()
  });
}

