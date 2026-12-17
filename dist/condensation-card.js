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

    const html = `<ha-card><style>
 :host{display:block}article{padding:18px;color:var(--primary-text-color);font:14px/1.45 var(--primary-font-family,sans-serif);--accent:${color}}
 h2{font-size:17px;font-weight:550;margin:0 0 12px}
 section{display:flex;align-items:center;gap:12px;background:color-mix(in srgb,var(--accent) 11%,transparent);border-radius:16px;padding:14px;overflow-wrap:anywhere}
 svg{width:32%;max-width:145px;flex-shrink:0;color:var(--accent)}
 strong{font-size:clamp(19px,4vw,25px);line-height:1.15;display:block;margin-bottom:6px}
 small{font-size:13px}p{display:flex;justify-content:space-between;gap:12px;margin:12px 0 0;overflow-wrap:anywhere}b{text-align:right;font-weight:550}
 meter{width:100%;height:12px;margin-top:8px;accent-color:var(--accent)}
 button{font:inherit;border:0;border-radius:20px;padding:9px 16px;margin-top:14px;color:var(--text-primary-color,white);background:var(--primary-color);cursor:pointer}
 </style><article><h2>${esc(title)}</h2><section>
 <svg aria-hidden="true" viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="17" y="6" width="86" height="84" rx="6"/><path d="M60 7v82M18 45h84M8 92h104M27 32l14-14M76 32l14-14"/><g fill="currentColor" opacity="${0.18 + progress * 0.82}"><path d="M40 53q-20 27 0 27t0-27M82 54q-14 21 0 21t0-21"/></g></svg>
 <div><strong>${esc(headline)}</strong><small>${esc(note)}</small></div></section>
 ${rows.map(([k, v]) => `<p><span>${esc(k)}</span><b>${esc(v)}</b></p>`).join("")}
 ${action}</article></ha-card>`;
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
