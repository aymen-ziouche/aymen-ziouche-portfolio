import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins

// usage: lift in.png out-mask.png  -> writes a grayscale subject mask the size of the input
let a = CommandLine.arguments
let inURL = URL(fileURLWithPath: a[1]), outURL = URL(fileURLWithPath: a[2])
let handler = VNImageRequestHandler(url: inURL)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let r = req.results?.first else { print("NOSUBJECT \(a[1])"); exit(3) }
let buf = try r.generateScaledMaskForImage(forInstances: r.allInstances, from: handler)
let ci = CIImage(cvPixelBuffer: buf)
let ctx = CIContext()
let cs = CGColorSpace(name: CGColorSpace.linearGray)!
try ctx.writePNGRepresentation(of: ci, to: outURL, format: .L8, colorSpace: cs)
print("OK \(a[1]) instances=\(r.allInstances.count)")
