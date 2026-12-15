# Headway Window

Filter seven simulated departures by minutes. The marked departures and count stay in sync.

Serve this directory from the repository root for its standalone demo.

```html
<mica-headway-window></mica-headway-window>
```

Integer `value`: 5–60 minutes, default 20. Optional initial `value` attribute. Emits `{ minutes, matches }` where `matches` is an array of marked minute offsets within the window. All `mica-change` events bubble and are composed; property assignments are silent. Install `@brajesh31-dev/mica-rain-ui-headway-window@1.0.0` from [GitHub Packages](https://github.com/brajesh31-dev/mica-rain-ui/packages) after [configuring the registry scope](../README.md#distribution), or use the matching tarball from the [v1.0.0 release](https://github.com/brajesh31-dev/mica-rain-ui/releases/tag/v1.0.0).
