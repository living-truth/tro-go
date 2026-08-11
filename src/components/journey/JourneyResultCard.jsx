import { ArrowRight, Clock, Star } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import ModeBadge from "../ui/ModeBadge";
import { useSavedStore } from "../../store/savedStore";

const LegRow = ({ leg }) => {
  const boardName = leg.route.stops.find((s) => s.id === leg.boardId)?.name;
  const alightName = leg.route.stops.find((s) => s.id === leg.alightId)?.name;

  return (
    <div className="flex items-center gap-2 text-sm">
      <ModeBadge mode={leg.route.mode} />
      <span className="truncate text-ink-600 dark:text-ink-300">
        {boardName} → {alightName}
      </span>
    </div>
  );
};

const JourneyResultCard = ({ option, onBoard }) => {
  const toggleRoute = useSavedStore((s) => s.toggleRoute);
  const isSaved = useSavedStore((s) => s.isRouteSaved(option.legs[0].route.id));

  return (
    <Card className="flex h-full flex-col transition hover:border-brand-300 hover:shadow-[0_18px_36px_-28px_rgba(47,101,143,0.5)]">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex flex-col gap-1.5">
          {option.legs.map((leg, i) => (
            <LegRow key={i} leg={leg} />
          ))}
        </div>
        <button
          onClick={() => toggleRoute(option.legs[0].route.id)}
          className="p-1 text-ink-300 hover:text-brand-500"
          aria-label="Save route"
        >
          <Star size={16} fill={isSaved ? "currentColor" : "none"} className={isSaved ? "text-brand-500" : ""} />
        </button>
      </div>

      {option.transfers > 0 && (
        <p className="mb-3 text-xs text-ink-400">
          Transfer at <span className="font-medium text-ink-600 dark:text-ink-300">
            {option.legs[0].route.stops.find((s) => s.id === option.legs[0].alightId)?.name}
          </span>
        </p>
      )}

      <div className="mb-3 flex items-center gap-4 text-sm text-ink-500 dark:text-ink-400">
        <span className="flex items-center gap-1">
          <Clock size={14} /> {option.totalDurationMins} min
        </span>
        <span className="font-semibold text-ink-900 dark:text-ink-50">
          GHS {option.totalFare.toFixed(2)}
        </span>
      </div>

      <Button className="mt-auto w-full" onClick={() => onBoard(option.legs[0])}>
        Board this {option.legs[0].route.mode === "mmt" ? "bus" : "trotro"} <ArrowRight size={15} />
      </Button>
    </Card>
  );
};

export default JourneyResultCard;
