export function calculate(t, rh, s, out, f) {
  if (!Number.isFinite(s)) s = out + f * (t - out);
  if (
    ![t, rh, s, f].every(Number.isFinite) ||
    rh <= 0 ||
    rh > 100 ||
    f < 0 ||
    f > 1 ||
    t < -60 ||
    t > 80
  )
    return null;
  const g = Math.log(rh / 100) + (17.62 * t) / (243.12 + t),
    dew = (243.12 * g) / (17.62 - g),
    margin = s - dew;
  return { dew, s, margin, risk: margin <= 0 ? 2 : margin < 3 ? 1 : 0 };
}

// Integrate only observed intervals. Unavailable samples break coverage.
export function humidTime(samples, now, limit) {
  const start = now - 86400000;
  let wet = 0,
    known = 0;
  const list = samples
    .map((p) => ({
      time: Date.parse(p.last_changed || p.last_updated),
      rh: p.state == null || p.state === "" ? NaN : Number(p.state),
    }))
    .filter((p) => p.time <= now)
    .sort((a, b) => a.time - b.time);
  list.forEach((p, i) => {
    const dt = Math.max(
      0,
      (list[i + 1]?.time ?? now) - Math.max(start, p.time),
    );
    if (p.rh >= 0 && p.rh <= 100) {
      known += dt;
      if (p.rh >= limit) wet += dt;
    }
  });
  return { wet: wet / 3600000, known: known / 3600000 };
}
export function advice(x, humidNow, outside, outRH) {
  if (!x) return "missing";
  if (!x.risk && !humidNow) return "stable";
  const outdoor = calculate(outside, outRH, 0, 0, 1);
  if (outdoor && outdoor.dew < x.dew - 1) return "air";
  return x.risk === 2 ? "warm" : "dry";
}
