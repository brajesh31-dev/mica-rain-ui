# Mica Rain UI

[![Pages workflow](https://github.com/brajesh31-dev/mica-rain-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/mica-rain-ui/actions/workflows/pages.yml) · [MIT license](LICENSE)

**A night-station dashboard with four browser-native controls.** Rain-streaked laminate follows the direction shutter, a headway filter makes the next departures scannable, and a compact platform strip and final-train switch keep the board manageable.

All example transit values are fictional. These controls do not fetch, represent, or claim live operator data. Original SVG/CSS artwork is built into each component; there are no runtime dependencies or third-party visual assets.

![Three real Chromium captures of the rain-glass shutter: inbound, traveling, and outbound](docs/visuals/shutter-study.png)

[Gallery](https://brajesh31-dev.github.io/mica-rain-ui/) · [Interaction and accessibility](docs/INTERACTION.md) · [Verification](docs/VERIFICATION.md)

## Contents

- [Host integration template and event reference](docs/INTEGRATION.md)
- [Project checklist](docs/CHECKLIST.csv)
- [Controls](#controls)
- [Preview locally](#preview-locally)
- [Distribution](#distribution)
- [Architecture and flow](docs/ARCHITECTURE.md)
- [Artwork and data notice](NOTICE)
- [Release guide](RELEASE.md)

## Controls

| Control | Element | Use | Individual install after publication |
| --- | --- | --- | --- |
| [Direction Shutter](direction-shutter/README.md) | `<mica-direction-shutter>` | Select inbound or outbound through a drag-operated rain-glass partition. | `npm install @brajesh31-dev/mica-rain-ui-direction-shutter` |
| [Headway Window](headway-window/README.md) | `<mica-headway-window>` | Filter seven simulated departures by minutes. The marked departures and count stay in sync. | `npm install @brajesh31-dev/mica-rain-ui-headway-window` |
| [Platform Scope](platform-scope/README.md) | `<mica-platform-scope>` | Toggle which of the three station lanes appears in the route map. | `npm install @brajesh31-dev/mica-rain-ui-platform-scope` |
| [Last Train](last-train/README.md) | `<mica-last-train>` | Dim earlier example rows to keep only the final departure visible. | `npm install @brajesh31-dev/mica-rain-ui-last-train` |

## Preview locally

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Open `http://127.0.0.1:8000/` or an isolated route such as `/direction-shutter/`. Drag horizontally across the partition, or use its direction radio group. Up/down scrolling still works over the portrait on touch screens.

~~~html
<script type="module" src="./direction-shutter/direction-shutter.js"></script>
<mica-direction-shutter value="inbound"></mica-direction-shutter>
~~~

~~~js
const control = document.querySelector('mica-direction-shutter');
control.addEventListener('mica-change', ({ detail }) => {
  console.log(detail.direction); // inbound or outbound
});
~~~

Register custom elements on the client, not during server rendering. Controls are not form-associated; if a parent form needs values, mirror their event payloads into named fields.

## Distribution

The gallery and package install instructions are separate distribution channels. Check the published version before installing from an authenticated registry. Use `npm pack ./direction-shutter --ignore-scripts` from the root to produce an independent local archive for a browser app. The optional `@brajesh31-dev/mica-rain-ui` umbrella registers all four controls; its named subpaths register one at a time.

Original code and artwork © 2026 Brajesh Kumar, [MIT](LICENSE).
