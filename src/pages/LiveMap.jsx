import { useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import { Star } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import SegmentedControl from "../components/ui/SegmentedControl";
import ModeBadge from "../components/ui/ModeBadge";
import { CITIES } from "../data/cities";
import { STATIONS } from "../data/stations";
import { URBAN_ROUTES } from "../data/urbanRoutes";
import { useLiveFleet } from "../simulation/useLiveFleet";
import { vehiclePosition } from "../simulation/vehicleSimulation";
import { vehicleIcon, stationIcon } from "../components/map/mapIcons";
import { useSavedStore } from "../store/savedStore";

const MAP_CITIES = CITIES.filter((c) => URBAN_ROUTES.some((r) => r.cityId === c.id));

const LiveMap = () => {
  const [cityId, setCityId] = useState("accra");
  const fleet = useLiveFleet();
  const toggleStation = useSavedStore((s) => s.toggleStation);
  const isStationSaved = useSavedStore((s) => s.isStationSaved);

  const city = CITIES.find((c) => c.id === cityId);
  const cityRoutes = useMemo(() => URBAN_ROUTES.filter((r) => r.cityId === cityId), [cityId]);
  const cityStations = useMemo(() => STATIONS.filter((s) => s.cityId === cityId), [cityId]);
  const cityVehicles = useMemo(
    () => fleet.filter((v) => cityRoutes.some((r) => r.id === v.routeId)),
    [fleet, cityRoutes]
  );

  return (
    <AppShell title="Live map" fullBleed>
      <div className="mx-auto w-full max-w-5xl space-y-3 p-4 pb-2 lg:px-6">
        <SegmentedControl
          options={MAP_CITIES.map((c) => ({ value: c.id, label: c.name }))}
          value={cityId}
          onChange={setCityId}
        />
      </div>

      <div className="mx-auto w-full max-w-5xl lg:px-6">
        <div className="h-[60svh] w-full overflow-hidden sm:h-[68svh] lg:h-[calc(100svh-220px)] lg:rounded-2xl lg:border lg:border-ink-100 lg:dark:border-ink-800">
        <MapContainer key={cityId} center={[city.lat, city.lng]} zoom={13} className="h-full w-full">
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {cityRoutes.map((route) => (
            <Polyline
              key={route.id}
              positions={route.stops.map((s) => [s.lat, s.lng])}
              pathOptions={{ color: route.color, weight: 3, opacity: 0.6 }}
            />
          ))}

          {cityStations.map((station) => (
            <Marker key={station.id} position={[station.lat, station.lng]} icon={stationIcon()}>
              <Popup>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{station.name}</p>
                  <button
                    onClick={() => toggleStation(station.id)}
                    className={isStationSaved(station.id) ? "text-brand-500" : "text-ink-300"}
                  >
                    <Star size={14} fill={isStationSaved(station.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

          {cityVehicles.map((vehicle) => {
            const pos = vehiclePosition(vehicle);
            const route = cityRoutes.find((r) => r.id === vehicle.routeId);
            if (!pos || !route) return null;
            return (
              <Marker key={vehicle.id} position={[pos.lat, pos.lng]} icon={vehicleIcon(route.color)}>
                <Popup>
                  <div className="space-y-1">
                    <ModeBadge mode={vehicle.mode} />
                    <p className="text-sm font-medium">{route.name}</p>
                    <p className="text-xs text-ink-500">{vehicle.crowding}</p>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl space-y-2 p-4 lg:px-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Routes in {city.name}</p>
        <div className="flex flex-wrap gap-2">
          {cityRoutes.map((route) => (
            <span
              key={route.id}
              className="rounded-full px-2.5 py-1 text-xs font-medium"
              style={{ backgroundColor: `${route.color}22`, color: route.color }}
            >
              {route.name}
            </span>
          ))}
        </div>
        <p className="pt-1 text-[11px] text-ink-300 dark:text-ink-600">
          Vehicle positions are simulated — Ghana has no public live GPS feed for trotro yet.
        </p>
      </div>
    </AppShell>
  );
};

export default LiveMap;
