import { NextResponse } from "next/server";
import { activities, chartData, clients, executiveMetrics, projects, risks } from "@/lib/demo-data";

export async function GET() {
  return NextResponse.json({
    metrics: executiveMetrics,
    charts: chartData,
    clients,
    projects,
    risks,
    activities
  });
}

