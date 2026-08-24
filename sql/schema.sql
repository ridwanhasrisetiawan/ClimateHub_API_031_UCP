-- ClimateHub API: tepat 2 tabel PostgreSQL/Supabase
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  api_key_prefix VARCHAR(20) NOT NULL,
  api_key_hash CHAR(64) NOT NULL UNIQUE,
  api_key_quota INTEGER NOT NULL DEFAULT 1000 CHECK (api_key_quota > 0),
  api_key_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS weather_data (
  id BIGSERIAL PRIMARY KEY,
  created_by BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  region VARCHAR(100) NOT NULL,
  latitude NUMERIC(9,6) NOT NULL,
  longitude NUMERIC(9,6) NOT NULL,
  timezone VARCHAR(60) NOT NULL,
  elevation_m NUMERIC(8,2) NOT NULL,
  observed_at TIMESTAMPTZ NOT NULL,
  temperature_c NUMERIC(5,2) NOT NULL,
  feels_like_c NUMERIC(5,2) NOT NULL,
  humidity_pct NUMERIC(5,2) NOT NULL CHECK (humidity_pct BETWEEN 0 AND 100),
  pressure_hpa NUMERIC(7,2) NOT NULL,
  wind_speed_kmh NUMERIC(6,2) NOT NULL,
  wind_direction_deg INTEGER NOT NULL CHECK (wind_direction_deg BETWEEN 0 AND 359),
  precipitation_mm NUMERIC(7,2) NOT NULL DEFAULT 0,
  cloud_cover_pct NUMERIC(5,2) NOT NULL CHECK (cloud_cover_pct BETWEEN 0 AND 100),
  uv_index NUMERIC(4,2) NOT NULL,
  visibility_km NUMERIC(5,2) NOT NULL,
  condition VARCHAR(40) NOT NULL,
  air_quality_index INTEGER NOT NULL CHECK (air_quality_index >= 0),
  dew_point_c NUMERIC(5,2) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_weather_city ON weather_data(city);
CREATE INDEX IF NOT EXISTS idx_weather_observed ON weather_data(observed_at DESC);
CREATE INDEX IF NOT EXISTS idx_weather_condition ON weather_data(condition);
CREATE INDEX IF NOT EXISTS idx_weather_creator ON weather_data(created_by);
