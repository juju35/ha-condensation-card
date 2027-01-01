import { artwork, backdrop } from "./artwork.js";
import { tag, fields, defaults } from "./core.js";
import { esc, numeric, languageFor } from "./helpers.js";
import { STRINGS } from "./i18n/strings.js";
import { rcMorph } from "./in-place-redraw.js";
import { calculate, humidTime, advice } from "./condensation-math.js";
import { styles } from "./styles.js";
export class Card extends HTMLElement {
  static getConfigElement() {
    return document.createElement(`${tag}-editor`);
  }
  static getStubConfig(hass) {
    const c = { ...defaults };
    for (const [key, , domain, device] of fields)
      if (["temperature", "humidity", "weather"].includes(key) && !c[key]) {
        const e = Object.values(hass.states).find(
          (x) =>
            x.entity_id.startsWith(`${domain}.`) &&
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

  loadHistory(ids) {
    const key = ids.join(",");
    if (!key || !this.h.callApi) return;
    if (this.historyKey === key && Date.now() - this.fetched < 300000) return;
    if (this.historyKey !== key) this.history = {};
    this.historyKey = key;
    this.fetched = Date.now();
    const request = this.fetched;
    const start = new Date(request - 86400000).toISOString();
    this.h
      .callApi(
        "GET",
        "history/period/" +
          start +
          "?filter_entity_id=" +
          encodeURIComponent(key) +
          "&no_attributes",
      )
      .then((series) => {
        if (this.historyKey !== key || this.fetched !== request) return;
        this.history = Object.fromEntries(
          series.filter((a) => a.length).map((a) => [a[0].entity_id, a]),
        );
        this.draw();
      })
      .catch(() => {
        if (this.historyKey === key) {
          this.history = {};
          this.draw();
        }
      });
  }

  draw() {
    if (!this.isConnected || !this.h || !this.c) return;
    const h = this.h,
      c = this.c,
      lang = languageFor(c,h),
      t = (key) => STRINGS[lang][key] ?? STRINGS.en[key];
    const state = (k) => h.states[c[k]],
      _read = (k) => numeric(state(k)?.state);
    const fmt = (n) =>
      new Intl.NumberFormat(lang, {
        maximumFractionDigits: 1,
      }).format(n);
    let title = c.title || t("condensation"),
      headline = t("data_unavailable"),
      note = t("check_configured_entities"),
      rows = [],
      progress = 0,
      action = "",
      color = "#3196bf";
    const rooms =
      Array.isArray(c.rooms) && c.rooms.length
        ? c.rooms.map((r) => ({ ...c, ...r }))
        : [c];
    this.loadHistory([
      ...new Set(rooms.map((r) => r.humidity).filter(Boolean)),
    ]);
    const ranked = rooms
      .map((r) => {
        const sensor = (k) => h.states[r[k]],
          value = (k) => numeric(sensor(k)?.state);
        const deg = (k) =>
          sensor(k)?.attributes.unit_of_measurement === "°F"
            ? ((value(k) - 32) * 5) / 9
            : value(k);
        const factor =
          { single: 0.35, double: 0.7, triple: 0.85 }[r.glazing] ??
          numeric(r.factor);
        const result = calculate(
          deg("temperature"),
          value("humidity"),
          deg("surface"),
          deg("outside"),
          factor,
        );
        const exposure = humidTime(
          this.history?.[r.humidity] || [],
          Date.now(),
          numeric(r.humid_limit),
        );
        const damp = exposure.wet >= numeric(r.humid_hours);
        const adviceKey = advice(
          result,
          value("humidity") >= numeric(r.humid_limit),
          deg("outside"),
          value("outside_humidity"),
        );
        const tip = {
          missing: t("check_sensors"),
          stable: t("stable_conditions"),
          air: t("drier_outside_air_briefly"),
          warm: t("warm_the_surface_and_dehumidify"),
          dry: t("reduce_steam_or_dehumidify"),
        }[adviceKey];
        return {
          name:
            r.name ||
            sensor("temperature")?.attributes.friendly_name ||
            r.temperature,
          result,
          exposure,
          damp,
          tip,
          measured: Number.isFinite(deg("surface")),
          rh: value("humidity"),
          limit: r.humid_limit,
        };
      })
      .sort(
        (a, b) =>
          (b.result?.risk ?? -1) - (a.result?.risk ?? -1) ||
          Number(b.damp) - Number(a.damp) ||
          (a.result?.margin ?? Infinity) - (b.result?.margin ?? Infinity),
      );
    const lead = ranked[0],
      x = lead?.result;
    if (x) {
      progress = x.risk / 2;
      color = ["#269985", "#cb9021", "#d45c50"][x.risk];
      headline = [
        t("low_risk"),
        t("watch_closely"),
        t("high_risk"),
      ][x.risk];
      note = lead.tip;
      rows = [
        [t("dew_point"), `${fmt(x.dew)} °C`],
        [
          lead.measured
            ? t("measured_surface")
            : t("estimated_surface"),
          `${fmt(x.s)} °C`,
        ],
        [t("margin"), `${fmt(x.margin)} °C`],
        [t("humidity"), `${fmt(lead.rh)} %`],
      ];
    }
    action = ranked
      .map(
        (
          r,
        ) => `<section class="panel"><div class="line"><b>${esc(r.name)}</b><b>${r.result ? `${fmt(r.result.margin)} °C · ${fmt(r.rh)} %` : "—"}</b></div>
${r.result ? `<div class="minor">${t("dew_point_alt")} ${fmt(r.result.dew)} °C · ${r.measured ? t("surface") : t("estimated_surface")} ${fmt(r.result.s)} °C</div>` : ""}
<div class="minor">${r.exposure.known ? `${fmt(r.exposure.wet)} h ≥ ${esc(r.limit)} % · ${fmt(r.exposure.known)}${t("h_observed_of_24")}` : t("history_unavailable")}</div>
<div class="track"><i style="width:${(100 * r.exposure.wet) / 24}%;background:${r.damp ? "#d97706" : "#369974"}"></i></div>
${r.damp ? `<b>${t("prolonged_humidity_conditions_favour_mould")}</b><br>` : ""}${esc(r.tip)}</section>`,
      )
      .join("");
    const night =
      h.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches;
    const status = x ? headline : t("unavailable");
    const subtitle = lead?.name || headline;
    const html = `<ha-card style="--c:${x ? color : "var(--secondary-text-color,#808890)"}"><style>${styles()}</style>
    <div class="hdr ${night ? "night" : ""}">${backdrop(progress)}<div class="ground"></div>
    ${artwork(progress)}
    <div class="head"><div class="badge-icon"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z"/></svg></div>
    <div class="titles"><div class="name" title="${esc(title)}">${esc(title)}</div><div class="sub">${esc(subtitle)}</div><div class="pill">${esc(status)}</div></div></div></div>
    <div class="body">${rows.map(([k, v]) => `<div class="tile">${esc(k)}<b>${esc(v)}</b></div>`).join("")}<footer>${esc(note)}</footer>${action}</div></ha-card>`;
    if (this.previous !== html) {
      rcMorph(this.shadowRoot, html);
      this.previous = html;
    }
  }
}
