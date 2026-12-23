import { cityById } from "./cities";
import { stationById } from "./stations";
import { roadDistanceKm } from "./geo";
import { intercityFare } from "./fares";
import { hasDeparted, todayStr, tomorrowStr } from "../lib/serviceDate";

const TERMINAL_BY_CITY = {
  accra: "tudu",
  kumasi: "asafo",
  takoradi: "takoradi-market-circle",
  tamale: "tamale-central",
  "cape-coast": "cape-coast-terminal",
  ho: "ho-terminal",
  sunyani: "sunyani-terminal",
};

const OPERATORS = ["STC", "VIP", "OA Travel & Tours"];

// origin/dest city ids + which operators actually run the corridor + the
// daily departure times each operator offers.
const RAW_CORRIDORS = [
  { id: "accra-kumasi", origin: "accra", dest: "kumasi", operators: { STC: ["06:00", "11:00", "16:00"], VIP: ["05:30", "09:00", "13:00", "17:30"], "OA Travel & Tours": ["07:00", "14:00"] } },
  { id: "accra-takoradi", origin: "accra", dest: "takoradi", operators: { STC: ["07:00", "13:00"], VIP: ["06:30", "10:30", "15:00"], "OA Travel & Tours": ["08:00"] } },
  { id: "accra-cape-coast", origin: "accra", dest: "cape-coast", operators: { STC: ["08:00", "15:00"], VIP: ["07:00", "11:00", "16:00"], "OA Travel & Tours": ["09:30"] } },
  { id: "accra-tamale", origin: "accra", dest: "tamale", operators: { STC: ["06:00", "18:00"], VIP: ["05:00", "19:00"] } },
  { id: "accra-ho", origin: "accra", dest: "ho", operators: { STC: ["08:30", "15:30"], VIP: ["07:30", "13:00"], "OA Travel & Tours": ["10:00"] } },
  { id: "accra-sunyani", origin: "accra", dest: "sunyani", operators: { VIP: ["07:00", "14:00"], "OA Travel & Tours": ["08:30", "16:00"] } },
  { id: "kumasi-tamale", origin: "kumasi", dest: "tamale", operators: { STC: ["07:00"], VIP: ["06:00", "16:00"] } },
  { id: "kumasi-takoradi", origin: "kumasi", dest: "takoradi", operators: { VIP: ["08:00", "14:30"], "OA Travel & Tours": ["09:00"] } },
];

const AVG_SPEED_KMH = 65;

function buildCorridor(raw) {
  const originCity = cityById(raw.origin);
  const destCity = cityById(raw.dest);
  const distanceKm = Math.round(roadDistanceKm(originCity, destCity));
  const durationMins = Math.round((distanceKm / AVG_SPEED_KMH) * 60);

  return {
    ...raw,
    originCity,
    destCity,
    originStation: stationById(TERMINAL_BY_CITY[raw.origin]),
    destStation: stationById(TERMINAL_BY_CITY[raw.dest]),
    distanceKm,
    durationMins,
  };
}

export const INTERCITY_CORRIDORS = RAW_CORRIDORS.map(buildCorridor);
export const OPERATOR_NAMES = OPERATORS;

export const corridorById = (id) => INTERCITY_CORRIDORS.find((c) => c.id === id);

/** Today while a coach is still to leave, otherwise tomorrow. */
export function nextTravelDate(corridor) {
  const today = todayStr();
  const runsToday = Object.values(corridor.operators).flat().some((time) => !hasDeparted(today, time));
  return runsToday ? today : tomorrowStr();
}

export function findCorridor(originCityId, destCityId) {
  return INTERCITY_CORRIDORS.find(
    (c) =>
      (c.origin === originCityId && c.dest === destCityId) ||
      (c.origin === destCityId && c.dest === originCityId)
  );
}

// Deterministic PRNG (mulberry32) so a given trip's taken seats look the same
// every time it's viewed within a session instead of reshuffling on render.
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

const COACH_CAPACITY = 44;

function seededTakenSeats(seed, capacity) {
  const rand = mulberry32(hashString(seed));
  const takenCount = Math.floor(rand() * (capacity - 4)); // always leave a few seats free
  const seats = new Set();
  while (seats.size < takenCount) {
    seats.add(1 + Math.floor(rand() * capacity));
  }
  return seats;
}

// Generates bookable trips for a corridor on a given date (YYYY-MM-DD).
// Direction: 'outbound' = origin -> dest, 'return' = dest -> origin.
export function getTripsForCorridor(corridorId, dateStr, direction = "outbound") {
  const corridor = corridorById(corridorId);
  if (!corridor) return [];

  const isOutbound = direction === "outbound";
  const fromCity = isOutbound ? corridor.originCity : corridor.destCity;
  const toCity = isOutbound ? corridor.destCity : corridor.originCity;
  const fromStation = isOutbound ? corridor.originStation : corridor.destStation;
  const toStation = isOutbound ? corridor.destStation : corridor.originStation;

  const trips = [];
  for (const [operator, times] of Object.entries(corridor.operators)) {
    for (const time of times) {
      const seed = `${corridorId}-${direction}-${dateStr}-${operator}-${time}`;
      const takenSeats = seededTakenSeats(seed, COACH_CAPACITY);
      const departure = new Date(`${dateStr}T${time}:00`);
      const arrival = new Date(departure.getTime() + corridor.durationMins * 60000);

      trips.push({
        id: seed,
        corridorId,
        operator,
        direction,
        date: dateStr,
        departureTime: time,
        arrivalTime: `${String(arrival.getHours()).padStart(2, "0")}:${String(arrival.getMinutes()).padStart(2, "0")}`,
        fromCity,
        toCity,
        fromStation,
        toStation,
        distanceKm: corridor.distanceKm,
        durationMins: corridor.durationMins,
        fare: intercityFare(corridor.distanceKm, operator),
        capacity: COACH_CAPACITY,
        takenSeats,
        seatsAvailable: COACH_CAPACITY - takenSeats.size,
      });
    }
  }

  return trips.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
}
