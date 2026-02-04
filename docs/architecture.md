# Architecture (Android-only MVP)

## High-level components
- **Android App A (Rider + Bike Driver)**
  - Dual-mode UI: rider mode and bike-driver mode.
  - Pooling toggle for riders.
- **Android App B (Auto Driver)**
  - Driver-only workflow.
- **Backend API**
  - Trip lifecycle, pricing, pooling matching, driver availability.
- **Realtime layer**
  - Live location updates, trip status events.
- **Admin tools**
  - Basic web dashboard for KYC and fare rules.

## Suggested MVP flow
1. Rider requests a ride (bike/auto).
2. Backend selects the nearest available driver.
3. Driver accepts, backend confirms.
4. Live tracking via location updates.
5. Trip ends, fare is computed.
6. Cash/UPI payment recorded.

## Data model (simplified)
- **User**: id, name, phone, role (rider/bike_driver/auto_driver), kyc_status
- **Vehicle**: id, user_id, type (bike/auto), plate
- **Trip**: id, rider_id, driver_id, type (bike/auto), status, fare, distance_km
- **PoolTrip**: id, trip_id, seat_count, matched_trip_id
- **FareRule**: base_fare, per_km

## Pooling logic (bike only)
- Riders can opt into pooling.
- Backend matches riders going in same direction within a time/distance threshold.
- Fare split equally among pooled riders.

## Phased build plan
- **Phase 1 (MVP):** basic dispatch + cash/UPI + simple pricing.
- **Phase 2:** pooling optimization + driver heatmaps.
- **Phase 3:** wallet + incentives + surge pricing.
