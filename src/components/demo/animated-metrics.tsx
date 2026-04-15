"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react";

interface AnimatedMetricProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  highlight?: boolean;
  color?: "primary" | "emerald" | "amber" | "red";
}

export function AnimatedMetric({
  label,
  value,
  prefix = "",
  suffix = "",
  highlight = false,
  color = "primary",
}: AnimatedMetricProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  useEffect(() => {
    if (highlight) {
      controls.start({
        scale: [1, 1.05, 1],
        transition: { duration: 0.3 },
      });
    }
  }, [highlight, controls]);

  const colorClasses = {
    primary: "text-primary",
    emerald: "text-emerald-600",
    amber: "text-amber-600",
    red: "text-red-600",
  };

  return (
    <motion.div animate={controls} className="relative">
      <AnimatePresence>
        {highlight && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute -inset-2 rounded-lg bg-primary/10"
          />
        )}
      </AnimatePresence>
      <p className="text-xs uppercase text-muted-foreground">{label}</p>
      <p className={`text-2xl font-bold ${colorClasses[color]}`}>
        {prefix}
        {displayValue.toLocaleString()}
        {suffix}
      </p>
    </motion.div>
  );
}

interface PulseHighlightProps {
  children: React.ReactNode;
  isActive: boolean;
}

export function PulseHighlight({ children, isActive }: PulseHighlightProps) {
  return (
    <motion.div
      animate={isActive ? { scale: [1, 1.02, 1] } : {}}
      transition={{ duration: 0.3 }}
      className="relative"
    >
      {isActive && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -inset-1 rounded-lg border-2 border-primary/50"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -inset-1 rounded-lg bg-primary/10"
          />
        </>
      )}
      {children}
    </motion.div>
  );
}

interface ValueChangeProps {
  before: number | string;
  after: number | string;
  format?: "number" | "percent" | "currency";
  label: string;
}

export function ValueChange({ before, after, format = "number", label }: ValueChangeProps) {
  const beforeNum = typeof before === "number" ? before : 0;
  const afterNum = typeof after === "number" ? after : 0;
  const change = afterNum - beforeNum;
  const isPositive = change >= 0;
  const changePercent = beforeNum !== 0 ? Math.abs((change / beforeNum) * 100) : 0;

  const formatValue = (val: number | string) => {
    if (typeof val === "string") return val;
    if (format === "currency") return `$${val.toLocaleString()}`;
    if (format === "percent") return `${val}%`;
    return val.toLocaleString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3"
    >
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <div className="flex items-baseline gap-2">
          <motion.span
            initial={{ color: "#999" }}
            animate={{ color: "#666" }}
            className="text-lg font-medium line-through"
          >
            {formatValue(before)}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg font-bold text-emerald-600"
          >
            {formatValue(after)}
          </motion.span>
        </div>
      </div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4, type: "spring" }}
        className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
          isPositive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
        }`}
      >
        {isPositive ? <TrendingUp className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
        {isPositive ? "+" : "-"}
        {changePercent.toFixed(0)}%
      </motion.div>
    </motion.div>
  );
}

interface SparkleEffectProps {
  children: React.ReactNode;
  isActive: boolean;
}

export function SparkleEffect({ children, isActive }: SparkleEffectProps) {
  return (
    <div className="relative">
      {children}
      <AnimatePresence>
        {isActive && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: Math.cos((i * 60 * Math.PI) / 180) * 30,
                  y: Math.sin((i * 60 * Math.PI) / 180) * 30,
                }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <Sparkles className="h-4 w-4 text-primary" />
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

interface SlideInHighlightProps {
  children: React.ReactNode;
  direction: "left" | "right" | "up" | "down";
  isActive: boolean;
}

export function SlideInHighlight({ children, direction, isActive }: SlideInHighlightProps) {
  const directions = {
    left: { x: -20, y: 0 },
    right: { x: 20, y: 0 },
    up: { x: 0, y: -20 },
    down: { x: 0, y: 20 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      animate={isActive ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...directions[direction] }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
