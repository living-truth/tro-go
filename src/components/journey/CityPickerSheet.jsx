import { X, MapPinned } from "lucide-react";
import { CITIES } from "../../data/cities";

const CityPickerSheet = ({ title = "Choose a city", excludeId, onSelect, onClose }) => (
  <div className="fixed inset-0 z-30 flex justify-center bg-ink-950/50 md:items-center md:p-4">
    <div className="flex h-full w-full flex-col bg-white dark:bg-ink-950 md:h-auto md:max-h-[80vh] md:max-w-md md:rounded-3xl md:shadow-2xl">
      <div className="flex items-center gap-2 border-b border-ink-100 px-4 py-3 dark:border-ink-800">
        <button onClick={onClose} className="rounded-full p-1.5 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800">
          <X size={18} />
        </button>
        <h2 className="text-base font-semibold text-ink-900 dark:text-ink-50">{title}</h2>
      </div>
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {CITIES.filter((c) => c.id !== excludeId).map((city) => (
          <button
            key={city.id}
            onClick={() => onSelect(city.id)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-ink-100 dark:hover:bg-ink-800"
          >
            <MapPinned size={16} className="shrink-0 text-brand-500" />
            <div>
              <p className="text-sm font-medium text-ink-800 dark:text-ink-100">{city.name}</p>
              <p className="text-xs text-ink-400">{city.region}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  </div>
);

export default CityPickerSheet;
