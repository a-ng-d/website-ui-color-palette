// Contact sheet of check frames (3 per row):  swiftc -O sheet.swift -o sheet && ./sheet out.png f1.png f2.png ...
import AppKit
let args = Array(CommandLine.arguments.dropFirst()); let out = args[0]; let files = Array(args.dropFirst())
let imgs = files.compactMap { NSImage(contentsOfFile: $0) }
let w = 480.0, h = imgs.first.map { w * $0.size.height / $0.size.width } ?? 270
let cols = 3.0, rows = ceil(Double(imgs.count) / cols)
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(w*cols), pixelsHigh: Int(h*rows), bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
for (i, im) in imgs.enumerated() { let c = Double(i % 3), r = rows - 1 - Double(i / 3); im.draw(in: NSRect(x: c*w, y: r*h, width: w, height: h)) }
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out))
