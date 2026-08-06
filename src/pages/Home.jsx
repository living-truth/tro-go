import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpDown, MapPin, Calculator } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import StationPickerSheet from "../components/journey/StationPickerSheet";
import JourneyResultCard from "../components/journey/JourneyResultCard";
import IntercityPlanCard from "../components/journey/IntercityPlanCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Toast from "../components/ui/Toast";
import { stationById } from "../data/stations";
import { planJourney } from "../data/journeyPlanner";
import { useWalletStore } from "../store/walletStore";

const StationField = ({ label, station, onClick }) => (
  <button
    onClick={onClick}
    className="flex w-full items-center gap-3 rounded-xl border border-ink-100 bg-ink-50 px-3 py-3 text-left transition hover:border-brand-300 dark:border-ink-800 dark:bg-ink-900"
  >
    <MapPin size={16} className="shrink-0 text-brand-500" />
    <div className="min-w-0">
      <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">{label}</p>
      <p className="truncate text-sm font-semibold text-ink-900 dark:text-ink-50">
        {station ? station.name : "Choose a station"}
      </p>
    </div>
  </button>
);

const Home = () => {
  const [searchParams] = useSearchParams();
  const [fromId, setFromId] = useState(searchParams.get("from") || "circle");
  const [toId, setToId] = useState(null);
  const [picker, setPicker] = useState(null); // 'from' | 'to' | null
  const [plan, setPlan] = useState(null);
  const [toast, setToast] = useState(null);
  const boardVehicle = useWalletStore((s) => s.boardVehicle);

  const fromStation = fromId ? stationById(fromId) : null;
  const toStation = toId ? stationById(toId) : null;

  const handleSelect = (stationId) => {
    if (picker === "from") setFromId(stationId);
    if (picker === "to") setToId(stationId);
    setPicker(null);
  };

  const handleSwap = () => {
    setFromId(toId);
    setToId(fromId);
  };

  const handleSearch = () => {
    if (!fromId || !toId) return;
    setPlan(planJourney(fromId, toId));
  };

  const handleBoard = (leg) => {
    const boardStation = stationById(leg.boardId);
    const alightStation = stationById(leg.alightId);
    boardVehicle({
      routeId: leg.route.id,
      routeName: `${boardStation.name} → ${alightStation.name}`,
      mode: leg.route.mode,
      boardStationName: boardStation.name,
      alightStationId: alightStation.id,
      alightStationName: alightStation.name,
      fare: leg.fare,
      durationMins: leg.durationMins,
    });
    setToast("You're on board — pay when the mate comes round.");
  };

  return (
    <AppShell title="Plan a journey" fullBleed>
      <div className="border-b border-ink-100 bg-ink-50 px-4 pb-8 pt-6 dark:border-ink-800 dark:bg-ink-900 lg:px-6 lg:pb-10 lg:pt-10">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold text-ink-900 dark:text-ink-50 lg:text-3xl">Where to?</h2>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Trotro, Metro Mass and intercity coaches — one search.</p>
        </div>
      </div>

      <div className="mx-auto -mt-4 w-full max-w-2xl px-4 pb-4 lg:px-6">
        <Card className="relative space-y-2">
          <StationField label="From" station={fromStation} onClick={() => setPicker("from")} />
          <StationField label="To" station={toStation} onClick={() => setPicker("to")} />
          <button
            onClick={handleSwap}
            disabled={!fromId || !toId}
            className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full border border-ink-200 bg-white p-2 text-ink-500 shadow-sm transition hover:border-brand-300 disabled:opacity-40 dark:border-ink-700 dark:bg-ink-950"
          >
            <ArrowUpDown size={14} />
          </button>
        </Card>

        <Button className="mt-3 w-full" disabled={!fromId || !toId} onClick={handleSearch}>
          Find journeys
        </Button>

        <Link to="/fares" className="mt-3 flex items-center justify-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
          <Calculator size={14} /> Just need a fare estimate?
        </Link>

        {plan?.type === "urban" && (
          <div className="mt-4 space-y-3 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
            {plan.options.length === 0 ? (
              <p className="col-span-2 text-center text-sm text-ink-400">
                No trotro/MMT route found between these stops yet — try a nearby station.
              </p>
            ) : (
              plan.options.map((option, i) => (
                <JourneyResultCard key={i} option={option} onBoard={handleBoard} />
              ))
            )}
          </div>
        )}

        {plan?.type === "intercity" && (
          <div className="mt-4">
            <IntercityPlanCard plan={plan} />
          </div>
        )}

        {plan?.type === "unsupported" && (
          <p className="mt-4 text-center text-sm text-ink-400">
            No route mapped between {plan.origin.name} and {plan.dest.name} yet.
          </p>
        )}
      </div>

      {picker && (
        <StationPickerSheet
          title={picker === "from" ? "Where from?" : "Where to?"}
          onSelect={handleSelect}
          onClose={() => setPicker(null)}
        />
      )}

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </AppShell>
  );
};

export default Home;
