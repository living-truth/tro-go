import L from "leaflet";

export function vehicleIcon(color, mode = "trotro") {
  return L.divIcon({
    className: "",
    html: `<div class="map-vehicle-marker" style="--vehicle-color:${color}" aria-label="${mode} vehicle"><span></span><i></i><b></b></div>`,
    iconSize: [30, 24],
    iconAnchor: [15, 12],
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
