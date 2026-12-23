import { useMemo } from "react";
import { useParams, useSearchParams, useNavigate, Link } from "react-router-dom";
import { CalendarDays, Clock, Users, ChevronLeft } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ModeBadge from "../components/ui/ModeBadge";
import { corridorById, getTripsForCorridor, nextTravelDate } from "../data/intercityRoutes";
import { hasDeparted, isValidDate, todayStr } from "../lib/serviceDate";
import { heldSeats, useWalletStore } from "../store/walletStore";

const BookingResults = () => {
  const { corridorId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const tickets = useWalletStore((s) => s.tickets);
  const dateParam = searchParams.get("date");
  const direction = searchParams.get("direction") === "return" ? "return" : "outbound";

  const corridor = corridorById(corridorId);
  const date = isValidDate(dateParam) || !corridor ? dateParam : nextTravelDate(corridor);
  const trips = useMemo(
    () =>
      getTripsForCorridor(corridorId, date, direction)
        .filter((trip) => !hasDeparted(trip.date, trip.departureTime))
        .map((trip) => ({ ...trip, seatsAvailable: trip.seatsAvailable - heldSeats(tickets, trip.id).length })),
    [corridorId, date, direction, tickets]
  );

  if (!corridor) {
    return (
      <AppShell title="Trips">
        <p className="p-4 text-center text-sm text-ink-400">Route not found.</p>
      </AppShell>
    );
  }

  const fromCity = direction === "outbound" ? corridor.originCity : corridor.destCity;
  const toCity = direction === "outbound" ? corridor.destCity : corridor.originCity;

  return (
    <AppShell title="Available trips">
      <div className="mx-auto w-full max-w-3xl space-y-3 p-4 lg:p-6">
        <Link to="/booking" className="flex items-center gap-1 text-sm font-medium text-ink-500 dark:text-ink-400">
          <ChevronLeft size={15} /> Change search
        </Link>

        <div>
          <p className="text-base font-semibold text-ink-900 dark:text-ink-50">
            {fromCity.name} → {toCity.name}
          </p>
          <p className="text-xs text-ink-400">{corridor.distanceKm} km</p>
        </div>

        <label className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white px-3 py-3 dark:border-ink-800 dark:bg-ink-900">
          <CalendarDays size={16} className="shrink-0 text-brand-500" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">Travel date</p>
            <input
              type="date"
              min={todayStr()}
              value={date}
              onChange={(e) => e.target.value && setSearchParams({ date: e.target.value, direction }, { replace: true })}
              className="w-full bg-transparent text-sm font-semibold text-ink-900 outline-none dark:text-ink-50"
            />
          </div>
        </label>

        {trips.length === 0 && <p className="py-6 text-center text-sm text-ink-400">No more departures on this date. Try another day.</p>}

        {trips.map((trip) => (
          <Card key={trip.id}>
            <div className="mb-2 flex items-center justify-between">
              <ModeBadge operator={trip.operator} />
              <span className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                GHS {trip.fare.toFixed(2)}
              </span>
            </div>
            <div className="mb-2 flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-ink-900 dark:text-ink-50">{trip.departureTime}</p>
                <p className="text-xs text-ink-400">{trip.fromStation.name}</p>
              </div>
              <div className="flex flex-1 items-center px-3">
                <div className="h-px flex-1 bg-ink-200 dark:bg-ink-700" />
                <Clock size={13} className="mx-1.5 text-ink-300" />
                <div className="h-px flex-1 bg-ink-200 dark:bg-ink-700" />
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-ink-900 dark:text-ink-50">{trip.arrivalTime}</p>
                <p className="text-xs text-ink-400">{trip.toStation.name}</p>
              </div>
            </div>
            <div className="mb-3 flex items-center gap-1.5 text-xs text-ink-400">
              <Users size={13} />
              {trip.seatsAvailable} seats available
            </div>
            <Button
              className="w-full"
              disabled={trip.seatsAvailable === 0}
              onClick={() => navigate("/booking/seats", { state: { trip } })}
            >
              {trip.seatsAvailable === 0 ? "Fully booked" : "Select seat"}
            </Button>
          </Card>
        ))}
      </div>
    </AppShell>
  );
};

export default BookingResults;
