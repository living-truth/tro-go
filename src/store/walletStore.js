import { create } from "zustand";
import { persist } from "zustand/middleware";

const STARTING_BALANCE = 45;

const MOMO_PROVIDERS = ["MTN MoMo", "Telecel Cash", "AirtelTigo Money"];

let txCounter = 0;
const nextTxId = () => `tx-${Date.now()}-${txCounter++}`;

export const useWalletStore = create(
  persist(
    (set, get) => ({
      balance: STARTING_BALANCE,
      transactions: [],
      activeBoarding: null, // { vehicleId, routeId, routeName, mode, boardedStationId, fare, boardedAt }

      topUp(amount, provider) {
        const tx = {
          id: nextTxId(),
          type: "topup",
          amount,
          label: `Top-up via ${provider}`,
          timestamp: Date.now(),
        };
        set((state) => ({
          balance: Math.round((state.balance + amount) * 100) / 100,
          transactions: [tx, ...state.transactions],
        }));
        return tx;
      },

      canAfford(amount) {
        return get().balance >= amount;
      },

      /**
       * Boarding is free and instant — like actually getting on a trotro,
       * nobody stops you at a gate. The mate collects the fare once you're
       * seated, which is what `payActiveFare` is for.
       */
      boardVehicle({ routeId, routeName, mode, boardStationName, alightStationId, alightStationName, fare, durationMins }) {
        set({
          activeBoarding: {
            routeId,
            routeName,
            mode,
            boardStationName,
            alightStationId,
            alightStationName,
            fare,
            durationMins,
            paid: false,
            boardedAt: Date.now(),
          },
        });
      },

      /** The mate's come round — pay the fare for the current ride. */
      payActiveFare() {
        const { activeBoarding } = get();
        if (!activeBoarding || activeBoarding.paid) return { ok: false, reason: "no-active-fare" };
        if (!get().canAfford(activeBoarding.fare)) return { ok: false, reason: "insufficient" };

        const tx = {
          id: nextTxId(),
          type: "fare",
          amount: -activeBoarding.fare,
          label: `${activeBoarding.mode === "mmt" ? "Metro Mass" : "Trotro"} · ${activeBoarding.routeName}`,
          timestamp: Date.now(),
        };

        set((state) => ({
          balance: Math.round((state.balance - activeBoarding.fare) * 100) / 100,
          transactions: [tx, ...state.transactions],
          activeBoarding: { ...state.activeBoarding, paid: true },
        }));
        return { ok: true, tx };
      },

      endBoarding() {
        set({ activeBoarding: null });
      },

      /** Intercity seat booking: deduct fare, return a ticket record. */
      bookTrip(trip, seatNumber) {
        if (!get().canAfford(trip.fare)) return { ok: false, reason: "insufficient" };

        const ticket = {
          id: `TKT-${trip.id.slice(0, 6).toUpperCase()}-${seatNumber}`,
          tripId: trip.id,
          operator: trip.operator,
          fromCity: trip.fromCity.name,
          toCity: trip.toCity.name,
          fromStation: trip.fromStation.name,
          date: trip.date,
          departureTime: trip.departureTime,
          arrivalTime: trip.arrivalTime,
          seatNumber,
          fare: trip.fare,
          bookedAt: Date.now(),
        };

        const tx = {
          id: nextTxId(),
          type: "booking",
          amount: -trip.fare,
          label: `${trip.operator} · ${trip.fromCity.name} → ${trip.toCity.name} (seat ${seatNumber})`,
          timestamp: Date.now(),
        };

        set((state) => ({
          balance: Math.round((state.balance - trip.fare) * 100) / 100,
          transactions: [tx, ...state.transactions],
          tickets: [ticket, ...(state.tickets || [])],
        }));
        return { ok: true, ticket };
      },

      tickets: [],
    }),
    {
      name: "trogo-wallet",
    }
  )
);

export { MOMO_PROVIDERS };
