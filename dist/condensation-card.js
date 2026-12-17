(()=>{
function calculate(t, rh, s, out, f) {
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


const tag = "condensation-card";
const fields = [
  [
    "temperature",
    "Température intérieure|Indoor temperature",
    "sensor",
    "temperature",
  ],
  [
    "humidity",
    "Humidité relative (%)|Relative humidity (%)",
    "sensor",
    "humidity",
  ],
  [
    "surface",
    "Surface mesurée (prioritaire)|Measured surface (preferred)",
    "sensor",
    "temperature",
  ],
  [
    "outside",
    "Température extérieure|Outdoor temperature",
    "sensor",
    "temperature",
  ],
  ["factor", "Facteur thermique (0–1)|Surface factor (0–1)", "number", 0],
];
const defaults = { factor: 0.7 };
const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const numeric = (v) => (v == null || String(v).trim() === "" ? NaN : Number(v));
class Card extends HTMLElement {
  static getConfigElement() {
    return document.createElement(tag + "-editor");
  }
  static getStubConfig(hass) {
    const c = { ...defaults };
    for (const [key, , domain, device] of fields)
      if (["temperature", "humidity", "weather"].includes(key) && !c[key]) {
        const e = Object.values(hass.states).find(
          (x) =>
            x.entity_id.startsWith(domain + ".") &&
            (!device || x.attributes.device_class === device),
        );
        if (e) c[key] = e.entity_id;
      }
    return c;
  }
  getCardSize() {
    return 4;
  }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  setConfig(c) {
    this.c = { ...defaults, ...c };
    this.draw();
  }
  set hass(h) {
    this.h = h;
    this.draw();
  }
  connectedCallback() {
    this.timer = setInterval(() => this.draw(), 60000);
    this.draw();
  }
  disconnectedCallback() {
    clearInterval(this.timer);
  }

  draw() {
    if (!this.isConnected || !this.h || !this.c) return;
    const h = this.h,
      c = this.c,
      fr = h.language?.startsWith("fr"),
      t = (f, e) => (fr ? f : e);
    const state = (k) => h.states[c[k]],
      read = (k) => numeric(state(k)?.state);
    const fmt = (n) =>
      new Intl.NumberFormat(fr ? "fr" : "en", {
        maximumFractionDigits: 1,
      }).format(n);
    let title = c.title || t("Condensation", "Condensation"),
      headline = t("Données indisponibles", "Data unavailable"),
      note = t(
        "Vérifiez les entités dans la configuration.",
        "Check configured entities.",
      ),
      rows = [],
      progress = 0,
      action = "",
      color = "#3196bf";
    const degrees = (k) =>
      state(k)?.attributes.unit_of_measurement === "°F"
        ? ((read(k) - 32) * 5) / 9
        : read(k);
    const x = calculate(
      degrees("temperature"),
      read("humidity"),
      degrees("surface"),
      degrees("outside"),
      numeric(c.factor),
    );
    if (x) {
      progress = x.risk / 2;
      color = ["#269985", "#cb9021", "#d45c50"][x.risk];
      headline = [
        t("Risque faible", "Low risk"),
        t("À surveiller", "Watch closely"),
        t("Risque élevé", "High risk"),
      ][x.risk];
      note = x.risk
        ? t(
            "Vérifiez la vitre et réduisez l’humidité si nécessaire.",
            "Check the glass and reduce humidity if needed.",
          )
        : t("Surface au-dessus du point de rosée.", "Surface above dew point.");
      rows = [
        [t("Point de rosée", "Dew point"), fmt(x.dew) + " °C"],
        [
          Number.isFinite(degrees("surface"))
            ? t("Surface mesurée", "Measured surface")
            : t("Surface estimée", "Estimated surface"),
          fmt(x.s) + " °C",
        ],
        [t("Marge", "Margin"), fmt(x.margin) + " °C"],
      ];
    }

    const night =
      h.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches;
    const status = x ? headline : t("Indisponible", "Unavailable");
    const subtitle = x
      ? fmt(read("humidity")) + " % · " + fmt(degrees("temperature")) + " °C"
      : headline;
    const html = `<ha-card style="--c:${x ? color : "var(--secondary-text-color,#808890)"}"><style>
    :host{display:block;min-width:0}
    ha-card{display:block;overflow:hidden;container-type:inline-size;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:var(--ha-card-border-radius,12px);--ink:color-mix(in srgb,var(--c) 70%,var(--primary-text-color,#212121));--wash:color-mix(in srgb,var(--c) 15%,var(--card-background-color,#fff));--muted:var(--secondary-text-color,#727272)}
    .hdr{position:relative;height:90px;overflow:hidden;background:linear-gradient(#ecf6fc,#dae8ee)}
    .night{background:linear-gradient(#26323c,#18242c)}
    .ground{position:absolute;inset:auto 0 0;height:7px;background:#b48b69}
    .night .ground{filter:brightness(.58)}
    .scene{position:absolute;width:106px;right:10px;bottom:7px}
    .night .scene{filter:brightness(.8)}
    .head{position:absolute;left:14px;right:125px;top:14px;display:flex;align-items:flex-start;gap:12px}
    .badge-icon{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--wash);color:var(--ink)}
    .titles{min-width:0;flex:1}
    .name,.sub,.pill{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .name{font-size:16px;font-weight:700;line-height:20px}
    .sub{font-size:12px;line-height:19px;color:var(--muted)}
    .pill{box-sizing:border-box;max-width:100%;width:fit-content;padding:3px 9px;border-radius:20px;color:var(--ink);background:var(--wash);border:1px solid color-mix(in srgb,var(--c) 35%,transparent);font-size:12px;font-weight:600;line-height:16px}
    .pill:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--c);margin-right:6px;vertical-align:1px}
    .body{padding:12px 14px 14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;overflow-wrap:anywhere}
    .tile{background:var(--secondary-background-color,rgba(127,127,127,.13));padding:10px 12px;border-radius:10px;font-size:11px;line-height:14px;font-weight:600;color:var(--muted)}
    .tile b{display:block;color:var(--primary-text-color,#212121);font-size:18px;line-height:23px;margin-top:1px}
    .tile:last-of-type:nth-of-type(odd),footer,button{grid-column:1/-1}
    footer{font-size:12px;line-height:17px;color:var(--muted);padding-top:2px}
    button{min-height:32px;border:1px solid color-mix(in srgb,var(--c) 75%,transparent);border-radius:18px;background:color-mix(in srgb,var(--c) 9%,transparent);color:var(--ink);font:inherit;font-weight:600;font-size:13px;cursor:pointer}
    button:focus-visible{outline:2px solid var(--primary-color,var(--c));outline-offset:2px}
    @container (min-width:435px){.pill{position:absolute;right:0;top:0;max-width:46%}.name{max-width:54%}}
    @container (max-width:365px){.badge-icon{display:none}.scene{width:86px}.head{right:102px}}
    @container (max-width:280px){.head{right:14px}.scene{opacity:.18}.tile{grid-column:1/-1}}
    @media(prefers-reduced-motion:no-preference){.fabric{transform-origin:50px 31px;animation:sway 4s ease-in-out infinite alternate}@keyframes sway{to{transform:skewX(5deg)}}}
    </style>
    <div class="hdr ${night ? "night" : ""}"><div class="ground"></div>
    <svg aria-hidden="true" class="scene" viewBox="0 0 106 80"><rect x="11" y="5" width="84" height="71" rx="2" fill="#fcfcfa" stroke="#a2bdc7"/><path fill="#abd8ed" d="M15 9h76v62H15z"/><path fill="#88b8c2" d="M15 58Q38 44 59 57T91 49v22H15Z"/><path stroke="#fff" opacity=".6" stroke-width="4" d="M22 33l17-17M62 36l18-18"/>
<g fill="#478fbe" opacity="${0.1 + 0.85 * progress}">${[
      [25, 42],
      [42, 27],
      [72, 45],
      [82, 21],
      [38, 54],
      [62, 17],
      [83, 59],
    ]
      .map(
        ([a, b]) =>
          `<path transform="translate(${a} ${b})" d="M0 -6Q-8 5 0 5T0-6"/>`,
      )
      .join(
        "",
      )}</g><path stroke="#fff" stroke-width="4" d="M53 7v65M14 39h78"/><rect x="6" y="74" width="94" height="5" rx="2" fill="#faf7ef" stroke="#b79b80"/></svg>
    <div class="head"><div class="badge-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2Q-2 21 12 21T12 2Z"/></svg></div>
    <div class="titles"><div class="name" title="${esc(title)}">${esc(title)}</div><div class="sub">${esc(subtitle)}</div><div class="pill">${esc(status)}</div></div></div></div>
    <div class="body">${rows.map(([k, v]) => `<div class="tile">${esc(k)}<b>${esc(v)}</b></div>`).join("")}<footer>${esc(note)}</footer>${action}</div></ha-card>`;
    if (this.previous !== html) {
      this.shadowRoot.innerHTML = html;
      this.previous = html;
    }
  }
}
class Editor extends HTMLElement {
  setConfig(c) {
    this.config = c;
    this.update();
  }
  set hass(h) {
    this.h = h;
    this.update();
  }
  update() {
    if (!this.h || !this.config) return;
    if (!this.form) {
      this.form = document.createElement("ha-form");
      this.append(this.form);
      this.form.schema = [["title", "Titre|Title"], ...fields].map(
        ([name, label, domain, device]) => ({
          name,
          selector: !domain
            ? { text: {} }
            : domain === "number"
              ? {
                  number: { mode: "box", min: device, max: 1000000, step: 0.1 },
                }
              : {
                  entity: {
                    domain,
                    ...(device ? { device_class: device } : {}),
                  },
                },
        }),
      );
      this.form.computeLabel = ({ name }) =>
        (fields.find((f) => f[0] === name)?.[1] || "Titre|Title").split("|")[
          this.h.language?.startsWith("fr") ? 0 : 1
        ];
      this.form.addEventListener("value-changed", (e) => {
        this.config = { ...this.config, ...e.detail.value };
        this.dispatchEvent(
          new CustomEvent("config-changed", {
            detail: { config: this.config },
            bubbles: true,
            composed: true,
          }),
        );
      });
    }
    this.form.hass = this.h;
    this.form.data = { ...defaults, ...this.config };
  }
}
if (!customElements.get(tag)) {
  customElements.define(tag + "-editor", Editor);
  customElements.define(tag, Card);
  (window.customCards ??= []).push({
    type: tag,
    name: "Condensation",
    description:
      "Compare indoor dew point with a measured or estimated window temperature.",
    preview: true,
  });
}

})();
