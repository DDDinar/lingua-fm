import AppKit
let folder = URL(fileURLWithPath: CommandLine.arguments[1])
try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
for size in [16, 32, 128, 256, 512] {
    for scale in [1, 2] {
        let pixels = size * scale
        let image = NSImage(size: NSSize(width: pixels, height: pixels))
        image.lockFocus()
        let rect = NSRect(x: 0, y: 0, width: pixels, height: pixels)
        let inset = CGFloat(pixels) * 0.075
        let panel = NSBezierPath(roundedRect: rect.insetBy(dx: inset, dy: inset), xRadius: CGFloat(pixels) * 0.22, yRadius: CGFloat(pixels) * 0.22)
        NSGradient(starting: NSColor(calibratedRed: 0.17, green: 0.20, blue: 0.26, alpha: 1),
                   ending: NSColor(calibratedRed: 0.035, green: 0.045, blue: 0.07, alpha: 1))!.draw(in: panel, angle: -60)
        let heights: [CGFloat] = [0.16, 0.30, 0.43, 0.24, 0.38, 0.15]
        NSColor(calibratedRed: 1, green: 0.57, blue: 0.23, alpha: 1).setFill()
        for (i, height) in heights.enumerated() {
            let width = CGFloat(pixels) * 0.052
            let x = CGFloat(pixels) * (0.25 + CGFloat(i) * 0.09)
            let h = height * CGFloat(pixels)
            NSBezierPath(roundedRect: NSRect(x: x, y: (CGFloat(pixels) - h) / 2, width: width, height: h),
                         xRadius: width / 2, yRadius: width / 2).fill()
        }
        image.unlockFocus()
        let bitmap = NSBitmapImageRep(data: image.tiffRepresentation!)!
        let name = "icon_\(size)x\(size)" + (scale == 2 ? "@2x" : "") + ".png"
        try bitmap.representation(using: .png, properties: [:])!.write(to: folder.appendingPathComponent(name))
    }
}
