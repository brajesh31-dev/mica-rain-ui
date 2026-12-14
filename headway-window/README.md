# Headway Window

Filter seven simulated departures by minutes. The marked departures and count stay in sync.

Serve this directory from the repository root for its standalone demo.

```html
<mica-headway-window></mica-headway-window>
```

Integer `value`: 5–60 minutes, default 20. Optional initial `value` attribute. Emits `{ minutes, matches }` where `matches` is an array of marked minute offsets within the window. All `mica-change` events bubble and are composed; property assignments are silent. The intended registry package is `@brajesh31-dev/mica-rain-ui-headway-window`; use a reviewed tarball until registry publication is verified.
