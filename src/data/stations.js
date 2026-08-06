// Real, well-known terminals/stops. `modes` lists which network(s) serve the
// station so the journey planner and live map can filter sensibly.
export const STATIONS = [
  // Accra
  { id: "circle", name: "Circle (Odawna)", cityId: "accra", lat: 5.5717, lng: -0.2077, modes: ["trotro", "mmt", "intercity"] },
  { id: "kaneshie", name: "Kaneshie Station", cityId: "accra", lat: 5.5558, lng: -0.2367, modes: ["trotro", "mmt"] },
  { id: "achimota", name: "Achimota", cityId: "accra", lat: 5.618, lng: -0.2257, modes: ["trotro", "mmt"] },
  { id: "tema-station", name: "Tema Station", cityId: "accra", lat: 5.545, lng: -0.21, modes: ["trotro", "mmt"] },
  { id: "madina", name: "Madina", cityId: "accra", lat: 5.6837, lng: -0.1669, modes: ["trotro"] },
  { id: "lapaz", name: "Lapaz (Abeka)", cityId: "accra", lat: 5.605, lng: -0.2494, modes: ["trotro"] },
  { id: "37-military", name: "37 Military Hospital", cityId: "accra", lat: 5.582, lng: -0.177, modes: ["trotro", "mmt"] },
  { id: "tudu", name: "Tudu Station", cityId: "accra", lat: 5.549, lng: -0.208, modes: ["trotro", "intercity"] },
  { id: "osu", name: "Osu", cityId: "accra", lat: 5.556, lng: -0.179, modes: ["trotro"] },
  { id: "dansoman", name: "Dansoman", cityId: "accra", lat: 5.545, lng: -0.266, modes: ["trotro"] },
  { id: "mallam", name: "Mallam Junction", cityId: "accra", lat: 5.558, lng: -0.283, modes: ["trotro", "mmt"] },
  { id: "ashaiman", name: "Ashaiman", cityId: "accra", lat: 5.698, lng: -0.033, modes: ["trotro", "mmt"] },
  { id: "adenta", name: "Adenta Barrier", cityId: "accra", lat: 5.708, lng: -0.166, modes: ["trotro"] },
  { id: "accra-central", name: "Accra Central (Makola)", cityId: "accra", lat: 5.549, lng: -0.214, modes: ["trotro", "mmt", "intercity"] },

  // Kumasi
  { id: "kejetia", name: "Kejetia", cityId: "kumasi", lat: 6.696, lng: -1.628, modes: ["trotro", "mmt", "intercity"] },
  { id: "adum", name: "Adum", cityId: "kumasi", lat: 6.691, lng: -1.625, modes: ["trotro"] },
  { id: "asafo", name: "Asafo Station", cityId: "kumasi", lat: 6.687, lng: -1.618, modes: ["trotro", "intercity"] },
  { id: "bantama", name: "Bantama", cityId: "kumasi", lat: 6.705, lng: -1.633, modes: ["trotro"] },
  { id: "suame", name: "Suame Magazine", cityId: "kumasi", lat: 6.72, lng: -1.635, modes: ["trotro", "mmt"] },

  // Intercity terminals for the other seeded cities
  { id: "takoradi-market-circle", name: "Market Circle", cityId: "takoradi", lat: 4.8945, lng: -1.7554, modes: ["trotro", "intercity"] },
  { id: "tamale-central", name: "Tamale Central Terminal", cityId: "tamale", lat: 9.4034, lng: -0.8424, modes: ["trotro", "intercity"] },
  { id: "cape-coast-terminal", name: "Cape Coast STC Terminal", cityId: "cape-coast", lat: 5.1095, lng: -1.2466, modes: ["trotro", "intercity"] },
  { id: "ho-terminal", name: "Ho Station", cityId: "ho", lat: 6.611, lng: 0.4713, modes: ["trotro", "intercity"] },
  { id: "sunyani-terminal", name: "Sunyani Station", cityId: "sunyani", lat: 7.3399, lng: -2.3269, modes: ["trotro", "intercity"] },
];

export const stationById = (id) => STATIONS.find((s) => s.id === id);
export const stationsByCity = (cityId) => STATIONS.filter((s) => s.cityId === cityId);
