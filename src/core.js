export const VERSION = "__VERSION__";
export const tag = "condensation-card";
export const fields = [
  ["language", "language", "language"],
  ["animations", "animations", "boolean"],
  ["rooms", "rooms_list", "object"],
  [
    "outside_humidity",
    "outdoor_humidity",
    "sensor",
    "humidity",
  ],
  ["humid_limit", "humidity_threshold", "number", 1],
  ["humid_hours", "alert_duration_h", "number", 0.1],

  [
    "temperature",
    "indoor_temperature",
    "sensor",
    "temperature",
  ],
  [
    "humidity",
    "relative_humidity",
    "sensor",
    "humidity",
  ],
  [
    "surface",
    "measured_surface_preferred",
    "sensor",
    "temperature",
  ],
  [
    "outside",
    "outdoor_temperature",
    "sensor",
    "temperature",
  ],
  ["factor", "surface_factor_0_1", "number", 0],
];
export const defaults = { humid_limit: 70, humid_hours: 6, factor: 0.7 };
