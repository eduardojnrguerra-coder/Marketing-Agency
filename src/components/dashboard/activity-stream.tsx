"use client";

import { Activity } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ActivityItem } from "@/lib/types";

export function ActivityStream({ activities }: { activities: ActivityItem[] }) {
  return (
    <Card className="col-span-12 lg:col-span-7">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          Recent Agency Activity
        </CardTitle>
        <CardDescription>A shared timeline across CRM, delivery, approvals, finance, and account work.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <AnimatePresence initial={false}>
          {activities.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.22 }}
              className="flex gap-3 rounded-lg border bg-background p-3"
            >
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
              <div>
                <p className="text-sm">
                  <span className="font-semibold">{item.actor}</span> {item.action}{" "}
                  <span className="font-semibold">{item.subject}</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{item.module} - {item.timestamp}</p>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
