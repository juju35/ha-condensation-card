// Header artwork: a misted window between curtains on a papered wall.
// `risk` is 0 (low), 1 (watch) or 2 (high); `progress` is risk / 2.

// Full-width wall behind the title: faint wallpaper, window light spill and drifting vapour.
export const backdrop = (progress) => {
  const puffs = [
    [300, 70, 9, ""],
    [360, 76, 7, " d2"],
    [420, 68, 10, " d3"],
  ]
    .slice(0, 1 + Math.round(progress * 2))
    .map(([x, y, r, d]) => `<circle class="cc-puff${d}" cx="${x}" cy="${y}" r="${r}"/>`)
    .join("");
  return `<svg class="bg" aria-hidden="true" viewBox="0 0 600 83" preserveAspectRatio="xMaxYMax slice">
    <defs>
      <pattern id="cc-paper" width="18" height="83" patternUnits="userSpaceOnUse">
        <path d="M0 0h1.2v83H0z" fill="var(--cc-stripe)"/>
        <path d="M9 6l2 3-2 3-2-3Z" fill="var(--cc-stripe)"/>
        <path d="M9 48l2 3-2 3-2-3Z" fill="var(--cc-stripe)"/>
      </pattern>
      <filter id="cc-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
      <radialGradient id="cc-spill" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--cc-spill)" stop-opacity=".9"/>
        <stop offset="1" stop-color="var(--cc-spill)" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="600" height="83" fill="url(#cc-paper)"/>
    <ellipse cx="537" cy="40" rx="112" ry="56" fill="url(#cc-spill)"/>
    <path d="M0 77h600v6H0z" fill="var(--cc-skirt)"/>
    <g fill="var(--cc-vapor)" filter="url(#cc-soft)">${puffs}</g>
  </svg>`;
};

export const artwork = (progress) => {
  const risk = Math.round(progress * 2);
  // More droplets as the risk rises; each one slides down and leaves a streak.
  const drops = [
    [30, 22, ""],
    [44, 34, " d2"],
    [58, 18, " d3"],
    [70, 40, ""],
    [38, 50, " d2"],
    [64, 54, " d3"],
    [76, 26, " d2"],
    [50, 44, ""],
  ]
    .slice(0, 3 + risk * 2 + (risk > 1 ? 1 : 0))
    .map(
      ([x, y, d]) =>
        `<g transform="translate(${x} ${y})"><g class="cc-drop${d}"><path d="M0 -7v7" class="cc-trail"/><path d="M0 -3.2Q-2.6 .6 0 2.2Q2.6 .6 0 -3.2Z"/></g></g>`,
    )
    .join("");
  const mould =
    risk > 1
      ? `<g class="cc-mould" fill="var(--cc-mould)">
           <circle cx="25" cy="68" r="1.6"/><circle cx="28.5" cy="69.6" r="1"/><circle cx="23" cy="65.4" r="0.8"/>
           <circle cx="81" cy="68.4" r="1.3"/><circle cx="78" cy="69.8" r="0.8"/>
         </g>`
      : "";
  return `<svg aria-hidden="true" class="scene" viewBox="0 0 106 80">
    <defs>
      <linearGradient id="cc-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--cc-sky1)"/><stop offset="1" stop-color="var(--cc-sky2)"/>
      </linearGradient>
      <linearGradient id="cc-fog" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="${(0.1 + 0.45 * progress).toFixed(2)}"/>
        <stop offset="1" stop-color="#fff" stop-opacity="${(0.3 + 0.62 * progress).toFixed(2)}"/>
      </linearGradient>
      <linearGradient id="cc-cloth" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--cc-cloth2)"/><stop offset=".5" stop-color="var(--cc-cloth1)"/><stop offset="1" stop-color="var(--cc-cloth2)"/>
      </linearGradient>
      <clipPath id="cc-glass"><path d="M20 10h66v58H20z"/></clipPath>
    </defs>
    <!-- Curtain rod -->
    <path d="M6 5.5h94" stroke="var(--cc-frame-dk)" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="6" cy="5.5" r="1.9" fill="var(--cc-frame-dk)"/><circle cx="100" cy="5.5" r="1.9" fill="var(--cc-frame-dk)"/>
    <!-- Frame and glass -->
    <rect x="16" y="7" width="74" height="64" rx="1.5" fill="var(--cc-frame)" stroke="var(--cc-frame-dk)" stroke-width=".8"/>
    <g clip-path="url(#cc-glass)">
      <path d="M20 10h66v58H20z" fill="url(#cc-sky)"/>
      <circle class="cc-moon" cx="72" cy="20" r="5" fill="var(--cc-orb)"/>
      <path d="M20 52q10-6 18-2t16-3 18 1 14-2v22H20Z" fill="var(--cc-far)"/>
      <path d="M29 66v-10" stroke="var(--cc-tree)" stroke-width="1.6"/><circle cx="29" cy="52" r="6.5" fill="var(--cc-tree)"/><circle cx="34" cy="56" r="4.5" fill="var(--cc-tree)"/>
      <path d="M58 68V50h12v18M61 54h2.4M66 54h2.4M61 59h2.4M66 59h2.4" fill="none" stroke="var(--cc-tree)" stroke-width="1.5"/>
      <path class="cc-mist" d="M14 30q16-6 30 0t30 0 22 0v42H14Z" fill="url(#cc-fog)"/>
      <path class="cc-sheen" d="M24 40l20-26M50 52l26-34" stroke="#fff" stroke-width="3" opacity=".35"/>
      <g class="cc-drops" fill="var(--cc-drop)" stroke="var(--cc-drop)">${drops}</g>
    </g>
    <path d="M53 9v61M19 39h68" stroke="var(--cc-frame)" stroke-width="3.2"/>
    <path d="M53 9v61M19 39h68" stroke="var(--cc-frame-dk)" stroke-width=".6" opacity=".45"/>
    ${mould}
    <!-- Sill with a small potted plant -->
    <path d="M10 70h86l2 4H8Z" fill="var(--cc-frame)" stroke="var(--cc-frame-dk)" stroke-width=".8" stroke-linejoin="round"/>
    <path d="M8 74h90v2.5H8z" fill="var(--cc-frame-dk)" opacity=".35"/>
    <g class="cc-plant">
      <path d="M88 66q-4-7 0-11 2 5 0 11m0 0q5-6 9-4-3 4-9 4m0 0q-6-3-8 1 4 2 8-1" fill="#5aa469"/>
    </g>
    <path d="M84.5 65h7l-1 5h-5Z" fill="#c8794e"/>
    <!-- Curtains drawn back with tie-backs -->
    <path d="M3 6h12q-1 22 3 34-6 6-2 34H3Z" fill="url(#cc-cloth)"/>
    <path d="M103 6H91q1 22-3 34 6 6 2 34h13Z" fill="url(#cc-cloth)"/>
    <path d="M7 8q-1 26 2 32M11 8q-1 24 3 32M99 8q1 26-2 32M95 8q1 24-3 32" fill="none" stroke="var(--cc-cloth2)" stroke-width=".7" opacity=".8"/>
    <path d="M4 41q7 2 13-1M102 41q-7 2-13-1" fill="none" stroke="var(--cc-frame-dk)" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;
};
