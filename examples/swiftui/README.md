# SwiftUI mapping · source illustration only

The host supplies a complete [role map](../../docs/colour.md) and a resolved app scheme. This excerpt assumes a product-defined `EnvironmentValues.productColours` key with a complete adaptive default and a `ProductColours` type. These are integration points, not library APIs. The host resolves preference separately from the nearest local scheme.

```swift
import SwiftUI

struct PreviewPreferences: View {
    @Environment(\.productColours) private var colours
    @Binding var useSolidColour: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            VStack(alignment: .leading, spacing: 4) {
                Text("Preview")
                    .font(.headline)
                    .accessibilityAddTraits(.isHeader)
                Text("Use a plain background instead of a gradient.")
                    .font(.caption)
                    .foregroundStyle(colours.secondaryText)
                    .fixedSize(horizontal: false, vertical: true)
            }
            Toggle("Use solid colour", isOn: $useSolidColour)
        }
        .padding(16)
        .foregroundStyle(colours.text)
        .background(colours.surface, in: RoundedRectangle(cornerRadius: 14))
    }
}

extension View {
    func scopedColours(_ map: ProductColours, scheme: ColorScheme) -> some View {
        self.environment(\.productColours, map)
            .environment(\.colorScheme, scheme)
    }
}
```

For the [CSS example](../css/README.md)'s dark section, apply `.scopedColours(darkMap, scheme: .dark)` to the group. Omit the modifier to inherit. To reset a nested child, apply `.scopedColours(appMap, scheme: appScheme)` to that child using the app's resolved values, not the enclosing dark values. Reapply the intended pair to a detached presentation.

[Token mapping](../../docs/tokens.md): group 12 pt, related 4 pt, section inset 16 pt, panel radius 14 pt. Heading 3 maps to .headline. A custom label would use .body.weight(.semibold); the Toggle deliberately retains native label, indicator, spacing and focus. In a Form prefer Section and native insets over another panel.

For the separate preview, start with an opaque fill and insert optional artwork only when allowed. Here `mesh` and `stars` are host-provided decorative views, not the subject.

```swift
ZStack {
    colours.surface
    if !useSolidColour && !reduceTransparency && contrast == .standard {
        mesh
        if showStars { stars }
    }
}
.clipped()
.accessibilityHidden(true)
.allowsHitTesting(false)
```

Read `accessibilityReduceTransparency` and `colorSchemeContrast` from the environment. Keep the foreground and controls outside the hidden stack. For an ambient variant place the stack behind the ScrollView, not inside its scrolling content; use the solid canvas where mobile layout or performance calls for it. The snippets do not establish runtime or VoiceOver behaviour.
