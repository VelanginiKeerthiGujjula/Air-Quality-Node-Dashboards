-- schema.sql
CREATE TABLE sensor_data (
  id SERIAL PRIMARY KEY,
  device_id VARCHAR(50),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  pm25 FLOAT,
  pm10 FLOAT,
  temperature FLOAT,
  humidity FLOAT,
  latitude FLOAT,
  longitude FLOAT
);
