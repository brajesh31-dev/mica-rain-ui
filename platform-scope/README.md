# Platform Scope

Toggle which of the three station lanes appears in the route map.

Serve this directory from the repository root for its standalone demo.

```html
<mica-platform-scope></mica-platform-scope>
```

Integer `value`: bitmask 0–7, default 7, with A = 1, B = 2 and C = 4. Optional initial `value` attribute. Emits `{ platforms, mask }`. All `mica-change` events bubble and are composed; property assignments are silent. Install `@brajesh31-dev/mica-rain-ui-platform-scope@1.0.0` from [GitHub Packages](https://github.com/brajesh31-dev/mica-rain-ui/packages) after [configuring the registry scope](../README.md#distribution), or use the matching tarball from the [v1.0.0 release](https://github.com/brajesh31-dev/mica-rain-ui/releases/tag/v1.0.0).
