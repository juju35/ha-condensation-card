// Option A: illustrated 90px header, tinted tiles and outlined actions.
export const styles = () => `
    :host{display:block;min-width:0}
    ha-card{display:block;overflow:hidden;container-type:inline-size;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:var(--ha-card-border-radius,12px);--ink:color-mix(in srgb,var(--c) 70%,var(--primary-text-color,#212121));--wash:color-mix(in srgb,var(--c) 15%,var(--card-background-color,#fff));--muted:var(--secondary-text-color,#727272)}
    .hdr{position:relative;height:90px;overflow:hidden;background:linear-gradient(#eef6fa,#dde9ee);--cc-stripe:rgba(80,120,140,.07);--cc-spill:#fff;--cc-skirt:#f4efe6;--cc-vapor:rgba(150,190,210,.22);--cc-sky1:#9fd3ef;--cc-sky2:#d9eef7;--cc-orb:#ffd166;--cc-far:#a9cbb5;--cc-tree:#6f9e82;--cc-drop:#4e93bf;--cc-frame:#fbfaf6;--cc-frame-dk:#9fb3bc;--cc-cloth1:#f1d2c2;--cc-cloth2:#d9a993;--cc-mould:#566b52}
    .night{background:linear-gradient(#25313b,#18232b);--cc-stripe:rgba(255,255,255,.035);--cc-spill:#7d9fc0;--cc-skirt:#2c353d;--cc-vapor:rgba(150,180,200,.12);--cc-sky1:#0f1c33;--cc-sky2:#2a3d5c;--cc-orb:#e8eefc;--cc-far:#2d3f45;--cc-tree:#1d2b2f;--cc-drop:#8cc4e6;--cc-frame:#c7cfd4;--cc-frame-dk:#6b7d87;--cc-cloth1:#8d6f66;--cc-cloth2:#6a5049;--cc-mould:#9fb59a}
    .bg{position:absolute;left:0;top:0;width:100%;height:83px}
    .ground{position:absolute;inset:auto 0 0;height:7px;background:repeating-linear-gradient(90deg,#b88f6b 0 34px,#a87f5d 34px 35px,#c19a77 35px 70px,#a87f5d 70px 71px);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.35)}
    .night .ground{filter:brightness(.55)}
    .scene{position:absolute;width:106px;right:10px;bottom:7px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.12))}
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
    .tile:nth-child(odd):has(+footer),footer,button{grid-column:1/-1}
    footer{font-size:12px;line-height:17px;color:var(--muted);padding-top:2px}
    button{min-height:32px;border:1px solid color-mix(in srgb,var(--c) 75%,transparent);border-radius:18px;background:color-mix(in srgb,var(--c) 9%,transparent);color:var(--ink);font:inherit;font-weight:600;font-size:13px;cursor:pointer}
    button:focus-visible{outline:2px solid var(--primary-color,var(--c));outline-offset:2px}
    @container (min-width:435px){.pill{position:absolute;right:0;top:0;max-width:46%}.name{max-width:54%}}
    @container (max-width:365px){.badge-icon{display:none}.scene{width:86px}.head{right:102px}}
    @container (max-width:280px){.head{right:14px}.scene{opacity:.18}.tile{grid-column:1/-1}}
    .cc-trail{fill:none;stroke-width:.9;stroke-linecap:round;opacity:.35}.cc-drop path:last-child{stroke:none}.cc-mould{opacity:.75}
    @media(prefers-reduced-motion:no-preference){.cc-drop{animation:cc-drip 2s cubic-bezier(.55,0,.8,.6) infinite}.d2{animation-delay:-.7s}.d3{animation-delay:-1.35s}.cc-trail{transform-origin:0 0;animation:cc-streak 2s ease-in infinite}.cc-mist{animation:cc-fog 4s ease-in-out infinite}.cc-sheen{animation:cc-shine 4s ease-in-out infinite}.cc-puff{transform-box:fill-box;transform-origin:center;animation:cc-rise 4s ease-in-out infinite}.cc-plant{transform-box:fill-box;transform-origin:50% 100%;animation:cc-sway 4s ease-in-out infinite}.cc-mould{animation:cc-spread 4s ease-in-out infinite}
    @keyframes cc-drip{0%{opacity:0;transform:translateY(-3px)}20%{opacity:1}75%{opacity:1}100%{opacity:0;transform:translateY(10px)}}@keyframes cc-streak{0%{transform:scaleY(.2)}100%{transform:scaleY(1.4)}}@keyframes cc-fog{0%,100%{opacity:.7;transform:translateX(-3px)}50%{opacity:1;transform:translateX(3px)}}@keyframes cc-shine{0%,100%{opacity:.15}50%{opacity:.5}}@keyframes cc-rise{0%{opacity:0;transform:translateY(6px) scale(.7)}40%{opacity:1}100%{opacity:0;transform:translateY(-26px) scale(1.25)}}@keyframes cc-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}@keyframes cc-spread{0%,100%{opacity:.55}50%{opacity:.9}}}
    .panel,details{grid-column:1/-1;min-width:0;background:var(--secondary-background-color,rgba(127,127,127,.13));padding:10px 12px;border-radius:10px;font-size:12px;line-height:1.45}
    .line{display:flex;align-items:center;gap:7px;justify-content:space-between;flex-wrap:wrap}
    .line+ .line{margin-top:5px}
    .minor{color:var(--muted);font-size:11px}
    .track{height:6px;border-radius:5px;background:color-mix(in srgb,currentColor 10%,transparent);margin:7px 0;overflow:hidden}
    .track i{display:block;background:var(--c);height:100%;border-radius:5px}
    .panel button,details button{width:100%;margin-top:8px}
    summary{cursor:pointer;font-weight:600}
    .strip{display:flex;height:30px;gap:1px;align-items:end;margin:6px 0 2px}
    .strip i{flex:1;background:var(--c);border-radius:2px 2px 0 0;min-width:0}
    .panel ha-icon{--mdc-icon-size:22px;color:var(--ink)}
    `;
