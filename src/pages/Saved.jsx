import { useNavigate } from "react-router-dom";
import { Star, MapPin, Route as RouteIcon } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import ModeBadge from "../components/ui/ModeBadge";
import { useSavedStore } from "../store/savedStore";
import { stationById } from "../data/stations";
import { urbanRouteById } from "../data/urbanRoutes";

const Saved = () => {
  const navigate = useNavigate();
  const savedStationIds = useSavedStore((s) => s.savedStationIds);
  const savedRouteIds = useSavedStore((s) => s.savedRouteIds);
  const toggleStation = useSavedStore((s) => s.toggleStation);
  const toggleRoute = useSavedStore((s) => s.toggleRoute);

  const stations = savedStationIds.map(stationById).filter(Boolean);
  const routes = savedRouteIds.map(urbanRouteById).filter(Boolean);

  return (
    <AppShell title="Saved">
      <div className="mx-auto w-full max-w-2xl space-y-5 p-4 lg:p-6">
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">
            <MapPin size={13} /> Stations
          </p>
          {stations.length === 0 ? (
            <p className="text-sm text-ink-400">
              Star a station from the map to save it here.
            </p>
          ) : (
            <div className="space-y-2">
              {stations.map((station) => (
                <Card key={station.id} className="flex items-center gap-3">
                  <button
                    onClick={() => navigate(`/?from=${station.id}`)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <MapPin size={16} className="shrink-0 text-brand-500" />
                    <span className="truncate text-sm font-medium text-ink-800 dark:text-ink-100">
                      {station.name}
                    </span>
                  </button>
                  <button onClick={() => toggleStation(station.id)} className="text-brand-500">
                    <Star size={16} fill="currentColor" />
                  </button>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">
            <RouteIcon size={13} /> Routes
          </p>
          {routes.length === 0 ? (
            <p className="text-sm text-ink-400">
              Star a route from your journey results to save it here.
            </p>
          ) : (
            <div className="space-y-2">
              {routes.map((route) => (
                <Card key={route.id} className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink-800 dark:text-ink-100">{route.name}</p>
                    <div className="mt-1">
                      <ModeBadge mode={route.mode} />
                    </div>
                  </div>
                  <button onClick={() => toggleRoute(route.id)} className="text-brand-500">
                    <Star size={16} fill="currentColor" />
                  </button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};

export default Saved;
