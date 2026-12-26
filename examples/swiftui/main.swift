import SwiftUI
import AppKit

// Run from the checkout root. Fail early on missing inputs, never substitute a palette.
func json(_ path: String) -> [String: Any] {
    let data = try! Data(contentsOf: URL(fileURLWithPath: path))
    return try! JSONSerialization.jsonObject(with: data) as! [String: Any]
}

let tokens = json("tokens/foundations.json")
func length(_ group: String, _ key: String) -> CGFloat {
    let entries = tokens[group] as! [String: Any]
    let token = entries[key] as! [String: Any]
    let dimension = token["$value"] as! [String: Any]
    let value = dimension["value"] as! Double
    return value * (dimension["unit"] as! String == "rem" ? 16 : 1)
}
func gap(_ key: String) -> CGFloat { length("space", key) }
func radius(_ key: String) -> CGFloat { length("radius", key) }

struct Colours {
    let values: [String: String]
    var scheme: ColorScheme { values["scheme"] == "dark" ? .dark : .light }
    subscript(_ role: String) -> Color {
        let rgb = Int(values[role]!.dropFirst(), radix: 16)!
        return Color(.sRGB, red: Double(rgb >> 16) / 255,
                     green: Double(rgb >> 8 & 255) / 255, blue: Double(rgb & 255) / 255)
    }
}
let roles = "canvas surface raised overlay controlSurface text secondaryText divider controlEdge interactiveText action onAction focus success warning error".split(separator: " ").map(String.init)
func completeMap(_ candidate: Any?) -> Colours? {
    guard let values = candidate as? [String: String],
          ["light", "dark"].contains(values["scheme"]),
          roles.allSatisfy({ role in
              guard let hex = values[role] else { return false }
              return hex.count == 7 && hex.first == "#" && hex.dropFirst().allSatisfy { $0.isASCII && $0.isHexDigit }
          }) else { return nil }
    return Colours(values: values)
}
let maps = json("validation/colours.json").compactMapValues(completeMap)
precondition(maps["light"]?.scheme == .light && maps["dark"]?.scheme == .dark,
             "The specimen requires complete light and dark app maps.")
extension EnvironmentValues {
    @Entry var specimenColours = maps["light"]!
    @Entry var enlargedSample = false
}

// An isolated stress comparison, not a replacement for Dynamic Type.
struct SampleFont: ViewModifier {
    @Environment(\.enlargedSample) var enlarged
    let normal: Font
    let style: NSFont.TextStyle
    let weight: Font.Weight
    func body(content: Content) -> some View {
        let points = NSFont.preferredFont(forTextStyle: style).pointSize
        content.font(enlarged ? .system(size: points * 2, weight: weight) : normal)
            .fixedSize(horizontal: false, vertical: true)
    }
}
extension View {
    func sampleFont(_ normal: Font, _ style: NSFont.TextStyle, _ weight: Font.Weight = .regular) -> some View {
        modifier(SampleFont(normal: normal, style: style, weight: weight))
    }
    @ViewBuilder func context(_ key: String) -> some View {
        // Invalid variants leave both inherited environment values intact.
        if let map = maps[key] { context(map) } else { self }
    }
    func context(_ map: Colours) -> some View {
        self.environment(\.specimenColours, map).environment(\.colorScheme, map.scheme)
    }
}

struct Sky: View {
    let plain: Bool
    var stars = false
    var ambient = false
    @Environment(\.specimenColours) var colours
    var body: some View {
        GeometryReader { geo in
            let width = geo.size.width
            let height = geo.size.height
            ZStack {
                if ambient { colours["canvas"] } else { Color(red: 0.06, green: 0.15, blue: 0.25) }
                if !plain {
                    RadialGradient(colors: [.indigo.opacity(ambient ? 0.22 : 0.48), .clear],
                                   center: .topTrailing, startRadius: 0, endRadius: width * 0.8)
                    RadialGradient(colors: [.teal.opacity(ambient ? 0.24 : 0.42), .clear],
                                   center: ambient ? .topLeading : .bottomTrailing,
                                   startRadius: 0, endRadius: width * 0.58)
                    if stars {
                        Canvas { ctx, _ in
                            for i in 1...68 {
                                let x = (0.58 + 0.42 * CGFloat(i * 73 % 101) / 101) * width
                                let y = CGFloat(i * i * 13 % 103) / 103 * height
                                let d = CGFloat(i % 3 + 1)
                                ctx.fill(Path(ellipseIn: CGRect(x: x, y: y, width: d, height: d)),
                                         with: .color(.white.opacity(0.12 * d)))
                            }
                        }
                    }
                }
            }
            .overlay { if !ambient && !plain { Color.black.opacity(0.45) } }
        }.allowsHitTesting(false).accessibilityHidden(true)
    }
}

