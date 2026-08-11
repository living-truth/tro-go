import { useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import { Star, Radio, CircleDot } from "lucide-react";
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
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 p-4 pb-3 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:pt-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
            <Radio size={14} /> Live simulation
          </div>
          <p className="mt-1 text-sm text-ink-500">{cityVehicles.length} vehicles moving across {city.name}</p>
        </div>
        <SegmentedControl
          options={MAP_CITIES.map((c) => ({ value: c.id, label: c.name }))}
          value={cityId}
          onChange={setCityId}
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 lg:px-8">
        <div className="h-[58svh] min-h-[420px] w-full overflow-hidden rounded-2xl border border-ink-200 bg-ink-100 shadow-[0_20px_50px_-38px_rgba(29,51,69,0.55)] sm:h-[68svh] lg:h-[calc(100svh-230px)] lg:dark:border-ink-800">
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
              <Marker key={vehicle.id} position={[pos.lat, pos.lng]} icon={vehicleIcon(route.color, vehicle.mode)}>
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

      <div className="mx-auto w-full max-w-6xl space-y-3 p-4 lg:px-8 lg:pb-8">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-400">Routes in {city.name}</p>
          <span className="flex items-center gap-1 text-[11px] font-semibold text-ink-400"><CircleDot size={13} /> Moving vehicles</span>
        </div>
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
