export const artwork = (progress) => {
  const drops = [
    [25, 40, "cc-drop"],
    [42, 24, "cc-drop d2"],
    [72, 43, "cc-drop d3"],
    [82, 19, "cc-drop"],
    [38, 52, "cc-drop d2"],
    [62, 16, "cc-drop d3"],
    [83, 56, "cc-drop"],
  ]
    .map(([a, b, cls]) => `<g transform="translate(${a} ${b})"><path class="${cls}" d="M0 -6Q-8 5 0 5T0-6"/></g>`)
    .join("");

  return `<svg aria-hidden="true" class="scene" viewBox="0 0 106 80">
    <rect x="11" y="5" width="84" height="71" rx="2" fill="#fcfcfa" stroke="#a2bdc7"/>
    <path fill="#abd8ed" d="M15 9h76v62H15z"/>
    <path class="cc-mist" fill="#88b8c2" d="M15 58Q38 44 59 57T91 49v22H15Z"/>
    <path class="cc-sheen" stroke="#fff" opacity=".6" stroke-width="4" d="M22 33l17-17M62 36l18-18"/>
    <g fill="#478fbe" opacity="${0.18 + 0.8 * progress}">${drops}</g>
    <path stroke="#fff" stroke-width="4" d="M53 7v65M14 39h78"/>
    <rect x="6" y="74" width="94" height="5" rx="2" fill="#faf7ef" stroke="#b79b80"/>
  </svg>`;
};