struct Panel: ViewModifier {
    @Environment(\.specimenColours) var c
    let inset: CGFloat
    func body(content: Content) -> some View {
        let shape = RoundedRectangle(cornerRadius: radius("panel"))
        content.frame(maxWidth: .infinity, alignment: .leading).padding(inset)
            .foregroundStyle(c["text"]).background(c["surface"], in: shape)
            .overlay(shape.strokeBorder(c["divider"], lineWidth: length("stroke", "rule")).allowsHitTesting(false))
    }
}

struct Sample<Child: View>: View {
    @Environment(\.specimenColours) var c
    let label: String
    @State private var presented = false
    @ViewBuilder var child: () -> Child
    var body: some View {
        VStack(alignment: .leading, spacing: gap("item")) {
            HStack {
                RoundedRectangle(cornerRadius: radius("detail")).fill(c["action"]).frame(width: 15, height: 15)
                Text(label).font(.headline)
                Spacer()
                Button("Preview " + label.lowercased()) { presented = true }
                    .sheet(isPresented: $presented) { Preview(label: label).context(c) }
            }
            HStack {
                Text("Saved").foregroundStyle(c["success"])
                Text("Check time").foregroundStyle(c["warning"])
                Text("Missing name").foregroundStyle(c["error"])
            }
            child()
        }.modifier(Panel(inset: gap("item")))
    }
}

struct Preview: View {
    let label: String
    @Environment(\.specimenColours) var c
    @Environment(\.dismiss) var dismiss
    var body: some View {
        let title = label + " preview"
        VStack(spacing: gap("section")) {
            Text(title).font(.title3.bold())
                .accessibilityAddTraits(.isHeader).accessibilityHeading(.h2)
            Text("North ridge · 08:35").monospacedDigit()
            Button("Close") { dismiss() }.keyboardShortcut(.cancelAction)
        }.padding(gap("region")).frame(minWidth: 260).foregroundStyle(c["text"]).background(c["overlay"])
            // Name the focused sheet itself; its child heading is not inherited.
            .onReceive(NotificationCenter.default.publisher(for: NSWindow.didBecomeKeyNotification)) { event in
                guard let sheet = event.object as? NSWindow, sheet.sheetParent === window else { return }
                sheet.setAccessibilityLabel(title)
            }
    }
}

struct Journal: View {
    @Environment(\.specimenColours) var c
    @State private var name = ""
    @State private var feedback = ""
    @FocusState private var editing: Bool
    var invalid: Bool { name.trimmingCharacters(in: .whitespacesAndNewlines).count < 3 }
    func save() {
        feedback = invalid ? "Name too short. Enter at least three characters." : "Saved in this preview."
        if invalid { editing = true }
        AccessibilityNotification.Announcement(feedback).post()
    }
    var body: some View {
        VStack(alignment: .leading, spacing: gap("group")) {
            VStack(alignment: .leading, spacing: gap("related")) {
                Text("OBSERVATION 07").font(.caption.bold()).foregroundStyle(c["secondaryText"])
                Text("Coastal survey").sampleFont(.largeTitle.bold(), .largeTitle, .bold)
                    .accessibilityAddTraits(.isHeader).accessibilityHeading(.h2)
            }
            HStack {
                Text("North ridge")
                Spacer()
                Text("1,284.60 m").bold()
                Text("08:35")
            }.monospacedDigit().padding(gap("item"))
                .background(c["raised"], in: RoundedRectangle(cornerRadius: radius("control")))
            let label = "Name for this observation in the shared field journal"
            let hint = "Enter at least three characters. Nothing leaves this preview."
            VStack(alignment: .leading, spacing: gap("related")) {
                Text(label).sampleFont(.body.weight(.semibold), .body, .semibold).accessibilityHidden(true)
                Text(hint).sampleFont(.caption, .caption1).foregroundStyle(c["secondaryText"]).accessibilityHidden(true)
                TextField(label, text: $name, prompt: Text("Observation name")).labelsHidden().accessibilityLabel(label)
                    .accessibilityHint(feedback.isEmpty ? hint : feedback)
                    .focused($editing).onSubmit(save).onChange(of: name) { feedback = "" }
                    .overlay(RoundedRectangle(cornerRadius: radius("detail"))
                        .strokeBorder(c[invalid && !feedback.isEmpty ? "error" : "controlEdge"],
                                      lineWidth: length("stroke", "rule")).allowsHitTesting(false))
            }
            HStack {
                Button("Save note", action: save).buttonStyle(.borderedProminent)
                Button("Clear") { name = ""; feedback = ""; editing = true }
                Text(feedback).foregroundStyle(c[invalid ? "error" : "success"])
            }
        }
    }
}

