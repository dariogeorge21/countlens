"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  Search,
  Plus,
  SlidersHorizontal,
  HelpCircle,
  X,
  Trophy,
  Target,
  BarChart3,
  EyeOff,
  ChevronUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./ThemeToggle";
import { FilterPills } from "./FilterPills";
import { SortDropdown } from "./SortDropdown";
import { LevelBadge } from "@/components/gamification/LevelBadge";
import { StreakFlame } from "@/components/gamification/StreakFlame";
import { useUIStore } from "@/store/ui.store";
import { useCounters } from "@/hooks/useCounters";
import { useGamificationStore } from "@/store/gamification.store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Header() {
  const searchQuery = useUIStore((s) => s.searchQuery);
  const setSearchQuery = useUIStore((s) => s.setSearchQuery);
  const sortBy = useUIStore((s) => s.sortBy);
  const filterBy = useUIStore((s) => s.filterBy);
  const openCreate = useUIStore((s) => s.openCreate);
  const setSettingsOpen = useUIStore((s) => s.setSettingsOpen);
  const setShortcutsOpen = useUIStore((s) => s.setShortcutsOpen);
  const isMobileSearchOpen = useUIStore((s) => s.isMobileSearchOpen);
  const setMobileSearchOpen = useUIStore((s) => s.setMobileSearchOpen);
  const toggleMobileSearch = useUIStore((s) => s.toggleMobileSearch);

  const { totalCount, totalSum } = useCounters();
  const reducedMotion = useReducedMotion();
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  const focusMode = useGamificationStore((s) => s.progression.focusMode);
  const toggleFocusMode = useGamificationStore((s) => s.toggleFocusMode);
  const setChallengesOpen = useGamificationStore((s) => s.setChallengesOpen);
  const setAchievementsOpen = useGamificationStore((s) => s.setAchievementsOpen);
  const setAnalyticsOpen = useGamificationStore((s) => s.setAnalyticsOpen);

  const dailyChallenges = useGamificationStore((s) => s.progression.dailyChallenges);
  const weeklyChallenge = useGamificationStore((s) => s.progression.weeklyChallenge);
  const hasClaimable =
    dailyChallenges.some((c) => c.completed && !c.claimed) ||
    Boolean(weeklyChallenge?.completed && !weeklyChallenge.claimed);

  const hasActiveFilterOrSort =
    searchQuery.trim().length > 0 || filterBy !== "all" || sortBy !== "manual";
  const showMobileSearchToggle =
    totalCount > 0 || hasActiveFilterOrSort || isMobileSearchOpen;
  const isMobileSearchVisible = isMobileSearchOpen || searchQuery.length > 0;

  useEffect(() => {
    if (isMobileSearchOpen) {
      const id = window.setTimeout(() => {
        mobileSearchInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(id);
    }
  }, [isMobileSearchOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/80 backdrop-blur-xl transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 md:gap-3">
        {/* Brand Identity & Desktop Telemetry Cluster */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Image
              src="/countlens-logo.svg"
              alt="COUNTLENS logo"
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg shadow-xs flex-shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-bold tracking-tight text-xs sm:text-sm leading-none text-foreground font-mono truncate">
                COUNTLENS
              </span>
              <span className="md:hidden text-[9px] tracking-wider uppercase text-muted-foreground font-mono font-medium mt-0.5 truncate">
                {totalCount > 0
                  ? `${totalCount} ${totalCount === 1 ? "counter" : "counters"} • ${totalSum}`
                  : "Tactile Studio"}
              </span>
              <span className="hidden md:block text-[9px] tracking-widest uppercase text-muted-foreground font-mono font-medium mt-0.5">
                Tactile Studio
              </span>
            </div>
          </div>

          {/* Hairline Divider (Desktop) */}
          <span className="hidden md:inline-block h-4 w-[1px] bg-border/80" />

          {/* Desktop Telemetry Capsule (Level & Streak) */}
          {!focusMode && (
            <div className="hidden md:flex items-center gap-1.5">
              <LevelBadge />
              <StreakFlame />
            </div>
          )}

          {/* Desktop Quick Stats Pill */}
          <div className="hidden xl:flex items-center gap-1 px-2 py-1 rounded-md bg-secondary/50 text-[11px] font-mono text-muted-foreground border border-border/50">
            <span className="font-semibold text-foreground tabular-nums">{totalCount}</span>
            <span>counters</span>
            <span className="opacity-30">&bull;</span>
            <span className="font-semibold text-foreground tabular-nums">{totalSum}</span>
            <span>total</span>
          </div>
        </div>

        {/* Desktop Search Bar */}
        <div className="flex-1 max-w-xs lg:max-w-sm xl:max-w-md relative hidden md:block">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <Input
            id="counter-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search counters... (/)"
            className="pl-8 pr-9 h-8 rounded-lg bg-secondary/30 border-border/60 text-xs focus-visible:bg-background focus-visible:ring-1 focus-visible:ring-foreground/20 transition-all font-mono"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="absolute right-2 top-1/2 -translate-y-1/2 px-1 py-0.2 rounded text-[9px] font-mono text-muted-foreground bg-secondary/80 border border-border/50 pointer-events-none">
              /
            </kbd>
          )}
        </div>

        {/* Mobile Compact Header Actions */}
        <div className="flex md:hidden items-center gap-1.5 flex-shrink-0">
          {focusMode ? (
            <button
              type="button"
              onClick={toggleFocusMode}
              className="h-8 px-2 rounded-lg text-[11px] font-mono font-medium text-amber-600 dark:text-amber-400 border border-amber-500/40 bg-amber-500/5 hover:bg-amber-500/10 flex items-center gap-1 transition-colors cursor-pointer"
              title="Focus Mode active. Tap to restore full UI."
            >
              <EyeOff className="w-3.5 h-3.5 stroke-[2]" />
              <span>Exit</span>
            </button>
          ) : (
            <div className="flex items-center gap-1">
              <LevelBadge />
              <StreakFlame />
            </div>
          )}

          {showMobileSearchToggle && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleMobileSearch}
              aria-label={isMobileSearchVisible ? "Close search and filters" : "Search and filter counters"}
              aria-expanded={isMobileSearchVisible}
              className={cn(
                "relative w-8 h-8 rounded-lg border transition-colors",
                isMobileSearchVisible
                  ? "bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
                  : "text-muted-foreground hover:text-foreground border-border/60 bg-secondary/20 hover:bg-secondary/60"
              )}
            >
              <Search className="w-3.5 h-3.5" />
              {hasActiveFilterOrSort && !isMobileSearchVisible && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
              )}
            </Button>
          )}

          <ThemeToggle />
        </div>

        {/* Desktop Right Navigation & Action CTAs */}
        <div className="hidden md:flex items-center gap-1.5 flex-shrink-0">
          {/* Focus Mode Indicator or Companion Launcher Group */}
          {focusMode ? (
            <button
              type="button"
              onClick={toggleFocusMode}
              className="h-8 px-2.5 rounded-lg text-xs font-mono font-medium text-amber-600 dark:text-amber-400 border border-amber-500/40 bg-amber-500/5 hover:bg-amber-500/10 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Focus Mode active. Click to restore full gamification UI."
            >
              <EyeOff className="w-3.5 h-3.5 stroke-[2]" />
              <span className="hidden lg:inline">Exit Focus</span>
            </button>
          ) : (
            <div className="flex items-center p-0.5 rounded-lg bg-secondary/40 border border-border/60">
              {/* Daily Rituals / Quests */}
              <button
                type="button"
                onClick={() => setChallengesOpen(true)}
                className="relative h-7 w-7 lg:w-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all cursor-pointer"
                title="Daily Rituals & Objectives"
                aria-label="Daily Rituals and Objectives"
              >
                <Target className="w-3.5 h-3.5 stroke-[2]" />
                {hasClaimable && (
                  <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                )}
              </button>

              {/* Achievements / Badges Gallery */}
              <button
                type="button"
                onClick={() => setAchievementsOpen(true)}
                className="h-7 w-7 lg:w-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all cursor-pointer"
                title="Badges & Milestones Catalog"
                aria-label="Badges and Milestones Catalog"
              >
                <Trophy className="w-3.5 h-3.5 stroke-[2]" />
              </button>

              {/* Personal Telemetry / Heatmap */}
              <button
                type="button"
                onClick={() => setAnalyticsOpen(true)}
                className="h-7 w-7 lg:w-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all cursor-pointer"
                title="Personal Telemetry & Heatmap"
                aria-label="Personal Telemetry and Heatmap"
              >
                <BarChart3 className="w-3.5 h-3.5 stroke-[2]" />
              </button>
            </div>
          )}

          {/* Filter Pills */}
          <FilterPills />

          {/* Sort Dropdown */}
          <SortDropdown />

          {/* Keyboard Shortcuts Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShortcutsOpen(true)}
            className="w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground border border-border/60 bg-secondary/20 hover:bg-secondary/60 hidden lg:inline-flex"
            title="Keyboard shortcuts (?)"
            aria-label="Keyboard shortcuts"
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </Button>

          {/* Settings & Storage */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSettingsOpen(true)}
            className="w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground border border-border/60 bg-secondary/20 hover:bg-secondary/60"
            title="Settings & Preferences"
            aria-label="Settings and Preferences"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </Button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* New Counter Button */}
          <Button
            size="sm"
            onClick={openCreate}
            className="h-8 px-2.5 lg:px-3 rounded-lg gap-1.5 font-semibold text-xs ml-0.5 shadow-sm bg-foreground text-background hover:bg-foreground/90 cursor-pointer font-mono"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>New</span>
            <kbd className="hidden xl:inline text-[9px] font-mono px-1 rounded bg-background/20 text-background">
              N
            </kbd>
          </Button>
        </div>
      </div>

      {/* Expandable Mobile Search, Filter & Sort Panel */}
      <AnimatePresence initial={false}>
        {isMobileSearchVisible && (
          <motion.div
            key="mobile-search-drawer"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-border/50 bg-background/90 backdrop-blur-xl"
          >
            <div className="px-3 py-2.5 space-y-2 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <Input
                    ref={mobileSearchInputRef}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search counters..."
                    className="pl-9 pr-9 h-10 rounded-xl bg-secondary/40 border-border/60 text-sm font-mono focus-visible:bg-background"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileSearchOpen(false)}
                  aria-label="Collapse search panel"
                  className="h-10 w-10 rounded-xl border border-border/60 bg-secondary/30 text-muted-foreground hover:text-foreground flex-shrink-0"
                >
                  <ChevronUp className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <FilterPills alwaysShowPinnedLabel />
                <SortDropdown showLabel />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
