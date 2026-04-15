"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  HeartPulse, 
  RefreshCcw,
  Plus,
  Search,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Pencil,
  ChevronDown
} from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ClientFormModal } from "@/components/clients/client-form-modal";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";
import type { ClientSummary } from "@/lib/types";
import { clients as initialClients } from "@/lib/demo-data";

type SortField = "name" | "mrr" | "healthScore" | "grossMargin" | "renewalDate";
type SortDirection = "asc" | "desc";
type HealthFilter = "all" | "healthy" | "watch" | "at-risk";

export default function ClientsPage() {
  const [clients, setClients] = useState<ClientSummary[]>(initialClients);
  const [searchQuery, setSearchQuery] = useState("");
  const [healthFilter, setHealthFilter] = useState<HealthFilter>("all");
  const [sortField] = useState<SortField>("mrr");
  const [sortDirection] = useState<SortDirection>("desc");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<ClientSummary | null>(null);
  const [selectedClient, setSelectedClient] = useState<ClientSummary | null>(null);

  const filteredClients = useMemo(() => {
    let result = clients;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (client) =>
          client.name.toLowerCase().includes(query) ||
          client.industry.toLowerCase().includes(query) ||
          client.owner.toLowerCase().includes(query)
      );
    }

    if (healthFilter !== "all") {
      result = result.filter((client) => {
        if (healthFilter === "healthy") return client.healthStatus === "Healthy" || client.healthStatus === "Excellent";
        if (healthFilter === "watch") return client.healthStatus === "Watch";
        if (healthFilter === "at-risk") return client.healthStatus === "At risk" || client.healthStatus === "Critical";
        return true;
      });
    }

    result = [...result].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "mrr":
          comparison = a.mrr - b.mrr;
          break;
        case "healthScore":
          comparison = a.healthScore - b.healthScore;
          break;
        case "grossMargin":
          comparison = a.grossMargin - b.grossMargin;
          break;
        case "renewalDate":
          comparison = new Date(a.renewalDate).getTime() - new Date(b.renewalDate).getTime();
          break;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return result;
  }, [clients, searchQuery, healthFilter, sortField, sortDirection]);

  const handleCreateClient = async (data: Parameters<typeof ClientFormModal>[0]["onSave"] extends (data: infer T) => Promise<void> ? T : never) => {
    const newClient: ClientSummary = {
      id: `client-${Date.now()}`,
      name: data.name,
      industry: data.industry,
      owner: data.owner,
      healthScore: 85,
      healthStatus: "Healthy",
      mrr: data.mrr,
      grossMargin: data.grossMargin,
      renewalDate: data.renewalDate,
      services: data.services,
      openApprovals: 0,
      overdueInvoices: 0,
      logoTone: ["bg-emerald-600", "bg-blue-600", "bg-purple-600", "bg-rose-600", "bg-amber-600"][Math.floor(Math.random() * 5)],
    };
    setClients([newClient, ...clients]);
  };

  const handleEditClient = async (data: Parameters<typeof ClientFormModal>[0]["onSave"] extends (data: infer T) => Promise<void> ? T : never) => {
    if (!editingClient) return;
    setClients(
      clients.map((c) =>
        c.id === editingClient.id
          ? { ...c, ...data }
          : c
      )
    );
    setEditingClient(null);
  };

  const handleDeleteClient = async () => {
    if (!editingClient) return;
    setClients(clients.filter((c) => c.id !== editingClient.id));
    setSelectedClient(null);
  };

  const totalMRR = clients.reduce((sum, c) => sum + c.mrr, 0);
  const atRiskCount = clients.filter((c) => c.healthStatus === "At risk" || c.healthStatus === "Critical").length;
  const avgMargin = Math.round(clients.reduce((sum, c) => sum + c.grossMargin, 0) / clients.length);
  const totalApprovals = clients.reduce((sum, c) => sum + c.openApprovals, 0);

  const healthScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 65) return "text-amber-600";
    return "text-red-600";
  };

  const getHealthIcon = (status: ClientSummary["healthStatus"]) => {
    if (status === "Excellent" || status === "Healthy") return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
    if (status === "Watch") return <AlertTriangle className="h-4 w-4 text-amber-600" />;
    return <AlertTriangle className="h-4 w-4 text-red-600" />;
  };

  return (
    <div>
      <PageHeader
        title="Client Management"
        eyebrow="Account 360"
        description="Complete view of all client accounts with health scoring, revenue tracking, and relationship management."
        icon={Building2}
        primaryAction={
          <Button onClick={() => setIsCreateModalOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Client
          </Button>
        }
      />

      <ModuleMetricStrip
        metrics={[
          { label: "Total MRR", value: formatCurrency(totalMRR), detail: "Across all active accounts" },
          { label: "At-Risk Accounts", value: String(atRiskCount), detail: "Need immediate attention" },
          { label: "Avg. Margin", value: `${avgMargin}%`, detail: "Portfolio gross margin" },
          { label: "Open Approvals", value: String(totalApprovals), detail: "Pending client reviews" },
        ]}
      />

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search clients, industries, owners..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border bg-card p-1">
            {(["all", "healthy", "watch", "at-risk"] as HealthFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setHealthFilter(filter)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                  healthFilter === filter
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {filter === "all" ? "All" : filter === "healthy" ? "Healthy" : filter === "watch" ? "Watch" : "At Risk"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Client Accounts</CardTitle>
                  <CardDescription>{filteredClients.length} of {clients.length} accounts</CardDescription>
                </div>
                <Badge variant="outline">{filteredClients.length} shown</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {filteredClients.map((client, index) => (
                  <motion.div
                    key={client.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className={cn(
                      "p-4 transition-colors hover:bg-muted/50",
                      selectedClient?.id === client.id && "bg-muted/50"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn("h-12 w-12 rounded-xl flex-shrink-0", client.logoTone)} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold truncate">{client.name}</h3>
                            <p className="text-sm text-muted-foreground">{client.industry}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {getHealthIcon(client.healthStatus)}
                            <Badge
                              variant={
                                client.healthStatus === "At risk" || client.healthStatus === "Critical"
                                  ? "danger"
                                  : client.healthStatus === "Watch"
                                  ? "warning"
                                  : "success"
                              }
                            >
                              {client.healthStatus}
                            </Badge>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground">MRR</p>
                            <p className="font-semibold">{formatCurrency(client.mrr)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Health</p>
                            <p className={cn("font-semibold", healthScoreColor(client.healthScore))}>
                              {client.healthScore}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Margin</p>
                            <p className="font-semibold">{client.grossMargin}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Renewal</p>
                            <p className="font-semibold text-muted-foreground">
                              {new Date(client.renewalDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <Progress value={client.healthScore} className="h-1.5 flex-1" />
                          <span className="text-xs text-muted-foreground w-8">{client.healthScore}%</span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {client.services.slice(0, 3).map((service) => (
                            <Badge key={service} variant="outline" className="text-xs">
                              {service}
                            </Badge>
                          ))}
                          {client.services.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{client.services.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setEditingClient(client)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setSelectedClient(selectedClient?.id === client.id ? null : client)}
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform",
                              selectedClient?.id === client.id && "rotate-180"
                            )}
                          />
                        </Button>
                      </div>
                    </div>

                    <AnimatePresence>
                      {selectedClient?.id === client.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 border-t pt-4">
                            <div className="grid gap-4 md:grid-cols-3">
                              <div className="rounded-lg bg-muted/50 p-3">
                                <p className="text-xs font-medium text-muted-foreground mb-2">Account Details</p>
                                <div className="space-y-1 text-sm">
                                  <p><span className="text-muted-foreground">Owner:</span> {client.owner}</p>
                                  <p><span className="text-muted-foreground">Open Approvals:</span> {client.openApprovals}</p>
                                  <p><span className="text-muted-foreground">Overdue Invoices:</span> {client.overdueInvoices}</p>
                                </div>
                              </div>
                              <div className="rounded-lg bg-muted/50 p-3">
                                <p className="text-xs font-medium text-muted-foreground mb-2">Financials</p>
                                <div className="space-y-1 text-sm">
                                  <p><span className="text-muted-foreground">Monthly Revenue:</span> {formatCurrency(client.mrr)}</p>
                                  <p><span className="text-muted-foreground">Projected Annual:</span> {formatCurrency(client.mrr * 12)}</p>
                                  <p><span className="text-muted-foreground">Gross Margin:</span> {client.grossMargin}%</p>
                                </div>
                              </div>
                              <div className="rounded-lg bg-muted/50 p-3">
                                <p className="text-xs font-medium text-muted-foreground mb-2">Health Factors</p>
                                <div className="space-y-1 text-sm">
                                  <p><span className="text-muted-foreground">Health Score:</span> {client.healthScore}/100</p>
                                  <p><span className="text-muted-foreground">Status:</span> {client.healthStatus}</p>
                                  <p><span className="text-muted-foreground">Days to Renewal:</span> {Math.max(0, Math.ceil((new Date(client.renewalDate).getTime() - Date.now()) / 86400000))}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                {filteredClients.length === 0 && (
                  <div className="p-8 text-center">
                    <Building2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                    <h3 className="mt-4 font-semibold">No clients found</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Try adjusting your search or filter criteria
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-primary" />
                Portfolio Health
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {clients
                  .sort((a, b) => b.healthScore - a.healthScore)
                  .slice(0, 5)
                  .map((client) => (
                    <div key={client.id} className="flex items-center gap-3">
                      <div className={cn("h-8 w-8 rounded-md flex-shrink-0", client.logoTone)} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{client.name}</p>
                        <Progress value={client.healthScore} className="mt-1 h-1.5" />
                      </div>
                      <span className={cn("text-sm font-semibold", healthScoreColor(client.healthScore))}>
                        {client.healthScore}
                      </span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                Top Revenue Accounts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {clients
                .sort((a, b) => b.mrr - a.mrr)
                .slice(0, 5)
                .map((client, index) => (
                  <div key={client.id} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{client.name}</p>
                      <p className="text-xs text-muted-foreground">{client.services[0]}</p>
                    </div>
                    <span className="font-semibold">{formatCurrency(client.mrr)}</span>
                  </div>
                ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCcw className="h-5 w-5 text-amber-600" />
                Upcoming Renewals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {clients
                .filter((c) => new Date(c.renewalDate) > new Date())
                .sort((a, b) => new Date(a.renewalDate).getTime() - new Date(b.renewalDate).getTime())
                .slice(0, 5)
                .map((client) => {
                  const daysUntil = Math.ceil(
                    (new Date(client.renewalDate).getTime() - Date.now()) / 86400000
                  );
                  return (
                    <div key={client.id} className="flex items-center gap-3">
                      <div className={cn("h-8 w-8 rounded-md flex-shrink-0", client.logoTone)} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{client.name}</p>
                        <p className="text-xs text-muted-foreground">{client.owner}</p>
                      </div>
                      <Badge
                        variant={daysUntil <= 30 ? "danger" : daysUntil <= 60 ? "warning" : "outline"}
                      >
                        {daysUntil}d
                      </Badge>
                    </div>
                  );
                })}
            </CardContent>
          </Card>
        </div>
      </div>

      <ClientFormModal
        isOpen={isCreateModalOpen || editingClient !== null}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingClient(null);
        }}
        onSave={editingClient ? handleEditClient : handleCreateClient}
        onDelete={editingClient ? handleDeleteClient : undefined}
        client={editingClient}
        mode={editingClient ? "edit" : "create"}
      />
    </div>
  );
}
