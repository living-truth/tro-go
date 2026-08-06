import { useMemo, useState } from "react";
import { X, Search, MapPin } from "lucide-react";
import { STATIONS } from "../../data/stations";
import { CITIES } from "../../data/cities";

const StationPickerSheet = ({ title = "Choose a station", onSelect, onClose }) => {
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? STATIONS.filter((s) => s.name.toLowerCase().includes(q))
      : STATIONS;

    return CITIES.map((city) => ({
      city,
      stations: filtered.filter((s) => s.cityId === city.id),
    })).filter((g) => g.stations.length > 0);
  }, [query]);

  return (
    <div className="fixed inset-0 z-30 flex justify-center bg-ink-950/50 md:items-center md:p-4">
      <div className="flex h-full w-full flex-col bg-white dark:bg-ink-950 md:h-auto md:max-h-[80vh] md:max-w-md md:rounded-3xl md:shadow-2xl">
        <div className="flex items-center gap-2 border-b border-ink-100 px-4 py-3 dark:border-ink-800">
          <button onClick={onClose} className="rounded-full p-1.5 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800">
            <X size={18} />
          </button>
          <h2 className="text-base font-semibold text-ink-900 dark:text-ink-50">{title}</h2>
        </div>

        <div className="border-b border-ink-100 px-4 py-3 dark:border-ink-800">
          <div className="flex items-center gap-2 rounded-xl bg-ink-100 px-3 py-2 dark:bg-ink-800">
            <Search size={16} className="text-ink-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stations..."
              className="w-full bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-400 dark:text-ink-50"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 py-2">
          {grouped.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-ink-400">No stations match "{query}".</p>
          )}
          {grouped.map(({ city, stations }) => (
            <div key={city.id} className="mb-2">
              <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">
                {city.name}
              </p>
              {stations.map((station) => (
                <button
                  key={station.id}
                  onClick={() => onSelect(station.id)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-ink-100 dark:hover:bg-ink-800"
                >
                  <MapPin size={16} className="shrink-0 text-brand-500" />
                  <span className="text-sm font-medium text-ink-800 dark:text-ink-100">{station.name}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StationPickerSheet;