struct Specimen: View {
    @Environment(\.colorScheme) var system
    @Environment(\.accessibilityReduceTransparency) var reduceTransparency
    @Environment(\.colorSchemeContrast) var contrast
    @State var mode = "System"
    @State var compact = false
    @State var solid = false
    @State var stars = true
    @State var enlarged = false
    var app: String { mode == "System" ? (system == .dark ? "dark" : "light") : mode.lowercased() }
    var plain: Bool { solid || reduceTransparency || contrast == .increased }
    var panel: Panel { Panel(inset: gap(compact ? "group" : "section")) }
    var samples: some View {
        VStack(alignment: .leading, spacing: gap("item")) {
            Text("Colour contexts").font(.headline)
                .accessibilityAddTraits(.isHeader).accessibilityHeading(.h2)
            Sample(label: "App") {
                Sample(label: "Dark") {
                    Sample(label: "Light") {
                        Sample(label: "Reset") { EmptyView() }.context(app)
                    }.context("light")
                }.context("dark")
            }
            Sample(label: "Plum") {
                Sample(label: "Unknown") { EmptyView() }.context("unknown")
            }.context("plum")
        }.modifier(panel)
    }
    var settings: some View {
        VStack(alignment: .leading, spacing: gap("item")) {
            Picker("Appearance", selection: $mode) {
                ForEach(["System", "Light", "Dark"], id: \.self) { Text($0) }
            }.pickerStyle(.segmented)
            HStack(spacing: gap("group")) {
                Toggle("Compact", isOn: $compact)
                Toggle("Stars", isOn: $stars).disabled(solid)
                Toggle("Solid", isOn: $solid)
            }
            Toggle("Double sample text", isOn: $enlarged)
        }.modifier(panel)
    }
    var body: some View {
        ZStack {
            Sky(plain: plain, ambient: true).ignoresSafeArea()
            ScrollView {
                VStack(alignment: .leading, spacing: gap(compact ? "item" : "section")) {
                    HStack(spacing: gap("section")) {
                        Image(systemName: "paperplane.fill").resizable().scaledToFit().padding(10)
                            .frame(width: 52, height: 52).background(Sky(plain: plain))
                            .clipShape(RoundedRectangle(cornerRadius: radius("panel"))).accessibilityHidden(true)
                        VStack(alignment: .leading) {
                            Text("CONSTELLATION · 01").font(.caption.bold()).tracking(1)
                            Text("Field notes").sampleFont(.largeTitle.bold(), .largeTitle, .bold)
                                .accessibilityAddTraits(.isHeader).accessibilityHeading(.h1)
                        }
                        Spacer()
                    }.padding(gap("region")).foregroundStyle(.white).background(Sky(plain: plain, stars: stars))
                        .clipShape(RoundedRectangle(cornerRadius: radius("feature")))
                    settings
                    Journal().modifier(panel)
                    samples
                    VStack(alignment: .leading, spacing: gap("item")) {
                        Text("Type scale").sampleFont(.title2.bold(), .title2, .bold)
                            .accessibilityAddTraits(.isHeader).accessibilityHeading(.h2)
                        Text("Heading 2 · Transects").sampleFont(.title3.weight(.semibold), .title3, .semibold)
                            .accessibilityAddTraits(.isHeader).accessibilityHeading(.h3)
                        Text("Heading 3 · Locations").sampleFont(.headline, .headline, .semibold)
                            .accessibilityAddTraits(.isHeader).accessibilityHeading(.h4)
                        Text("Heading 4 · North ridge").sampleFont(.subheadline.weight(.semibold), .subheadline, .semibold)
                            .accessibilityAddTraits(.isHeader).accessibilityHeading(.h5)
                        Text("Same size · Sample A").sampleFont(.subheadline.weight(.semibold), .subheadline, .semibold)
                            .accessibilityAddTraits(.isHeader).accessibilityHeading(.h6)
                        Text("Body · Morning observations along the coast.").sampleFont(.body, .body)
                        Text("Caption · Synthetic readings only").sampleFont(.caption, .caption1)
                    }.modifier(panel)
                }.frame(maxWidth: 760).padding(gap("section")).frame(maxWidth: .infinity)
            }
        }.context(app).environment(\.enlargedSample, enlarged)
    }
}

