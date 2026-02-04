const express = require("express");
const {
  store,
  createUser,
  upsertDriver,
  createRide,
  assignDriver,
  completeRide
} = require("./store");
const { fareRules, poolingRules } = require("./config");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.post("/v1/auth/otp/request", (req, res) => {
  const { phone, role } = req.body;
  if (!phone || !role) {
    return res.status(400).json({ error: "phone and role are required" });
  }
  const otpToken = `otp_${Date.now()}`;
  res.json({ otpToken, message: "OTP sent (mock)" });
});

app.post("/v1/auth/otp/verify", (req, res) => {
  const { otpToken, otp, phone, role } = req.body;
  if (!otpToken || !otp || !phone || !role) {
    return res.status(400).json({ error: "missing verification data" });
  }
  const user = createUser({ phone, role });
  res.json({ user });
});

app.post("/v1/drivers/online", (req, res) => {
  const { driverId, location, vehicleType } = req.body;
  if (!driverId || !location || !vehicleType) {
    return res.status(400).json({ error: "driverId, location, vehicleType required" });
  }
  const driver = upsertDriver({ driverId, location, vehicleType, isOnline: true });
  res.json({ driver });
});

app.post("/v1/drivers/offline", (req, res) => {
  const { driverId } = req.body;
  if (!driverId) {
    return res.status(400).json({ error: "driverId required" });
  }
  const driver = upsertDriver({ driverId, isOnline: false });
  res.json({ driver });
});

app.post("/v1/rides/request", (req, res) => {
  const { riderId, pickup, drop, vehicleType, pooling } = req.body;
  if (!riderId || !pickup || !drop || !vehicleType) {
    return res.status(400).json({ error: "missing ride request fields" });
  }
  const ride = createRide({ riderId, pickup, drop, vehicleType, pooling: Boolean(pooling) });
  res.status(201).json({ ride, poolingRules, fareRules });
});

app.get("/v1/rides/:rideId", (req, res) => {
  const ride = store.rides.get(req.params.rideId);
  if (!ride) {
    return res.status(404).json({ error: "ride not found" });
  }
  res.json({ ride });
});

app.post("/v1/rides/:rideId/accept", (req, res) => {
  const { driverId } = req.body;
  if (!driverId) {
    return res.status(400).json({ error: "driverId required" });
  }
  const ride = assignDriver(req.params.rideId, driverId);
  if (!ride) {
    return res.status(404).json({ error: "ride not found" });
  }
  res.json({ ride });
});

app.post("/v1/rides/:rideId/complete", (req, res) => {
  const { distanceKm, durationMin } = req.body;
  if (typeof distanceKm !== "number" || typeof durationMin !== "number") {
    return res.status(400).json({ error: "distanceKm and durationMin must be numbers" });
  }
  const ride = completeRide({
    rideId: req.params.rideId,
    distanceKm,
    durationMin
  });
  if (!ride) {
    return res.status(404).json({ error: "ride not found" });
  }
  res.json({ ride });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Village Ride API running on port ${port}`);
});
