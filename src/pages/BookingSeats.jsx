import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import SeatMap from "../components/booking/SeatMap";
import Button from "../components/ui/Button";
import ModeBadge from "../components/ui/ModeBadge";
import { heldSeats, useWalletStore } from "../store/walletStore";

const BOOKING_ERRORS = {
  insufficient: "Insufficient wallet balance. Top up first.",
  "seat-taken": "That seat is already taken. Choose another one.",
  departed: "This coach has already left. Choose a later departure.",
};

const BookingSeats = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const trip = state?.trip;
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);
  const bookTrip = useWalletStore((s) => s.bookTrip);
  const balance = useWalletStore((s) => s.balance);
  const tickets = useWalletStore((s) => s.tickets);
  const takenSeats = useMemo(
    () => (trip ? new Set([...trip.takenSeats, ...heldSeats(tickets, trip.id)]) : new Set()),
    [trip, tickets]
  );

  if (!trip) {
    return (
      <AppShell title="Select seat">
        <p className="p-4 text-center text-sm text-ink-400">
          No trip selected. Go back to <button onClick={() => navigate("/booking")} className="font-semibold text-brand-600">booking</button>.
        </p>
      </AppShell>
    );
  }

  const insufficient = balance < trip.fare;

  const handleConfirm = () => {
    if (!selected) return;
    const result = bookTrip(trip, selected);
    if (!result.ok) {
      setError(BOOKING_ERRORS[result.reason]);
      return;
    }
    navigate(`/ticket/${result.ticket.id}`, { state: { ticket: result.ticket } });
  };

  return (
    <AppShell title="Select seat">
      <div className="mx-auto w-full max-w-xl space-y-4 p-4 lg:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink-900 dark:text-ink-50">
              {trip.fromCity.name} → {trip.toCity.name}
            </p>
            <p className="text-xs text-ink-400">
              {trip.date} · {trip.departureTime} departure
            </p>
          </div>
          <ModeBadge operator={trip.operator} />
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-ink-500 dark:text-ink-400">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-ink-300 dark:border-ink-600" /> Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-brand-500" /> Selected
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-ink-200 dark:bg-ink-800" /> Taken
          </span>
        </div>

        <SeatMap takenSeats={takenSeats} selected={selected} onSelect={setSelected} />

        {error && (
          <p className="flex items-center justify-center gap-1.5 text-sm font-medium text-ruby-600">
            <AlertTriangle size={14} /> {error}
          </p>
        )}

        <div className="rounded-xl bg-ink-50 px-4 py-3 dark:bg-ink-900">
          <div className="flex justify-between text-sm">
            <span className="text-ink-500 dark:text-ink-400">Seat</span>
            <span className="font-semibold text-ink-900 dark:text-ink-50">{selected ?? "—"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-500 dark:text-ink-400">Fare</span>
            <span className="font-semibold text-ink-900 dark:text-ink-50">GHS {trip.fare.toFixed(2)}</span>
          </div>
        </div>

        {insufficient && (
          <p className="text-center text-sm font-medium text-ruby-600">
            Wallet balance GHS {balance.toFixed(2)} is below the fare — top up before booking.
          </p>
        )}

        <Button className="w-full" disabled={!selected || insufficient} onClick={handleConfirm}>
          {selected ? `Pay GHS ${trip.fare.toFixed(2)} & book seat ${selected}` : "Choose a seat"}
        </Button>
      </div>
    </AppShell>
  );
};

export default BookingSeats;
