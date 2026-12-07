"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Counter, CounterDirection, COLOR_PALETTE, LimitBehavior } from "@/types/counter";
import { AVAILABLE_ICONS, CounterIcon } from "./CounterIcon";
import { Check, TrendingUp, TrendingDown } from "lucide-react";

interface CounterFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (counterData: Partial<Counter> & { name: string }) => void;
  initialCounter?: Counter | null;
}

function CounterFormFields({
  initialCounter,
  onSubmit,
  onCancel,
}: {
  initialCounter?: Counter | null;
  onSubmit: (counterData: Partial<Counter> & { name: string }) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initialCounter?.name ?? "");
  const [direction, setDirection] = useState<CounterDirection>(
    initialCounter?.direction ?? "straight"
  );
  const [initialValue, setInitialValue] = useState(
    initialCounter?.initialValue?.toString() ?? "0"
  );
  const [step, setStep] = useState(initialCounter?.step?.toString() ?? "1");
  const [hasMin, setHasMin] = useState(
    initialCounter?.min !== null && initialCounter?.min !== undefined
  );
  const [minVal, setMinVal] = useState(initialCounter?.min?.toString() ?? "0");
  const [hasMax, setHasMax] = useState(
    initialCounter?.max !== null && initialCounter?.max !== undefined
  );
  const [maxVal, setMaxVal] = useState(
    initialCounter?.max?.toString() ?? "100"
  );
  const [limitBehavior, setLimitBehavior] = useState<LimitBehavior>(
    initialCounter?.limitBehavior ?? "stop"
  );
  const [color, setColor] = useState(initialCounter?.color ?? "#6366f1");
  const [icon, setIcon] = useState(initialCounter?.icon ?? "Hash");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please provide a counter name.");
      return;
    }
    if (trimmedName.length > 40) {
      setError("Name must be 40 characters or fewer.");
      return;
    }

    const parsedInit = parseFloat(initialValue) || 0;
    const parsedStep = parseFloat(step) || 1;
    if (parsedStep <= 0) {
      setError("Step must be a positive number.");
      return;
    }

    const parsedMin = hasMin ? parseFloat(minVal) : null;
    const parsedMax = hasMax ? parseFloat(maxVal) : null;

    if (parsedMin !== null && parsedMax !== null && parsedMin >= parsedMax) {
      setError("Minimum limit must be strictly less than maximum limit.");
      return;
    }

    onSubmit({
      name: trimmedName,
      direction,
      initialValue: parsedInit,
      value: initialCounter ? initialCounter.value : parsedInit,
      step: parsedStep,
      min: parsedMin,
      max: parsedMax,
      limitBehavior,
      color,
      icon,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 text-xs rounded-xl bg-destructive/15 text-destructive border border-destructive/20 font-medium">
          {error}
        </div>
      )}

      {/* Name */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Counter Name
        </label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Daily Water, Pushups, Reading Goal"
          maxLength={40}
          required
          autoFocus
        />
      </div>

      {/* Counter Direction: Straight vs Reverse */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Counter Type
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setDirection("straight")}
            className={`flex flex-col items-start gap-1 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
              direction === "straight"
                ? "bg-primary/10 border-primary text-foreground shadow-sm ring-1 ring-primary/30"
                : "bg-secondary/40 border-border/60 text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold text-xs">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span>Straight Counter</span>
            </div>
            <span className="text-[11px] leading-snug opacity-80">
              Count up (+). Increasing earns XP; decreasing reduces XP.
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDirection("reverse")}
            className={`flex flex-col items-start gap-1 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
              direction === "reverse"
                ? "bg-primary/10 border-primary text-foreground shadow-sm ring-1 ring-primary/30"
                : "bg-secondary/40 border-border/60 text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold text-xs">
              <TrendingDown className="w-4 h-4 text-indigo-500" />
              <span>Reverse Counter</span>
            </div>
            <span className="text-[11px] leading-snug opacity-80">
              Countdown (-). Decreasing earns XP; increasing reduces XP.
            </span>
          </button>
        </div>
      </div>

      {/* Initial Value & Step */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Start Value
          </label>
          <Input
            type="number"
            step="any"
            value={initialValue}
            onChange={(e) => setInitialValue(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Step Size
          </label>
          <Input
            type="number"
            step="any"
            min="0.001"
            value={step}
            onChange={(e) => setStep(e.target.value)}
          />
        </div>
      </div>

      {/* Limits */}
      <div className="p-3.5 rounded-2xl bg-secondary/40 border border-border/60 space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-foreground">
          Limits & Behavior
        </span>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Lower Limit</span>
          <div className="flex items-center gap-2">
            <Switch checked={hasMin} onCheckedChange={setHasMin} />
            {hasMin && (
              <Input
                type="number"
                step="any"
                value={minVal}
                onChange={(e) => setMinVal(e.target.value)}
                className="w-24 h-7 text-xs"
              />
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Upper Limit</span>
          <div className="flex items-center gap-2">
            <Switch checked={hasMax} onCheckedChange={setHasMax} />
            {hasMax && (
              <Input
                type="number"
                step="any"
                value={maxVal}
                onChange={(e) => setMaxVal(e.target.value)}
                className="w-24 h-7 text-xs"
              />
            )}
          </div>
        </div>

        {(hasMin || hasMax) && (
          <div className="flex items-center justify-between pt-2 border-t border-border/40">
            <span className="text-xs text-muted-foreground">At Limit</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLimitBehavior("stop")}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  limitBehavior === "stop"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                Stop
              </button>
              <button
                type="button"
                onClick={() => setLimitBehavior("wrap")}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  limitBehavior === "wrap"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                Wrap
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Curated Palette */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Accent Color
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">
          {COLOR_PALETTE.map((pal) => (
            <button
              key={pal.value}
              type="button"
              onClick={() => setColor(pal.value)}
              className="w-full h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-105 relative cursor-pointer"
              style={{ backgroundColor: pal.value }}
              title={pal.name}
            >
              {color === pal.value && (
                <Check className="w-4 h-4 text-white stroke-[3]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Purposeful Icons with Visual Previews */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Category Icon
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 pt-1">
          {AVAILABLE_ICONS.map((ico) => (
            <button
              key={ico}
              type="button"
              onClick={() => setIcon(ico)}
              title={ico}
              className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                icon === ico
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-secondary/50 border-border/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <CounterIcon name={ico} className="w-4 h-4" />
              <span className="text-[10px] truncate max-w-full leading-none">{ico}</span>
            </button>
          ))}
        </div>
      </div>

      <DialogFooter className="pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initialCounter ? "Save Changes" : "Create Counter"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function CounterForm({
  open,
  onOpenChange,
  onSubmit,
  initialCounter,
}: CounterFormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {initialCounter ? "Edit Counter" : "Create New Counter"}
          </DialogTitle>
        </DialogHeader>
        {open && (
          <CounterFormFields
            key={initialCounter ? initialCounter.id : "new-counter"}
            initialCounter={initialCounter}
            onSubmit={(data) => {
              onSubmit(data);
              onOpenChange(false);
            }}
            onCancel={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
