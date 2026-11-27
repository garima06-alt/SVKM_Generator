import Foundation
import Vision
import AppKit

guard CommandLine.arguments.count > 1 else {
    fputs("Usage: vision_ocr <image_path>\n", stderr)
    exit(1)
}

let path = CommandLine.arguments[1]

guard let image = NSImage(contentsOfFile: path),
      let tiffData = image.tiffRepresentation,
      let rep = NSBitmapImageRep(data: tiffData),
      let cgImage = rep.cgImage else {
    fputs("Error: Could not load image from \(path)\n", stderr)
    exit(1)
}

let request = VNRecognizeTextRequest { (req, err) in
    if let err = err {
        fputs("Vision error: \(err.localizedDescription)\n", stderr)
        return
    }
    guard let observations = req.results as? [VNRecognizedTextObservation] else { return }
    // Sort strictly from top to bottom (y: 1.0 is top, 0.0 is bottom in Vision coordinates)
    let sorted = observations.sorted { $0.boundingBox.origin.y > $1.boundingBox.origin.y }
    for obs in sorted {
        if let top = obs.topCandidates(1).first {
            print(top.string)
        }
    }
}

request.recognitionLevel = .accurate
request.usesLanguageCorrection = false

let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
do {
    try handler.perform([request])
} catch {
    fputs("Perform error: \(error.localizedDescription)\n", stderr)
    exit(1)
}
