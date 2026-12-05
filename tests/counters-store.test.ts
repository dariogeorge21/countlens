import { describe, it, expect, beforeEach } from "vitest";
import { useCountersStore } from "@/store/counters.store";
import { useUIStore } from "@/store/ui.store";
import { repository } from "@/lib/storage/db";

describe("Counters Store Fresh Load & UI State", () => {
  beforeEach(async () => {
    await repository.clearAll();
    useCountersStore.setState({
      counters: [],
      isHydrated: false,
      storageStatus: "idle",
    });
    useUIStore.setState({
      searchQuery: "",
      sortBy: "manual",
      filterBy: "all",
      isCreateOpen: false,
      isMobileSearchOpen: false,
    });
  });

  it("hydrates to an empty counter list on a fresh browser without seeding starter counters", async () => {
    await useCountersStore.getState().hydrate();

    const state = useCountersStore.getState();
    expect(state.isHydrated).toBe(true);
    expect(state.counters).toEqual([]);
    expect(await repository.getAllCounters()).toEqual([]);
  });

  it("persists user-created counters and returns to empty state after clearAll", async () => {
    await useCountersStore.getState().hydrate();
    const created = useCountersStore.getState().addCounter({ name: "Focus Reps" });

    expect(useCountersStore.getState().counters).toHaveLength(1);
    expect(useCountersStore.getState().counters[0]?.id).toBe(created.id);

    await useCountersStore.getState().hydrate();
    expect(useCountersStore.getState().counters).toHaveLength(1);

    await useCountersStore.getState().clearAll();
    expect(useCountersStore.getState().counters).toEqual([]);

    await useCountersStore.getState().hydrate();
    expect(useCountersStore.getState().counters).toEqual([]);
  });

  it("toggles mobile search and create modal state cleanly", () => {
    expect(useUIStore.getState().isMobileSearchOpen).toBe(false);
    useUIStore.getState().toggleMobileSearch();
    expect(useUIStore.getState().isMobileSearchOpen).toBe(true);
    useUIStore.getState().setMobileSearchOpen(false);
    expect(useUIStore.getState().isMobileSearchOpen).toBe(false);

    useUIStore.getState().openCreate();
    expect(useUIStore.getState().isCreateOpen).toBe(true);
    useUIStore.getState().closeCreate();
    expect(useUIStore.getState().isCreateOpen).toBe(false);
  });
});
