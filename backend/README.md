# Backend (MVP)

## Requirements
- Node.js 18+

## Run locally
```bash
cd backend
npm install
npm run dev
```

The API runs on `http://localhost:3000`.

## MVP endpoints
- `GET /health`
- `POST /v1/auth/otp/request`
- `POST /v1/auth/otp/verify`
- `POST /v1/drivers/online`
- `POST /v1/drivers/offline`
- `POST /v1/rides/request`
- `GET /v1/rides/:rideId`
- `POST /v1/rides/:rideId/accept`
- `POST /v1/rides/:rideId/complete`

## Notes
- In-memory store only (replace with PostgreSQL).
- OTP verification is mocked.
