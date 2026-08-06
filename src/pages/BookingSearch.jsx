import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPinned, ArrowUpDown, CalendarDays } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import CityPickerSheet from "../components/journey/CityPickerSheet";
import Button from "../components/ui/Button";
import { cityById } from "../data/cities";
import { findCorridor } from "../data/intercityRoutes";

const todayStr = () => new Date().toISOString().slice(0, 10);

const CityField = ({ label, city, onClick }) => (
  <button
    onClick={onClick}
    className="flex w-full items-center gap-3 rounded-xl border border-ink-100 bg-ink-50 px-3 py-3 text-left dark:border-ink-800 dark:bg-ink-900"
  >
    <MapPinned size={16} className="shrink-0 text-brand-500" />
    <div className="min-w-0">
      <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">{label}</p>
      <p className="truncate text-sm font-semibold text-ink-900 dark:text-ink-50">
        {city ? city.name : "Choose a city"}
      </p>
    </div>
  </button>
);

const BookingSearch = () => {
  const navigate = useNavigate();
  const [fromId, setFromId] = useState("accra");
  const [toId, setToId] = useState("kumasi");
  const [date, setDate] = useState(todayStr());
  const [picker, setPicker] = useState(null);
  const [error, setError] = useState(null);

  const fromCity = cityById(fromId);
  const toCity = cityById(toId);

  const handleSearch = () => {
    const corridor = findCorridor(fromId, toId);
    if (!corridor) {
      setError(`No STC/VIP/OA route mapped between ${fromCity.name} and ${toCity.name} yet.`);
      return;
    }
    setError(null);
    const direction = corridor.origin === fromId ? "outbound" : "return";
    navigate(`/booking/${corridor.id}?date=${date}&direction=${direction}`);
  };

  return (
    <AppShell title="Book intercity">
      <div className="mx-auto w-full max-w-2xl space-y-4 p-4 lg:p-6">
        <div className="relative space-y-2">
          <CityField label="From" city={fromCity} onClick={() => setPicker("from")} />
          <CityField label="To" city={toCity} onClick={() => setPicker("to")} />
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

        <label className="flex items-center gap-3 rounded-xl border border-ink-100 bg-ink-50 px-3 py-3 dark:border-ink-800 dark:bg-ink-900">
          <CalendarDays size={16} className="shrink-0 text-brand-500" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">Travel date</p>
            <input
              type="date"
              min={todayStr()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-ink-900 outline-none dark:text-ink-50"
            />
          </div>
        </label>

        {error && <p className="text-sm text-ruby-600">{error}</p>}

        <Button className="w-full" onClick={handleSearch} disabled={fromId === toId}>
          Search buses
        </Button>

        <p className="text-center text-[11px] text-ink-300 dark:text-ink-600">
          STC, VIP and OA Travel & Tours corridors between major cities.
        </p>
      </div>

      {picker && (
        <CityPickerSheet
          title={picker === "from" ? "Traveling from" : "Traveling to"}
          excludeId={picker === "from" ? toId : fromId}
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

export default BookingSearch;