let arguments = CommandLine.arguments
let capture = arguments.contains("--capture")
let application = NSApplication.shared
application.setActivationPolicy(capture ? .accessory : .regular)
let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 800, height: 800),
                      styleMask: [.titled, .closable, .resizable], backing: .buffered, defer: false)
window.title = "Field notes · Constellation validation"
window.minSize = NSSize(width: 360, height: 400)
window.isReleasedWhenClosed = false
window.contentView = NSHostingView(rootView: Specimen())
window.center()
if arguments.contains("--verify-actions") {
    // Capture the hosting view only, and never label a background window active.
    Task { @MainActor in
        do {
            for mode in ["Light", "Dark"] {
                let view = NSHostingView(rootView: Specimen(mode: mode))
                window.contentView = view
                window.makeKeyAndOrderFront(nil)
                application.activate(ignoringOtherApps: true)
                for _ in 0..<200 {
                    try await Task.sleep(for: .milliseconds(100))
                    if application.isActive && window.isKeyWindow { break }
                }
                try await Task.sleep(for: .milliseconds(400))
                guard application.isActive, window.isKeyWindow else {
                    print("Not active/key; no evidence recorded. Retry with the specimen in front.")
                    exit(1)
                }
                let bitmap = view.bitmapImageRepForCachingDisplay(in: view.bounds)!
                view.cacheDisplay(in: view.bounds, to: bitmap)
                let path = "validation/captures/native-key-" + mode.lowercased() + ".png"
                try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: path))
                print(path, "active:", application.isActive, "key:", window.isKeyWindow)
            }
        } catch { print(error); exit(1) }
        application.terminate(nil)
    }
    application.run()
} else if capture {
    for (mode, width, height, large) in [("Light", 800, 1150, false), ("Dark", 390, 1130, false),
                                         ("Light", 390, 850, true)] {
        let size = NSSize(width: width, height: height)
        window.setContentSize(size)
        window.center()
        let view = NSHostingView(rootView: Specimen(mode: mode, compact: mode == "Dark",
                                                   solid: large, enlarged: large))
        window.contentView = view
        view.frame = NSRect(origin: .zero, size: size)
        window.orderBack(nil)
        RunLoop.main.run(until: Date().addingTimeInterval(0.45))
        view.layoutSubtreeIfNeeded()
        let bitmap = view.bitmapImageRepForCachingDisplay(in: view.bounds)!
        view.cacheDisplay(in: view.bounds, to: bitmap)
        let file = "validation/captures/native-" + (large ? "large" : mode.lowercased()) + ".png"
        try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: file))
        print(file, view.bounds, bitmap.pixelsWide, bitmap.pixelsHigh)
    }
    window.orderOut(nil)
} else {
    _ = NotificationCenter.default.addObserver(forName: NSWindow.willCloseNotification,
        object: window, queue: .main) { _ in NSApp.terminate(nil) }
    window.makeKeyAndOrderFront(nil)
    application.activate()
    application.run()
}
