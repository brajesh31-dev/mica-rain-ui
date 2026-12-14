# Platform Scope

Toggle which of the three station lanes appears in the route map.

Serve this directory from the repository root for its standalone demo.

```html
<mica-platform-scope></mica-platform-scope>
```

Integer `value`: bitmask 0–7, default 7, with A = 1, B = 2 and C = 4. Optional initial `value` attribute. Emits `{ platforms, mask }`. All `mica-change` events bubble and are composed; property assignments are silent. The intended registry package is `@brajesh31-dev/mica-rain-ui-platform-scope`; use a reviewed tarball until registry publication is verified.
