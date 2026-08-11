import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPinned, ArrowUpDown, CalendarDays, BusFront, ShieldCheck, Armchair } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import CityPickerSheet from "../components/journey/CityPickerSheet";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { cityById } from "../data/cities";
import { findCorridor } from "../data/intercityRoutes";

const todayStr = () => new Date().toISOString().slice(0, 10);

const CityField = ({ label, city, onClick }) => (
  <button
    onClick={onClick}
    className="flex min-h-16 w-full items-center gap-3 rounded-xl border border-ink-200 bg-white px-3 py-3 text-left transition hover:border-brand-300 dark:border-ink-800 dark:bg-ink-900"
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
      <div className="mx-auto grid w-full max-w-5xl gap-6 p-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.6fr)] lg:p-8">
        <div className="space-y-4">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
              <BusFront size={21} />
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-50">Book your next city</h2>
            <p className="mt-1 text-sm leading-6 text-ink-500">Compare STC, VIP and OA departures, choose a seat and keep the ticket on your phone.</p>
          </div>

          <Card className="relative space-y-2 p-3 sm:p-4">
          <CityField label="From" city={fromCity} onClick={() => setPicker("from")} />
          <CityField label="To" city={toCity} onClick={() => setPicker("to")} />
          <button
            onClick={() => {
              setFromId(toId);
              setToId(fromId);
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 rounded-xl border border-ink-200 bg-white p-2.5 text-ink-500 shadow-sm dark:border-ink-700 dark:bg-ink-950"
            aria-label="Swap origin and destination"
          >
            <ArrowUpDown size={14} />
          </button>
          </Card>

        <label className="flex min-h-16 items-center gap-3 rounded-xl border border-ink-200 bg-white px-3 py-3 dark:border-ink-800 dark:bg-ink-900">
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

        <p className="text-center text-[11px] text-ink-400">
          STC, VIP and OA Travel & Tours corridors between major cities.
        </p>
        </div>

        <Card className="h-fit bg-ink-50 dark:bg-ink-900">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">How booking works</p>
          <div className="mt-4 space-y-4">
            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm dark:bg-ink-800"><BusFront size={17} /></div>
              <div><p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Compare departures</p><p className="mt-0.5 text-xs leading-5 text-ink-500">See available operators, times and prices.</p></div>
            </div>
            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm dark:bg-ink-800"><Armchair size={17} /></div>
              <div><p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Choose your seat</p><p className="mt-0.5 text-xs leading-5 text-ink-500">Pick an available seat before checkout.</p></div>
            </div>
            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm dark:bg-ink-800"><ShieldCheck size={17} /></div>
              <div><p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Keep your e-ticket</p><p className="mt-0.5 text-xs leading-5 text-ink-500">Your QR ticket stays in the wallet.</p></div>
            </div>
          </div>
        </Card>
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
