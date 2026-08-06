import { stationById } from "./stations";
import { URBAN_ROUTES } from "./urbanRoutes";
import { roadDistanceKm } from "./geo";
import { trotroFare, mmtFare } from "./fares";
import { URBAN_SPEED_KMH } from "./speeds";
import { findCorridor } from "./intercityRoutes";

function distanceBetweenStops(route, stopIdA, stopIdB) {
  const stops = route.stops;
  const iA = stops.findIndex((s) => s.id === stopIdA);
  const iB = stops.findIndex((s) => s.id === stopIdB);
  if (iA === -1 || iB === -1) return 0;

  const [lo, hi] = iA < iB ? [iA, iB] : [iB, iA];
  let distanceKm = 0;
  for (let i = lo; i < hi; i++) {
    distanceKm += roadDistanceKm(stops[i], stops[i + 1]);
  }
  return distanceKm;
}

function fareBetweenStops(route, stopIdA, stopIdB) {
  const distanceKm = distanceBetweenStops(route, stopIdA, stopIdB);
  return route.mode === "mmt" ? mmtFare(distanceKm) : trotroFare(distanceKm);
}

function timeBetweenStops(route, stopIdA, stopIdB) {
  const distanceKm = distanceBetweenStops(route, stopIdA, stopIdB);
  const speedKmh = URBAN_SPEED_KMH[route.mode] ?? 22;
  return Math.max(2, Math.round((distanceKm / speedKmh) * 60));
}

function routesServing(stationId) {
  return URBAN_ROUTES.filter((r) => r.stops.some((s) => s.id === stationId));
}

/** Direct + single-transfer journeys between two stations in the same city. */
export function findUrbanJourneys(originId, destId, limit = 4) {
  if (originId === destId) return [];

  const results = [];
  const originRoutes = routesServing(originId);

  // Direct
  for (const route of originRoutes) {
    if (route.stops.some((s) => s.id === destId)) {
      results.push({
        legs: [
          {
            route,
            boardId: originId,
            alightId: destId,
            fare: fareBetweenStops(route, originId, destId),
            durationMins: timeBetweenStops(route, originId, destId),
          },
        ],
      });
    }
  }

  // Single transfer via a shared interchange station
  if (results.length < limit) {
    for (const route1 of originRoutes) {
      for (const stop of route1.stops) {
        if (stop.id === originId || stop.id === destId) continue;
        const route2Candidates = routesServing(stop.id).filter(
          (r) => r.id !== route1.id && r.stops.some((s) => s.id === destId)
        );
        for (const route2 of route2Candidates) {
          results.push({
            legs: [
              {
                route: route1,
                boardId: originId,
                alightId: stop.id,
                fare: fareBetweenStops(route1, originId, stop.id),
                durationMins: timeBetweenStops(route1, originId, stop.id),
              },
              {
                route: route2,
                boardId: stop.id,
                alightId: destId,
                fare: fareBetweenStops(route2, stop.id, destId),
                durationMins: timeBetweenStops(route2, stop.id, destId),
              },
            ],
          });
        }
      }
    }
  }

  return results
    .map((j) => ({
      ...j,
      totalFare: j.legs.reduce((sum, l) => sum + l.fare, 0),
      totalDurationMins: j.legs.reduce((sum, l) => sum + l.durationMins, 0),
      transfers: j.legs.length - 1,
    }))
    .sort((a, b) => a.transfers - b.transfers || a.totalFare - b.totalFare)
    .slice(0, limit);
}

/**
 * Full journey plan between any two stations. Same city -> urban legs.
 * Different city -> connector legs (if needed) to/from the intercity
 * terminal, plus the intercity corridor to hand off to the booking flow.
 */
export function planJourney(originId, destId) {
  const origin = stationById(originId);
  const dest = stationById(destId);
  if (!origin || !dest) return null;

  if (origin.cityId === dest.cityId) {
    const options = findUrbanJourneys(originId, destId);
    return { type: "urban", origin, dest, options };
  }

  const corridor = findCorridor(origin.cityId, dest.cityId);
  if (!corridor) {
    return { type: "unsupported", origin, dest };
  }

  const direction = corridor.origin === origin.cityId ? "outbound" : "return";
  const originTerminal = direction === "outbound" ? corridor.originStation : corridor.destStation;
  const destTerminal = direction === "outbound" ? corridor.destStation : corridor.originStation;

  const connectorToTerminal =
    origin.id === originTerminal.id ? null : findUrbanJourneys(origin.id, originTerminal.id, 1)[0] ?? null;
  const connectorFromTerminal =
    dest.id === destTerminal.id ? null : findUrbanJourneys(destTerminal.id, dest.id, 1)[0] ?? null;

  return {
    type: "intercity",
    origin,
    dest,
    corridor,
    direction,
    originTerminal,
    destTerminal,
    connectorToTerminal,
    connectorFromTerminal,
  };
}
