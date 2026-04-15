"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { requestFormSchema, type RequestFormInput } from "@/lib/schemas";

export function IntakeRequestForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful }
  } = useForm<RequestFormInput>({
    resolver: zodResolver(requestFormSchema),
    defaultValues: {
      client: "Solace Skincare",
      serviceType: "Paid ads",
      priority: "High",
      assetsReady: true,
      approvalPath: "Internal then client",
      budgetSensitivity: "Within retainer"
    }
  });

  function onSubmit(data: RequestFormInput) {
    console.info("Validated intake request", data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg border bg-card p-4">
      <div className="mb-4">
        <h3 className="text-base font-semibold">Create structured request</h3>
        <p className="text-sm text-muted-foreground">Dynamic brief fields are validated before traffic routing.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="Client" error={errors.client?.message}>
          <Input {...register("client")} />
        </Field>
        <Field label="Service type" error={errors.serviceType?.message}>
          <select className="focus-ring h-10 w-full rounded-md border bg-background px-3 text-sm" {...register("serviceType")}>
            {["Social media", "Paid ads", "Branding", "Web design", "SEO", "Email marketing", "Video production", "Strategy"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Request title" error={errors.title?.message}>
          <Input {...register("title")} placeholder="Meta creative sprint for Glow Routine" />
        </Field>
        <Field label="Due date" error={errors.dueDate?.message}>
          <Input type="date" {...register("dueDate")} />
        </Field>
        <Field label="Priority" error={errors.priority?.message}>
          <select className="focus-ring h-10 w-full rounded-md border bg-background px-3 text-sm" {...register("priority")}>
            {["Low", "Medium", "High", "Urgent"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Approval path" error={errors.approvalPath?.message}>
          <select className="focus-ring h-10 w-full rounded-md border bg-background px-3 text-sm" {...register("approvalPath")}>
            {["Internal only", "Internal then client", "Client direct", "Executive review"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Budget sensitivity" error={errors.budgetSensitivity?.message}>
          <select className="focus-ring h-10 w-full rounded-md border bg-background px-3 text-sm" {...register("budgetSensitivity")}>
            {["Within retainer", "Billable change", "Needs quote", "Unknown"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <label className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
          <input type="checkbox" {...register("assetsReady")} />
          Assets are ready
        </label>
        <Field label="Objective" error={errors.objective?.message} className="md:col-span-2">
          <Textarea {...register("objective")} placeholder="Increase repeat purchase and move high-intent buyers to bundle offer." />
        </Field>
        <Field label="Brief details" error={errors.details?.message} className="md:col-span-2">
          <Textarea {...register("details")} placeholder="Audience, offer, formats, references, constraints, and any known approval stakeholders." />
        </Field>
      </div>
      {isSubmitSuccessful ? <p className="mt-3 text-sm text-emerald-400">Request validated and ready for triage routing.</p> : null}
      <div className="mt-4 flex justify-end">
        <Button type="submit">Submit to triage</Button>
      </div>
    </form>
  );
}

function Field({ label, error, className, children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={className}>
      <span className="mb-1 block text-xs font-medium text-muted-foreground">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-red-400">{error}</span> : null}
    </label>
  );
}
