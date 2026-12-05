"use client";

import React from "react";
import {
  LayoutGrid,
  Target,
  Plus,
  BarChart3,
  SlidersHorizontal,
  Bookmark,
  Search,
} from "lucide-react";
import { motion } from "motion/react";
import { useUIStore } from "@/store/ui.store";
import { useGamificationStore } from "@/store/gamification.store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface NavTabButtonProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  hasNotification?: boolean;
  onClick: () => void;
}

function NavTabButton({
  icon,
  label,
  active = false,
  hasNotification = false,
  onClick,
}: NavTabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex flex-col items-center justify-center gap-0.5 h-full min-h-[44px] w-full rounded-xl transition-colors cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground active:text-foreground"
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center w-8 h-6 rounded-lg transition-colors",
          active ? "bg-secondary/90" : ""
        )}
      >
        {icon}
        {hasNotification && (
          <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
        )}
      </div>
      <span
        className={cn(
          "text-[10px] font-mono leading-none tracking-tight",
          active ? "font-bold text-foreground" : "font-medium"
        )}
      >
        {label}
      </span>
    </button>
  );
}

/**
 * Mobile thumb-zone navigation dock with an elevated center (+) create button.
 */
export function MobileBottomNav() {
  const openCreate = useUIStore((s) => s.openCreate);
  const closeCreate = useUIStore((s) => s.closeCreate);
  const closeEdit = useUIStore((s) => s.closeEdit);
  const isCreateOpen = useUIStore((s) => s.isCreateOpen);
  const isSettingsOpen = useUIStore((s) => s.isSettingsOpen);
  const setSettingsOpen = useUIStore((s) => s.setSettingsOpen);
  const setShortcutsOpen = useUIStore((s) => s.setShortcutsOpen);
  const filterBy = useUIStore((s) => s.filterBy);
  const setFilterBy = useUIStore((s) => s.setFilterBy);
  const isMobileSearchOpen = useUIStore((s) => s.isMobileSearchOpen);
  const setMobileSearchOpen = useUIStore((s) => s.setMobileSearchOpen);

  const focusMode = useGamificationStore((s) => s.progression.focusMode);
  const isChallengesOpen = useGamificationStore((s) => s.isChallengesOpen);
  const setChallengesOpen = useGamificationStore((s) => s.setChallengesOpen);
  const isAchievementsOpen = useGamificationStore((s) => s.isAchievementsOpen);
  const setAchievementsOpen = useGamificationStore((s) => s.setAchievementsOpen);
  const isAnalyticsOpen = useGamificationStore((s) => s.isAnalyticsOpen);
  const setAnalyticsOpen = useGamificationStore((s) => s.setAnalyticsOpen);
  const dailyChallenges = useGamificationStore((s) => s.progression.dailyChallenges);
  const weeklyChallenge = useGamificationStore((s) => s.progression.weeklyChallenge);

  const reducedMotion = useReducedMotion();

  const hasClaimable =
    dailyChallenges.some((c) => c.completed && !c.claimed) ||
    Boolean(weeklyChallenge?.completed && !weeklyChallenge.claimed);

  const closeAllPanels = () => {
    closeCreate();
    closeEdit();
    setSettingsOpen(false);
    setShortcutsOpen(false);
    setChallengesOpen(false);
    setAchievementsOpen(false);
    setAnalyticsOpen(false);
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  const isOnWorkspace =
    !isChallengesOpen &&
    !isAnalyticsOpen &&
    !isAchievementsOpen &&
    !isSettingsOpen &&
    !isCreateOpen;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden glass-panel border-t border-border/70 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.45)]">
      <nav aria-label="Mobile bottom menu" className="max-w-lg mx-auto px-2">
        <div className="grid grid-cols-5 items-center h-16">
          {/* Slot 1: Counters / All */}
          {focusMode ? (
            <NavTabButton
              icon={<LayoutGrid className="w-[18px] h-[18px] stroke-[2]" />}
              label="All"
              active={isOnWorkspace && filterBy === "all"}
              onClick={() => {
                closeAllPanels();
                setFilterBy("all");
                scrollToTop();
              }}
            />
          ) : (
            <NavTabButton
              icon={<LayoutGrid className="w-[18px] h-[18px] stroke-[2]" />}
              label="Counters"
              active={isOnWorkspace}
              onClick={() => {
                closeAllPanels();
                scrollToTop();
              }}
            />
          )}

          {/* Slot 2: Rituals (Normal) or Pinned (Focus Mode) */}
          {focusMode ? (
            <NavTabButton
              icon={
                <Bookmark
                  className={cn(
                    "w-[18px] h-[18px] stroke-[2]",
                    filterBy === "pinned" && "text-indigo-500 fill-indigo-500/20"
                  )}
                />
              }
              label="Pinned"
              active={isOnWorkspace && filterBy === "pinned"}
              onClick={() => {
                closeAllPanels();
                setFilterBy("pinned");
                scrollToTop();
              }}
            />
          ) : (
            <NavTabButton
              icon={<Target className="w-[18px] h-[18px] stroke-[2]" />}
              label="Rituals"
              active={isChallengesOpen}
              hasNotification={hasClaimable}
              onClick={() => {
                closeAllPanels();
                setChallengesOpen(true);
              }}
            />
          )}

          {/* Slot 3: Center Bottom (+) Create Action */}
          <div className="relative flex items-center justify-center h-full">
            <motion.button
              type="button"
              whileTap={reducedMotion ? undefined : { scale: 0.9 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              onClick={() => {
                closeAllPanels();
                openCreate();
              }}
              aria-label="Create new counter"
              title="Create new counter"
              className="relative -mt-5 w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 ring-4 ring-background flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus className="w-6 h-6 stroke-[2.75]" />
            </motion.button>
          </div>

          {/* Slot 4: Stats (Normal) or Search (Focus Mode) */}
          {focusMode ? (
            <NavTabButton
              icon={<Search className="w-[18px] h-[18px] stroke-[2]" />}
              label="Search"
              active={isMobileSearchOpen}
              onClick={() => {
                closeAllPanels();
                setMobileSearchOpen(!isMobileSearchOpen);
                scrollToTop();
              }}
            />
          ) : (
            <NavTabButton
              icon={<BarChart3 className="w-[18px] h-[18px] stroke-[2]" />}
              label="Stats"
              active={isAnalyticsOpen}
              onClick={() => {
                closeAllPanels();
                setAnalyticsOpen(true);
              }}
            />
          )}

          {/* Slot 5: Settings */}
          <NavTabButton
            icon={<SlidersHorizontal className="w-[18px] h-[18px] stroke-[2]" />}
            label="Settings"
            active={isSettingsOpen}
            onClick={() => {
              closeAllPanels();
              setSettingsOpen(true);
            }}
          />
        </div>
      </nav>
    </div>
  );
}
