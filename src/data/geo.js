const EARTH_RADIUS_KM = 6371;
const ROAD_WINDING_FACTOR = 1.35; // straight-line -> approximate road distance

const toRad = (deg) => (deg * Math.PI) / 180;

export function haversineKm(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

export function roadDistanceKm(a, b) {
  return haversineKm(a, b) * ROAD_WINDING_FACTOR;
}

// Linear interpolation along a multi-point path, t in [0, 1].
export function pointAlongPath(points, t) {
  if (points.length === 1) return points[0];
  const clamped = Math.max(0, Math.min(1, t));
  const segments = points.length - 1;
  const segLen = 1 / segments;
  const segIndex = Math.min(segments - 1, Math.floor(clamped / segLen));
  const segT = (clamped - segIndex * segLen) / segLen;

  const a = points[segIndex];
  const b = points[segIndex + 1];
  return {
    lat: a.lat + (b.lat - a.lat) * segT,
    lng: a.lng + (b.lng - a.lng) * segT,
  };
}
