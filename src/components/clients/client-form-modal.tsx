"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Building2, User, Briefcase, Calendar, DollarSign, Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ClientSummary } from "@/lib/types";

interface ClientFormData {
  name: string;
  industry: string;
  owner: string;
  mrr: number;
  grossMargin: number;
  renewalDate: string;
  services: string[];
}

interface ClientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ClientFormData) => Promise<void>;
  onDelete?: () => Promise<void>;
  client?: ClientSummary | null;
  mode: "create" | "edit";
}

export function ClientFormModal({ isOpen, onClose, onSave, onDelete, client, mode }: ClientFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    owner: "",
    mrr: 0,
    grossMargin: 0,
    renewalDate: "",
    servicesStr: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (client && mode === "edit") {
      setFormData({
        name: client.name,
        industry: client.industry,
        owner: client.owner,
        mrr: client.mrr,
        grossMargin: client.grossMargin,
        renewalDate: client.renewalDate,
        servicesStr: client.services.join(", "),
      });
    } else {
      setFormData({
        name: "",
        industry: "",
        owner: "",
        mrr: 0,
        grossMargin: 0,
        renewalDate: "",
        servicesStr: "",
      });
    }
    setErrors({});
  }, [client, mode, isOpen]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Client name is required";
    }
    if (!formData.industry.trim()) {
      newErrors.industry = "Industry is required";
    }
    if (!formData.owner.trim()) {
      newErrors.owner = "Account owner is required";
    }
    if (formData.mrr <= 0) {
      newErrors.mrr = "MRR must be greater than 0";
    }
    if (formData.grossMargin < 0 || formData.grossMargin > 100) {
      newErrors.grossMargin = "Margin must be between 0 and 100";
    }
    if (!formData.renewalDate) {
      newErrors.renewalDate = "Renewal date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSave({
        name: formData.name,
        industry: formData.industry,
        owner: formData.owner,
        mrr: formData.mrr,
        grossMargin: formData.grossMargin,
        renewalDate: formData.renewalDate,
        services: formData.servicesStr.split(",").map((s: string) => s.trim()).filter(Boolean),
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    if (!confirm("Are you sure you want to delete this client? This action cannot be undone.")) return;

    setIsDeleting(true);
    try {
      await onDelete();
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2"
          >
            <Card className="shadow-2xl">
              <CardHeader className="relative">
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
                <CardTitle className="flex items-center gap-2">
                  <div className={cn(
                    "rounded-lg p-2",
                    mode === "create" ? "bg-primary/10" : "bg-blue-500/10"
                  )}>
                    {mode === "create" ? (
                      <Plus className="h-5 w-5 text-primary" />
                    ) : (
                      <Pencil className="h-5 w-5 text-blue-600" />
                    )}
                  </div>
                  {mode === "create" ? "Add New Client" : `Edit ${client?.name}`}
                </CardTitle>
                <CardDescription>
                  {mode === "create"
                    ? "Create a new client account to track revenue, health, and relationships."
                    : "Update client information and account details."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      Client Name
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Acme Corporation"
                      className={cn(errors.name && "border-destructive")}
                    />
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                        Industry
                      </label>
                      <Input
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        placeholder="e.g., Technology"
                        className={cn(errors.industry && "border-destructive")}
                      />
                      {errors.industry && <p className="text-xs text-destructive">{errors.industry}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        Account Owner
                      </label>
                      <Input
                        value={formData.owner}
                        onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                        placeholder="e.g., Sarah Johnson"
                        className={cn(errors.owner && "border-destructive")}
                      />
                      {errors.owner && <p className="text-xs text-destructive">{errors.owner}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        Monthly Revenue (MRR)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Input
                          type="number"
                          value={formData.mrr || ""}
                          onChange={(e) => setFormData({ ...formData, mrr: Number(e.target.value) })}
                          placeholder="0"
                          className={cn("pl-7", errors.mrr && "border-destructive")}
                        />
                      </div>
                      {errors.mrr && <p className="text-xs text-destructive">{errors.mrr}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <span className="text-muted-foreground">%</span>
                        Gross Margin
                      </label>
                      <div className="relative">
                        <Input
                          type="number"
                          value={formData.grossMargin || ""}
                          onChange={(e) => setFormData({ ...formData, grossMargin: Number(e.target.value) })}
                          placeholder="0"
                          className={cn("pr-7", errors.grossMargin && "border-destructive")}
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                      </div>
                      {errors.grossMargin && <p className="text-xs text-destructive">{errors.grossMargin}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        Renewal Date
                      </label>
                      <Input
                        type="date"
                        value={formData.renewalDate}
                        onChange={(e) => setFormData({ ...formData, renewalDate: e.target.value })}
                        className={cn(errors.renewalDate && "border-destructive")}
                      />
                      {errors.renewalDate && <p className="text-xs text-destructive">{errors.renewalDate}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Services (comma-separated)</label>
                      <Input
                        value={formData.servicesStr}
                        onChange={(e) => setFormData({ ...formData, servicesStr: e.target.value })}
                        placeholder="e.g., SEO, Content, PPC"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    {mode === "edit" && onDelete ? (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        {isDeleting ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4 mr-2" />
                        )}
                        Delete
                      </Button>
                    ) : (
                      <div />
                    )}
                    <div className="flex gap-2">
                      <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
                        Cancel
                      </Button>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                        {mode === "create" ? "Create Client" : "Save Changes"}
                      </Button>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
