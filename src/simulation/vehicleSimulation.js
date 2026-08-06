import { URBAN_ROUTES } from "../data/urbanRoutes";
import { pointAlongPath } from "../data/geo";
import { URBAN_SPEED_KMH as SPEED_KMH } from "../data/speeds";

const CROWDING_LEVELS = ["Seats available", "Filling up", "Full"];

// Trotro/MMT don't run one bus each — a handful ply each route continuously.
const VEHICLES_PER_ROUTE = { trotro: 3, mmt: 2 };

let idCounter = 0;
const nextVehicleId = () => `veh-${idCounter++}`;

export function createFleet() {
  const fleet = [];
  for (const route of URBAN_ROUTES) {
    const count = VEHICLES_PER_ROUTE[route.mode] ?? 2;
    for (let i = 0; i < count; i++) {
      fleet.push({
        id: nextVehicleId(),
        routeId: route.id,
        mode: route.mode,
        // Spread vehicles out along the route instead of stacking at t=0.
        progress: i / count,
        direction: i % 2 === 0 ? 1 : -1,
        crowding: CROWDING_LEVELS[Math.floor(Math.random() * CROWDING_LEVELS.length)],
        nextCrowdingRefreshAt: Date.now() + 5000 + Math.random() * 10000,
      });
    }
  }
  return fleet;
}

export function stepFleet(fleet, dtSeconds) {
  const now = Date.now();
  return fleet.map((v) => {
    const route = URBAN_ROUTES.find((r) => r.id === v.routeId);
    if (!route) return v;

    const speedKmh = SPEED_KMH[v.mode] ?? 22;
    const progressPerSecond = speedKmh / 3600 / route.distanceKm;

    let progress = v.progress + v.direction * progressPerSecond * dtSeconds;
    let direction = v.direction;
    if (progress >= 1) {
      progress = 1;
      direction = -1;
    } else if (progress <= 0) {
      progress = 0;
      direction = 1;
    }

    let crowding = v.crowding;
    let nextCrowdingRefreshAt = v.nextCrowdingRefreshAt;
    if (now >= nextCrowdingRefreshAt) {
      crowding = CROWDING_LEVELS[Math.floor(Math.random() * CROWDING_LEVELS.length)];
      nextCrowdingRefreshAt = now + 8000 + Math.random() * 15000;
    }

    return { ...v, progress, direction, crowding, nextCrowdingRefreshAt };
  });
}

export function vehiclePosition(vehicle) {
  const route = URBAN_ROUTES.find((r) => r.id === vehicle.routeId);
  if (!route) return null;
  return pointAlongPath(route.stops, vehicle.progress);
}

// Rough ETA (minutes) for a vehicle to reach a given stop index along the
// route, respecting its current direction of travel.
export function etaToStopMins(vehicle, stopIndex) {
  const route = URBAN_ROUTES.find((r) => r.id === vehicle.routeId);
  if (!route) return null;
  const stopCount = route.stops.length;
  const targetProgress = stopIndex / (stopCount - 1);

  const reachable =
    (vehicle.direction === 1 && targetProgress >= vehicle.progress) ||
    (vehicle.direction === -1 && targetProgress <= vehicle.progress);
  if (!reachable) return null;

  const speedKmh = SPEED_KMH[vehicle.mode] ?? 22;
  const progressPerMin = speedKmh / 60 / route.distanceKm;
  const progressRemaining = Math.abs(targetProgress - vehicle.progress);
  return Math.max(1, Math.round(progressRemaining / progressPerMin));
}
