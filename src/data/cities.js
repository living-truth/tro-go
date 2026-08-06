// Major city hubs. Coordinates are city-centre approximations, used to anchor
// the live map and to compute straight-line distance for intercity fares.
export const CITIES = [
  { id: "accra", name: "Accra", region: "Greater Accra", lat: 5.6037, lng: -0.187 },
  { id: "kumasi", name: "Kumasi", region: "Ashanti", lat: 6.6885, lng: -1.6244 },
  { id: "takoradi", name: "Takoradi", region: "Western", lat: 4.8845, lng: -1.7554 },
  { id: "tamale", name: "Tamale", region: "Northern", lat: 9.4008, lng: -0.8393 },
  { id: "cape-coast", name: "Cape Coast", region: "Central", lat: 5.1053, lng: -1.2466 },
  { id: "ho", name: "Ho", region: "Volta", lat: 6.611, lng: 0.4713 },
  { id: "sunyani", name: "Sunyani", region: "Bono", lat: 7.3399, lng: -2.3269 },
];

export const cityById = (id) => CITIES.find((c) => c.id === id);
