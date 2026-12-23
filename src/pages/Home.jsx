import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowUpDown, MapPin, Calculator, Map, TicketCheck, WalletCards } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import StationPickerSheet from "../components/journey/StationPickerSheet";
import JourneyResultCard from "../components/journey/JourneyResultCard";
import IntercityPlanCard from "../components/journey/IntercityPlanCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Toast from "../components/ui/Toast";
import TransitScene from "../components/home/TransitScene";
import { stationById } from "../data/stations";
import { planJourney } from "../data/journeyPlanner";
import { useWalletStore } from "../store/walletStore";

const StationField = ({ label, station, onClick }) => (
  <button
    onClick={onClick}
    className="flex min-h-16 w-full items-center gap-3 rounded-xl border border-ink-200 bg-white px-3 py-3 text-left transition hover:border-brand-300 hover:bg-brand-50/40 dark:border-ink-800 dark:bg-ink-900"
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
    const result = boardVehicle({
      routeId: leg.route.id,
      routeName: `${boardStation.name} → ${alightStation.name}`,
      mode: leg.route.mode,
      boardStationName: boardStation.name,
      alightStationId: alightStation.id,
      alightStationName: alightStation.name,
      fare: leg.fare,
      durationMins: leg.durationMins,
    });
    setToast(
      result.ok
        ? "You're on board. Pay when the mate comes round."
        : "Pay the fare for your current ride before boarding another."
    );
  };

  return (
    <AppShell title="Plan a journey" fullBleed>
      <section className="border-b border-ink-200/80 bg-white px-4 py-7 dark:border-ink-800 dark:bg-ink-950 lg:px-8 lg:py-10">
        <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.82fr)] lg:items-center">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold text-brand-700 dark:text-brand-300">
              <span className="h-2 w-2 rounded-full bg-brand-500" />
              Moving Ghana, one trip at a time
            </div>
            <h2 className="max-w-2xl text-3xl font-bold tracking-[-0.035em] text-ink-900 dark:text-ink-50 sm:text-4xl lg:text-5xl">
              Your next ride, clearly planned.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-ink-500 dark:text-ink-400 sm:text-base">
              Find trotros, Metro Mass buses and intercity coaches, then pay or book from one simple transit wallet.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:max-w-lg sm:gap-3">
              <div className="rounded-xl border border-ink-200 bg-ink-50 p-3 dark:border-ink-800 dark:bg-ink-900">
                <Map size={16} className="mb-2 text-brand-600" />
                <p className="text-xs font-semibold text-ink-700 dark:text-ink-200">Live routes</p>
              </div>
              <div className="rounded-xl border border-ink-200 bg-ink-50 p-3 dark:border-ink-800 dark:bg-ink-900">
                <WalletCards size={16} className="mb-2 text-brand-600" />
                <p className="text-xs font-semibold text-ink-700 dark:text-ink-200">Pay onboard</p>
              </div>
              <div className="rounded-xl border border-ink-200 bg-ink-50 p-3 dark:border-ink-800 dark:bg-ink-900">
                <TicketCheck size={16} className="mb-2 text-brand-600" />
                <p className="text-xs font-semibold text-ink-700 dark:text-ink-200">Book coaches</p>
              </div>
            </div>
          </div>

          <TransitScene />
        </div>
      </section>

      <section className="px-4 py-6 lg:px-8 lg:py-8">
        <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(360px,1.18fr)]">
          <div>
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Journey planner</p>
              <h3 className="mt-1 text-xl font-bold text-ink-900 dark:text-ink-50">Where are you going?</h3>
            </div>
            <Card className="relative space-y-2 p-3 sm:p-4">
              <StationField label="From" station={fromStation} onClick={() => setPicker("from")} />
              <StationField label="To" station={toStation} onClick={() => setPicker("to")} />
              <button
                onClick={handleSwap}
                disabled={!fromId || !toId}
                className="absolute right-6 top-1/2 -translate-y-1/2 rounded-xl border border-ink-200 bg-white p-2.5 text-ink-500 shadow-sm transition hover:border-brand-300 disabled:opacity-40 dark:border-ink-700 dark:bg-ink-950"
                aria-label="Swap departure and destination"
              >
                <ArrowUpDown size={15} />
              </button>
            </Card>

            <Button className="mt-3 w-full" disabled={!fromId || !toId} onClick={handleSearch}>
              Find journeys <ArrowRight size={16} />
            </Button>

            <Link to="/fares" className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
              <Calculator size={14} /> Check a fare first
            </Link>
          </div>

          <div className="min-w-0">
            {!plan && (
              <Card className="flex min-h-64 flex-col items-center justify-center border-dashed bg-white/60 text-center dark:bg-ink-900/60">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
                  <Map size={21} />
                </div>
                <p className="mt-4 text-sm font-semibold text-ink-800 dark:text-ink-100">Routes will appear here</p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-ink-400">Choose where you are coming from and where you want to go.</p>
              </Card>
            )}

            {plan?.type === "urban" && (
              <div className="grid gap-3 sm:grid-cols-2">
                {plan.options.length === 0 ? (
                  <Card className="col-span-2 text-center text-sm text-ink-400">
                    No trotro or Metro Mass route found between these stops yet. Try a nearby station.
                  </Card>
                ) : (
                  plan.options.map((option, i) => (
                    <JourneyResultCard key={i} option={option} onBoard={handleBoard} />
                  ))
                )}
              </div>
            )}

            {plan?.type === "intercity" && <IntercityPlanCard plan={plan} />}

            {plan?.type === "unsupported" && (
              <Card className="text-center text-sm text-ink-400">
                No route mapped between {plan.origin.name} and {plan.dest.name} yet.
              </Card>
            )}
          </div>
        </div>
      </section>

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
