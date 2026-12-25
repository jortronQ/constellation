# Colour contexts and interaction

**Phase 0A approved contract.** The [audit](audit.md) found two web palettes with different defaults and native controls without a fixed brand theme. Share the purpose of a colour, not its value.

- **Palette:** product-owned swatches and system colours. Artwork may draw on these independently.
- **Appearance preference:** system by default, or an app-level light/dark choice. Resolve system changes at the app boundary. A local override never changes the saved preference.
- **Context:** a complete mapping from roles to colours plus a compatible native control scheme. The root uses **default** (resolved app appearance). An unmarked child inherits the nearest context. An explicit **default** inside any scope resets to the app appearance, not the parent. Explicit **light**, **dark** or named product variants override the subtree only.

For example, in a light app a dark feature can contain a light form and a nested default notice. If the app becomes dark, the notice becomes dark; the form stays light. Siblings outside the feature follow the app. Do not infer context from a background image.

## Required role map

Use `--constellation-colour-` followed by the role converted to kebab case (secondaryText → `--constellation-colour-secondary-text`). Native environment members use the names below. Different roles may intentionally share a value.

| Role | Purpose and pairing |
| --- | --- |
| canvas | Base behind the application, including the solid ambient fallback |
| surface | Quiet panel or section behind content |
| raised | Elevated non-modal content above a surface |
| overlay | Opaque foreground surface of a floating menu, sheet or dialogue; not its dimming scrim |
| controlSurface | Resting field or secondary control fill |
| text | Primary readable content on applicable neutral fills |
| secondaryText | Supporting content, still readable on its host fill |
| divider | Decorative grouping rule; not the only required boundary |
| controlEdge | Necessary control outline or other essential boundary against its surroundings |
| interactiveText | Link or unfilled action on its host; distinguish links with an underline or equivalent cue |
| action | Primary action fill, distinct from the surrounding surface |
| onAction | Text and symbols on action fills across states |
| focus | Keyboard focus indicator against adjacent colours |
| success | Positive outcome with a label or symbol |
| warning | Attention or possible consequence with explanatory text |
| error | Failure or invalid input with a reason and recovery instruction |

For each context supply every role, even if a component uses only two. Define any domain roles and state variations downstream. Keep optional mesh base, transition, highlight and star tint separate; disable incomplete artwork rather than mixing contexts. Reject incomplete maps at review; for unknown variants use the nearest complete mapping, not a partial override.

## Applying a scope

**Web:** set inherited custom properties and `color-scheme` together at each boundary, and paint both foreground and background there. Resolve app preference independently of the parent (for example a root data attribute updated on system changes). Rebind all role aliases at each boundary; inherited computed aliases do not automatically re-evaluate against new inputs. Keep native controls, scrollbars and focus compatible. A portal outside the subtree needs the originating resolved map and scheme, updated while open.

**Native:** inject a complete product role map through the SwiftUI environment alongside the local colour scheme. Retain the resolved app appearance separately for a default reset. Use a subtree environment override, not a presentation-wide preference for a local card. Respect platform control styling. Pass the originating context explicitly to detached sheets, windows and popovers unless deliberately choosing another complete context. Check the overlay fill, scrim, controls and focus independently.

## State contract

- Resting controls expose their purpose and boundary. Hover adds a pointer cue, never exclusive information. Press gives immediate feedback; release restores the resting or selected state.
- Checked, current and selected states persist with a non-colour indicator and matching semantics. Focus is independent and remains visible alongside any state.
- Disabled controls use native semantics and cannot activate. Explain why when useful. Read-only values remain readable and selectable where appropriate.
- Busy actions prevent duplicate submission and announce progress without moving focus. Invalid fields retain input, identify the error and associate recovery text. Announce completion or failure once.
- Test each combination on its actual background. Do not assume opacity or a single lightening rule works in both appearances. See [acceptance checks](language.md#acceptance-checks).

## Phase 1A application notes

An unknown or incomplete variant supplies **no** overrides, including no scheme override. Inherit the nearest complete ancestor, respecting any intervening explicit default reset. Re-evaluate the originating context for detached content, not the presentation host. The specimens require complete light and dark app maps at startup; without that base they stop rather than combine partial values. They load fixture data once, not a live palette editor.

On web, action and onAction directly colour the primary button. For a native prominent button they describe the purpose of the fill and label: the OS supplies the accent, contrasting foreground, state treatment and focus. A standard secondary button retains system styling. The test palette's action swatch is not a promise of identical native button pixels. Check the key window before judging hierarchy; inactive windows may mute both controls. Do not apply a custom onAction colour over a system-selected fill or infer its contrast from the JSON pairs.
