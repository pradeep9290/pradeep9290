# Pricing & Pooling Rules (MVP)

## Default pricing (example)
- **Base fare:** ₹10
- **Per km:** ₹8 (bike), ₹12 (auto)
- **Minimum fare:** ₹20

## Pooling (bike only)
- Rider opts in for pooling.
- Pooling allowed when:
  - Pickup locations are within 1 km.
  - Drop locations are within 2 km in the same direction.
  - Max additional ETA for rider is 5 minutes.
- Fare split equally between pooled riders.

## Notes
- Start with fixed pricing to keep the MVP simple.
- Add surge later if demand exceeds supply.
