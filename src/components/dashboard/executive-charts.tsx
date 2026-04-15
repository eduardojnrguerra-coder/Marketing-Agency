"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { chartData } from "@/lib/demo-data";
import type { SimulationChartData } from "@/lib/simulation-engine";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

const colors = ["#26b887", "#10a5c7", "#e23672", "#f0a028", "#a4d65e"];

export function ExecutiveCharts({ data = chartData }: { data?: SimulationChartData }) {
  return (
    <>
      <Card className="col-span-12 lg:col-span-7">
        <CardHeader>
          <CardTitle>MRR and Forecast</CardTitle>
          <CardDescription>Committed revenue and weighted upside from active pipeline.</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.revenueForecast}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.18)" />
              <XAxis dataKey="month" stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ background: "#11150f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} />
              <Line type="monotone" dataKey="committed" stroke="#26b887" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="projected" stroke="#e23672" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="col-span-12 lg:col-span-5">
        <CardHeader>
          <CardTitle>Pipeline Funnel</CardTitle>
          <CardDescription>Sales value by agency-specific stage.</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.pipelineFunnel} layout="vertical" margin={{ left: 12 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.18)" />
              <XAxis type="number" hide />
              <YAxis dataKey="stage" type="category" width={82} stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ background: "#11150f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {data.pipelineFunnel.map((_, index) => (
                  <Cell key={index} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="col-span-12 lg:col-span-6">
        <CardHeader>
          <CardTitle>Client Profitability Map</CardTitle>
          <CardDescription>Margin, MRR, and health in one executive view.</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.18)" />
              <XAxis dataKey="mrr" name="MRR" tickFormatter={(value) => `$${Number(value) / 1000}k`} stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis dataKey="margin" name="Margin" unit="%" stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} formatter={(value, name) => (name === "MRR" ? formatCurrency(Number(value)) : `${value}%`)} contentStyle={{ background: "#11150f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} />
              <Scatter data={data.profitability} fill="#10a5c7" />
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="col-span-12 lg:col-span-6">
        <CardHeader>
          <CardTitle>Revenue by Service Line</CardTitle>
          <CardDescription>Service revenue paired with margin pressure.</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.serviceRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.18)" />
              <XAxis dataKey="service" stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ background: "#11150f", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                {data.serviceRevenue.map((_, index) => (
                  <Cell key={index} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  );
}
