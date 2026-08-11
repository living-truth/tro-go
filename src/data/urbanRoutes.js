import { STATIONS, stationById } from "./stations";
import { roadDistanceKm } from "./geo";
import { trotroFare, mmtFare } from "./fares";

// Ordered stop lists for known Accra/Kumasi corridors. Straight-line segments
// between consecutive stops stand in for the actual road path.
const RAW_ROUTES = [
  // Accra trotro
  { id: "acc-circle-kaneshie", mode: "trotro", cityId: "accra", name: "Circle ↔ Kaneshie", stops: ["circle", "kaneshie"], color: "#49677f" },
  { id: "acc-circle-achimota", mode: "trotro", cityId: "accra", name: "Circle ↔ Achimota", stops: ["circle", "achimota"], color: "#3f7196" },
  { id: "acc-circle-madina", mode: "trotro", cityId: "accra", name: "Circle ↔ Madina", stops: ["circle", "37-military", "madina"], color: "#527a96" },
  { id: "acc-kaneshie-mallam", mode: "trotro", cityId: "accra", name: "Kaneshie ↔ Mallam", stops: ["kaneshie", "dansoman", "mallam"], color: "#6b7f91" },
  { id: "acc-achimota-lapaz", mode: "trotro", cityId: "accra", name: "Achimota ↔ Lapaz", stops: ["achimota", "lapaz"], color: "#7896aa" },
  { id: "acc-tema-station-ashaiman", mode: "trotro", cityId: "accra", name: "Tema Station ↔ Ashaiman", stops: ["tema-station", "ashaiman"], color: "#365b78" },
  { id: "acc-madina-adenta", mode: "trotro", cityId: "accra", name: "Madina ↔ Adenta Barrier", stops: ["madina", "adenta"], color: "#63859c" },
  { id: "acc-osu-circle", mode: "trotro", cityId: "accra", name: "Osu ↔ Circle", stops: ["osu", "accra-central", "circle"], color: "#53677b" },
  { id: "acc-mmt-achimota-tema", mode: "mmt", cityId: "accra", name: "Achimota ↔ Circle ↔ Tema Station", stops: ["achimota", "circle", "tema-station"], color: "#1e6fb8" },
  { id: "acc-mmt-madina-central", mode: "mmt", cityId: "accra", name: "Madina ↔ Adenta ↔ Accra Central", stops: ["madina", "adenta", "accra-central"], color: "#1e6fb8" },

  // Kumasi trotro
  { id: "kum-kejetia-bantama", mode: "trotro", cityId: "kumasi", name: "Kejetia ↔ Bantama", stops: ["kejetia", "bantama"], color: "#49677f" },
  { id: "kum-kejetia-asafo", mode: "trotro", cityId: "kumasi", name: "Kejetia ↔ Asafo", stops: ["kejetia", "adum", "asafo"], color: "#3f7196" },
  { id: "kum-kejetia-suame", mode: "trotro", cityId: "kumasi", name: "Kejetia ↔ Suame Magazine", stops: ["kejetia", "suame"], color: "#527a96" },
  { id: "kum-mmt-kejetia-suame", mode: "mmt", cityId: "kumasi", name: "Kejetia ↔ Suame Magazine (MMT)", stops: ["kejetia", "suame"], color: "#1e6fb8" },
];

function buildRoute(raw) {
  const stops = raw.stops.map(stationById);
  let distanceKm = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    distanceKm += roadDistanceKm(stops[i], stops[i + 1]);
  }
  const fare = raw.mode === "mmt" ? mmtFare(distanceKm) : trotroFare(distanceKm);
  return {
    ...raw,
    stops,
    distanceKm: Math.round(distanceKm * 10) / 10,
    fare,
    // Typical wait between vehicles at the first stop.
    frequencyMins: raw.mode === "mmt" ? 20 : 8,
    operator: raw.mode === "mmt" ? "Metro Mass Transit" : "GPRTU / Private",
  };
}

export const URBAN_ROUTES = RAW_ROUTES.map(buildRoute);

export const urbanRouteById = (id) => URBAN_ROUTES.find((r) => r.id === id);
export const urbanRoutesByCity = (cityId) => URBAN_ROUTES.filter((r) => r.cityId === cityId);
export const urbanRoutesServingStation = (stationId) =>
  URBAN_ROUTES.filter((r) => r.stops.some((s) => s.id === stationId));

export { STATIONS };
