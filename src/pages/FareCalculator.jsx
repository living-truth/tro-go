import { useMemo, useState } from "react";
import { MapPin, ArrowUpDown } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import StationPickerSheet from "../components/journey/StationPickerSheet";
import Card from "../components/ui/Card";
import ModeBadge from "../components/ui/ModeBadge";
import { stationById } from "../data/stations";
import { roadDistanceKm } from "../data/geo";
import { trotroFare, mmtFare, intercityFare } from "../data/fares";
import { findCorridor } from "../data/intercityRoutes";

const StationField = ({ label, station, onClick }) => (
  <button
    onClick={onClick}
    className="flex w-full items-center gap-3 rounded-xl border border-ink-100 bg-ink-50 px-3 py-3 text-left dark:border-ink-800 dark:bg-ink-900"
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

const FareCalculator = () => {
  const [fromId, setFromId] = useState("kaneshie");
  const [toId, setToId] = useState("circle");
  const [picker, setPicker] = useState(null);

  const fromStation = fromId ? stationById(fromId) : null;
  const toStation = toId ? stationById(toId) : null;

  const result = useMemo(() => {
    if (!fromStation || !toStation || fromStation.id === toStation.id) return null;

    if (fromStation.cityId === toStation.cityId) {
      const distanceKm = roadDistanceKm(fromStation, toStation);
      return {
        type: "urban",
        distanceKm,
        fares: [
          { mode: "trotro", amount: trotroFare(distanceKm) },
          { mode: "mmt", amount: mmtFare(distanceKm) },
        ],
      };
    }

    const corridor = findCorridor(fromStation.cityId, toStation.cityId);
    if (!corridor) return { type: "unsupported" };
    return {
      type: "intercity",
      distanceKm: corridor.distanceKm,
      fares: Object.keys(corridor.operators).map((op) => ({
        operator: op,
        amount: intercityFare(corridor.distanceKm, op),
      })),
    };
  }, [fromStation, toStation]);

  return (
    <AppShell title="Fare calculator">
      <div className="mx-auto w-full max-w-2xl space-y-4 p-4 lg:p-6">
        <div className="relative space-y-2">
          <StationField label="From" station={fromStation} onClick={() => setPicker("from")} />
          <StationField label="To" station={toStation} onClick={() => setPicker("to")} />
          <button
            onClick={() => {
              setFromId(toId);
              setToId(fromId);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-ink-200 bg-white p-2 text-ink-500 shadow-sm dark:border-ink-700 dark:bg-ink-950"
          >
            <ArrowUpDown size={14} />
          </button>
        </div>

        {result?.type === "urban" && (
          <Card>
            <p className="mb-3 text-xs text-ink-400">~{result.distanceKm.toFixed(1)} km by road</p>
            <div className="space-y-2">
              {result.fares.map((f) => (
                <div key={f.mode} className="flex items-center justify-between">
                  <ModeBadge mode={f.mode} />
                  <span className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                    GHS {f.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {result?.type === "intercity" && (
          <Card>
            <p className="mb-3 text-xs text-ink-400">~{result.distanceKm} km by road</p>
            <div className="space-y-2">
              {result.fares.map((f) => (
                <div key={f.operator} className="flex items-center justify-between">
                  <ModeBadge operator={f.operator} />
                  <span className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                    GHS {f.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {result?.type === "unsupported" && (
          <p className="text-center text-sm text-ink-400">No corridor mapped between these cities yet.</p>
        )}

        {!result && (
          <p className="text-center text-sm text-ink-400">Choose two different stations to see fare estimates.</p>
        )}

        <p className="text-center text-[11px] text-ink-300 dark:text-ink-600">
          Estimates based on distance — actual trotro fares are set by drivers/mates and can vary.
        </p>
      </div>

      {picker && (
        <StationPickerSheet
          title={picker === "from" ? "Where from?" : "Where to?"}
          onSelect={(id) => {
            if (picker === "from") setFromId(id);
            else setToId(id);
            setPicker(null);
          }}
          onClose={() => setPicker(null)}
        />
      )}
    </AppShell>
  );
};

export default FareCalculator;
