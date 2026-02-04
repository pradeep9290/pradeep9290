-- PostgreSQL schema (starter)

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  phone TEXT NOT NULL,
  role TEXT NOT NULL,
  kyc_status TEXT DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE vehicles (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  type TEXT NOT NULL,
  plate TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE drivers (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  vehicle_id TEXT REFERENCES vehicles(id),
  is_online BOOLEAN DEFAULT FALSE,
  last_lat DOUBLE PRECISION,
  last_lng DOUBLE PRECISION,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE trips (
  id TEXT PRIMARY KEY,
  rider_id TEXT NOT NULL REFERENCES users(id),
  driver_id TEXT REFERENCES drivers(id),
  vehicle_type TEXT NOT NULL,
  status TEXT NOT NULL,
  fare INTEGER,
  distance_km DOUBLE PRECISION,
  duration_min DOUBLE PRECISION,
  pooling BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE fare_rules (
  id SERIAL PRIMARY KEY,
  base_fare INTEGER NOT NULL,
  min_fare INTEGER NOT NULL,
  per_km_bike INTEGER NOT NULL,
  per_km_auto INTEGER NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
