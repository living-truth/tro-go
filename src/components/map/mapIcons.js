import L from "leaflet";

export function vehicleIcon(color, mode = "trotro") {
  return L.divIcon({
    className: "",
    html: `<div class="map-vehicle-dot" style="--vehicle-color:${color}" aria-label="${mode} vehicle"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

export function stationIcon() {
  return L.divIcon({
    className: "",
    html: `<div class="map-station-marker"></div>`,
    iconSize: [10, 10],
    iconAnchor: [5, 5],
  });
}
