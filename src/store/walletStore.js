import { create } from "zustand";
import { persist } from "zustand/middleware";
import { hasDeparted } from "../lib/serviceDate";

const STARTING_BALANCE = 45;

const MOMO_PROVIDERS = ["MTN MoMo", "Telecel Cash", "AirtelTigo Money"];

let txCounter = 0;
const nextTxId = () => `tx-${Date.now()}-${txCounter++}`;

// getRandomValues rather than randomUUID: it also works over plain http, which
// is how the dev server's network URL is opened on a phone.
const TICKET_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newTicketId = () =>
  `TKT-${Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => TICKET_CHARS[b % 32]).join("")}`;

/** Seats this wallet already holds on a trip. */
export const heldSeats = (tickets, tripId) =>
  tickets.filter((t) => t.tripId === tripId).map((t) => t.seatNumber);

// Version 0 ids could repeat across trips. The first ticket keeps its id so
// old links still open; later duplicates get a new one.
const migrateWallet = (state, version) => {
  if (version >= 1 || !state) return state;
  const seen = new Set();
  const tickets = (state.tickets ?? []).map((t) => {
    const ticket = seen.has(t.id) ? { ...t, id: newTicketId() } : t;
    seen.add(ticket.id);
    return ticket;
  });
  return { ...state, tickets };
};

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
       * seated, which is what `payActiveFare` is for. An unpaid ride has to be
       * settled before the next one, otherwise its fare would be lost.
       */
      boardVehicle({ routeId, routeName, mode, boardStationName, alightStationId, alightStationName, fare, durationMins }) {
        const current = get().activeBoarding;
        if (current && !current.paid) return { ok: false, reason: "unpaid-fare" };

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
        return { ok: true };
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
        if (hasDeparted(trip.date, trip.departureTime)) return { ok: false, reason: "departed" };
        if (trip.takenSeats.has(seatNumber) || heldSeats(get().tickets, trip.id).includes(seatNumber)) {
          return { ok: false, reason: "seat-taken" };
        }
        if (!get().canAfford(trip.fare)) return { ok: false, reason: "insufficient" };

        const ticket = {
          id: newTicketId(),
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
      version: 1,
      migrate: migrateWallet,
    }
  )
);

export { MOMO_PROVIDERS };
