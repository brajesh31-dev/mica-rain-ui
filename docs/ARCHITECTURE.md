# Mica Rain architecture

Each top-level component is a self-registering browser module with its own markup, style and state. The umbrella module imports all four. The gallery demos use the same modules an integrator installs; there is no preview-only version of the interaction.

```mermaid
flowchart LR
    Input[Native key, pointer, or touch] --> Decision{Direction shutter?}
    Decision -->|Yes| Gesture[Latch and position in preview]
    Gesture -->|Cancel| Restore[Restore current committed direction]
    Gesture -->|Commit or radio change| State[Set normalized public state]
    Decision -->|Other controls| State
    State --> Value[Label, native value and visible rows]
    State --> Events[Composed event to host]
    State --> Effect[Local visual settle or reduced-motion snap]
```

The direction shutter's drag model is local to its shadow tree. It treats pointer capture and cancelled interaction as transient, never as a committed direction. The other controls do not depend on the shutter or its art. When embedding all four in an application, listen on the nearest container and fan the typed event payloads into your own data model. No component requests schedules or sends analytics.

The gallery build copies local sources and generated revision metadata; component packages deliberately exclude demo pages and development dependencies. Standalone component routes are tested after building rather than against a mock markup tree. See the [real motion study and control map](../README.md#controls), [interaction details](INTERACTION.md), and [release proof requirements](../RELEASE.md).

## Gallery and package entry points

```mermaid
flowchart TD
    Root[Root gallery] --> Components[Four component modules]
    Demo[Standalone demo] --> One[Selected component module]
    Umbrella[Umbrella package import] --> Components
    One --> Registry[Browser custom element registry]
    Components --> Registry
    Registry --> Shadow[Each instance owns its shadow tree]
    Shadow --> Host[Host receives mica-change on user commit]
```

The root stylesheet frames the station gallery. Component artwork and control styles live with their element modules, so the standalone demos and consumer pages use the same interaction implementation. The shutter study in the README records three Chromium views of this artwork.

The build copies the static gallery and records the supplied Git SHA in `version.json`. An owner can compare the deployed SHA with the commit selected in Actions before checking the root route and individual demos.
