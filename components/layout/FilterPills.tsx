"use client";

import React from "react";
import { Bookmark } from "lucide-react";
import { useUIStore } from "@/store/ui.store";
import { cn } from "@/lib/utils";

interface FilterPillsProps {
  alwaysShowPinnedLabel?: boolean;
  className?: string;
}

/**
 * Shared All / Pinned filter control for desktop and mobile toolbars.
 */
export function FilterPills({
  alwaysShowPinnedLabel = false,
  className,
}: FilterPillsProps) {
  const filterBy = useUIStore((s) => s.filterBy);
  const setFilterBy = useUIStore((s) => s.setFilterBy);

  return (
    <div
      className={cn(
        "flex items-center p-0.5 rounded-lg bg-secondary/40 border border-border/60 text-xs",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setFilterBy("all")}
        className={cn(
          "px-2.5 py-1 md:px-2 md:py-0.5 rounded-md text-xs font-medium transition-all cursor-pointer",
          filterBy === "all"
            ? "bg-background text-foreground shadow-2xs font-semibold"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        All
      </button>
      <button
        type="button"
        onClick={() => setFilterBy("pinned")}
        aria-label="Filter pinned counters"
        className={cn(
          "px-2.5 py-1 md:px-2 md:py-0.5 rounded-md text-xs font-medium transition-all flex items-center gap-1 cursor-pointer",
          filterBy === "pinned"
            ? "bg-background text-foreground shadow-2xs font-semibold"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Bookmark className="w-3 h-3 text-indigo-500 fill-indigo-500/20" />
        <span className={alwaysShowPinnedLabel ? "inline" : "hidden lg:inline"}>
          Pinned
        </span>
      </button>
    </div>
  );
}
