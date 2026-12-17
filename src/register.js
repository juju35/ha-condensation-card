import { pickerDefine } from "./card-picker.js";
import { Card } from "./cards.js";
import { tag, VERSION } from "./core.js";
import { Editor } from "./visual-editors.js";
if (!customElements.get(tag)) {
  pickerDefine(`${tag}-editor`, Editor);
  pickerDefine(tag, Card);
  (window.customCards ??= []).push({
    type: tag,
    name: "Condensation",
    description:
      "Compare indoor dew point with a measured or estimated window temperature.",
    preview: true, documentationURL: "https://github.com/juju35/ha-condensation-card",
  });
}

console.info(`%c ${tag.toUpperCase()} %c v${VERSION} `, "background:#0284c7;color:white;font-weight:700","color:#0284c7;background:white");
