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
