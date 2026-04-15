"use client";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "./status-badge";
import { formatCurrency } from "@/lib/utils";
import type { DealSummary } from "@/lib/types";

export function OpportunityTable({ deals }: { deals: DealSummary[] }) {
  const [globalFilter, setGlobalFilter] = useState("");
  const columns = useMemo<ColumnDef<DealSummary>[]>(
    () => [
      { accessorKey: "company", header: "Company" },
      { accessorKey: "stage", header: "Stage", cell: ({ row }) => <StatusBadge status={row.original.stage} /> },
      { accessorKey: "value", header: "Value", cell: ({ row }) => formatCurrency(row.original.value) },
      { accessorKey: "probability", header: "Prob.", cell: ({ row }) => `${row.original.probability}%` },
      { accessorKey: "proposalStatus", header: "Proposal", cell: ({ row }) => <StatusBadge status={row.original.proposalStatus} /> },
      { accessorKey: "owner", header: "Owner" },
      { accessorKey: "nextStep", header: "Next step" }
    ],
    []
  );

  const table = useReactTable({
    data: deals,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel()
  });

  return (
    <div className="rounded-lg border bg-card">
      <div className="border-b p-3">
        <Input value={globalFilter} onChange={(event) => setGlobalFilter(event.target.value)} placeholder="Filter opportunities..." />
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

