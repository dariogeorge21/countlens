"use client";

import React from "react";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { useUIStore } from "@/store/ui.store";
import { SORT_OPTIONS, SortOption } from "@/types/counter";
import { cn } from "@/lib/utils";

interface SortDropdownProps {
  showLabel?: boolean;
  className?: string;
}

/**
 * Shared sort selector used by both the desktop header and mobile filter bar.
 */
export function SortDropdown({ showLabel = false, className }: SortDropdownProps) {
  const sortBy = useUIStore((s) => s.sortBy);
  const setSortBy = useUIStore((s) => s.setSortBy);

  const activeOption = SORT_OPTIONS.find((opt) => opt.value === sortBy) ?? SORT_OPTIONS[0]!;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={showLabel ? "sm" : "icon"}
          className={cn(
            "h-8 rounded-lg text-muted-foreground hover:text-foreground border border-border/60 bg-secondary/20 hover:bg-secondary/60 font-mono",
            showLabel ? "px-2.5 gap-1.5 text-xs" : "w-8",
            className
          )}
          title={`Sort counters (${activeOption.label})`}
          aria-label={`Sort counters, currently ${activeOption.label}`}
        >
          <ArrowUpDown className="w-3.5 h-3.5 flex-shrink-0" />
          {showLabel && (
            <span className="font-medium text-foreground/90">{activeOption.shortLabel}</span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44 font-mono text-xs">
        <DropdownMenuRadioGroup
          value={sortBy}
          onValueChange={(v) => setSortBy(v as SortOption)}
        >
          {SORT_OPTIONS.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
