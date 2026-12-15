# Embed a station control

From the checkout root, serve the gallery with `python3 -m http.server 8000 --bind 127.0.0.1`. Open [the local gallery](http://127.0.0.1:8000/). For an isolated control, append its directory name and a trailing slash, such as `/platform-scope/`.

## Form integration template

Save this page alongside the root index and serve it from the same origin. Selecting lanes updates the field submitted by the form. Submitting the form displays the selected mask in the query string.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Platform selection</title>
<form method="get">
  <mica-platform-scope value="7"></mica-platform-scope>
  <input type="hidden" name="platforms" value="7">
  <button>Apply platforms</button>
</form>
<script type="module">
  import './platform-scope/platform-scope.js';
  const control = document.querySelector('mica-platform-scope');
  const field = document.querySelector('input[name="platforms"]');
  control.addEventListener('mica-change', ({ detail }) => {
    field.value = String(detail.mask);
  });
</script>
</html>
```

The field starts at 7 because A, B and C are initially selected. Clearing all lanes produces 0, a valid selection. To restore a saved state in code, assign the control and field together. Property assignments are silent.

## Host event reference

| Element suffix | Initial setting | User event detail |
| --- | --- | --- |
| direction-shutter | `value="inbound"` | `direction` is inbound or outbound |
| headway-window | `value="20"` | `minutes` and matching fictional departure offsets in `matches` |
| platform-scope | `value="7"` | `platforms` and numeric `mask`, using bits 1, 2 and 4 |
| last-train | Omit `last-only` for all rows | Boolean `lastOnly` |

All four element names begin with `mica-`. Listen for the bubbling, composed `mica-change` event on a control or its container. Inside a client-rendered application, import the module after browser globals are available.

## Troubleshooting

If the element occupies an empty space, check the module request in the network panel. Serve the page over HTTP and resolve the import relative to the importing page or module. In the console, `customElements.get('mica-platform-scope')` returns the registered constructor after the module loads.

If a host misses updates, interact with the native input and inspect the event on the host element. A cancelled shutter drag preserves the committed value. A programmatic assignment requires the application to update its own dependent fields.
