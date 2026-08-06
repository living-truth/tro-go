// Fare formulas approximate real-world Ghanaian pricing patterns: trotro fares
// are set per-stage by the GPRTU/unions and scale roughly with distance; MMT
// is state-subsidised and slightly cheaper; intercity coaches price by class.
// These are estimates for planning purposes, not official gazetted fares.

const roundToCedis = (amount, step = 0.5) => Math.round(amount / step) * step;

export function trotroFare(distanceKm) {
  const raw = 3 + distanceKm * 0.85;
  return Math.max(3, roundToCedis(raw));
}

export function mmtFare(distanceKm) {
  const raw = 2.5 + distanceKm * 0.55;
  return Math.max(2.5, roundToCedis(raw));
}

export const INTERCITY_RATE_PER_KM = {
  STC: 0.55,
  VIP: 0.65,
  "OA Travel & Tours": 0.5,
};

export function intercityFare(distanceKm, operator) {
  const rate = INTERCITY_RATE_PER_KM[operator] ?? 0.55;
  const raw = 15 + distanceKm * rate;
  return Math.max(15, roundToCedis(raw, 1));
}
