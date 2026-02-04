# Village Ride (Android-only MVP)

A local ride-hailing platform for bikes and autos focused on village use-cases. This repo contains the initial product definition and architecture for an Android-only MVP.

## Goals
- **Bikes + autos** for local transport.
- **Bike pooling** to reduce cost and increase rider earnings.
- **Separate app for auto drivers**; bike riders use the same app as bike drivers.
- **Low-data & low-friction** onboarding and usage.

## Recommended MVP stack (Android-only)
- **Android app:** Kotlin + Jetpack Compose.
- **Maps & routing:** Google Maps SDK (or Mapbox if costs are a concern).
- **Backend:** Node.js (Express) + PostgreSQL.
- **Realtime updates:** WebSockets (or Firebase Realtime DB for MVP speed).
- **Auth:** Phone OTP via Firebase Auth.
- **Notifications:** Firebase Cloud Messaging (FCM).
- **Payments:** Cash + UPI QR first; add payment gateway later.

## Core MVP features
### Rider (Bike/Auto) App
- Phone OTP login.
- Pickup/drop selection with live map.
- Fare estimate (fixed per-km).
- Request ride (bike or auto).
- Bike pooling toggle (share ride).
- Live tracking and ETA.
- Cash/UPI payment.
- Ratings.

### Bike Driver (same app as riders)
- KYC + onboarding.
- Go online/offline.
- Accept/decline rides.
- Earnings view (daily/weekly).

### Auto Driver App (separate)
- KYC + onboarding.
- Go online/offline.
- Accept/decline rides.
- Earnings view.

### Admin (lightweight)
- Driver verification (KYC).
- Fare rules (per-km, base fare).
- Ride dispute resolution.

## Documentation
- [Architecture](docs/architecture.md)
- [User Stories](docs/user-stories.md)
- [Pricing & Pooling Rules](docs/pricing.md)
- [Backend README](backend/README.md)

## Next Steps
1. Approve MVP scope and pricing rules.
2. Choose maps provider and SMS provider.
3. Build backend skeleton + database schema.
4. Build rider + driver apps.

## Backend quick start
```bash
cd backend
npm install
npm run dev
```
