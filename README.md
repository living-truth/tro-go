# Smart Transport System

A TfL Go-style transit app tailored to how Ghanaians actually get around, not a literal port. Trotro (shared minibus) and Metro Mass Transit are pay-as-you-go: board freely, then pay the fare once the mate comes round. STC, VIP and OA intercity coaches use seat bookings with an e-ticket. Everything runs against a single prepaid wallet with simulated mobile-money top-up.

Live demo: https://living-truth.github.io/tro-go/

## Why it's not a literal clone

TfL Go works because London has official live GPS and GTFS feeds for every bus and train. Ghana has no equivalent for trotro, so "live" vehicle positions here are an honest client-side simulation: real route geometry, real movement, and clear simulated-data labels.

## Stack

React 19 + Vite + Tailwind v4, plain JS/JSX (no TypeScript). React Router (hash routing, for GitHub Pages compatibility), Zustand for wallet/saved state (persisted to localStorage), Leaflet + OpenStreetMap for the live map, `qrcode.react` for e-ticket QR codes.

No backend is connected yet. This is a frontend-only demonstration, so wallet activity, tickets and saved routes remain in the browser's local storage.

## Running locally

```bash
npm install
npm run dev
```

## Scope

- **Cities:** full trotro/Metro Mass networks for Accra and Kumasi; intercity-terminal-only for Takoradi, Tamale, Cape Coast, Ho, and Sunyani.
- **Modes:** trotro, Metro Mass Transit, STC/VIP/OA intercity coaches. No ride-hailing in v1.
- **Features:** journey planner (direct + one-transfer routing, cross-city handoff to intercity), live map, fare calculator, wallet with MoMo top-up simulation, full intercity booking with seat selection and e-ticket, saved routes/stations.
