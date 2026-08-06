import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useSavedStore = create(
  persist(
    (set, get) => ({
      savedRouteIds: [],
      savedStationIds: [],

      isRouteSaved: (id) => get().savedRouteIds.includes(id),
      isStationSaved: (id) => get().savedStationIds.includes(id),

      toggleRoute(id) {
        set((state) => ({
          savedRouteIds: state.savedRouteIds.includes(id)
            ? state.savedRouteIds.filter((r) => r !== id)
            : [...state.savedRouteIds, id],
        }));
      },

      toggleStation(id) {
        set((state) => ({
          savedStationIds: state.savedStationIds.includes(id)
            ? state.savedStationIds.filter((s) => s !== id)
            : [...state.savedStationIds, id],
        }));
      },
    }),
    { name: "trogo-saved" }
  )
);
