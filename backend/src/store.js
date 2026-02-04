const { fareRules } = require("./config");

const store = {
  users: new Map(),
  drivers: new Map(),
  rides: new Map()
};

let rideCounter = 1;

const createUser = ({ phone, role }) => {
  const id = `usr_${store.users.size + 1}`;
  const user = {
    id,
    phone,
    role,
    createdAt: new Date().toISOString()
  };
  store.users.set(id, user);
  return user;
};

const upsertDriver = ({ driverId, location, vehicleType, isOnline }) => {
  const driver = store.drivers.get(driverId) || {
    id: driverId,
    isOnline: false,
    location: null,
    vehicleType
  };

  driver.isOnline = isOnline ?? driver.isOnline;
  driver.location = location ?? driver.location;
  driver.vehicleType = vehicleType ?? driver.vehicleType;

  store.drivers.set(driverId, driver);
  return driver;
};

const createRide = ({ riderId, pickup, drop, vehicleType, pooling }) => {
  const id = `ride_${rideCounter++}`;
  const ride = {
    id,
    riderId,
    driverId: null,
    pickup,
    drop,
    vehicleType,
    pooling,
    status: "requested",
    fare: null,
    distanceKm: null,
    durationMin: null,
    createdAt: new Date().toISOString()
  };
  store.rides.set(id, ride);
  return ride;
};

const assignDriver = (rideId, driverId) => {
  const ride = store.rides.get(rideId);
  if (!ride) return null;
  ride.driverId = driverId;
  ride.status = "accepted";
  return ride;
};

const completeRide = ({ rideId, distanceKm, durationMin }) => {
  const ride = store.rides.get(rideId);
  if (!ride) return null;
  const perKm = fareRules.perKm[ride.vehicleType] || fareRules.perKm.bike;
  const computedFare = Math.max(
    fareRules.baseFare + perKm * distanceKm,
    fareRules.minFare
  );
  ride.distanceKm = distanceKm;
  ride.durationMin = durationMin;
  ride.fare = Math.round(computedFare);
  ride.status = "completed";
  return ride;
};

module.exports = {
  store,
  createUser,
  upsertDriver,
  createRide,
  assignDriver,
  completeRide
};
