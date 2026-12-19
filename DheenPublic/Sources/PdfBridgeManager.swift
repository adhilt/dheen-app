import Foundation
import PDFKit
import UIKit
import WebKit

final class PdfBridgeManager {
    private var currentDoc: PDFDocument?
    private var chunkBuffer: String = ""

    func openPdf(base64OrPath: String) -> Int {
        var doc: PDFDocument?
        let trimmed = base64OrPath.trimmingCharacters(in: .whitespacesAndNewlines)

        if trimmed.hasPrefix("data:") || trimmed.contains(";base64,") {
            let b64 = trimmed.components(separatedBy: ",").last ?? trimmed
            if let data = Data(base64Encoded: b64, options: .ignoreUnknownCharacters) {
                doc = PDFDocument(data: data)
            }
        } else {
            let cleanPath = trimmed
                .replacingOccurrences(of: "file://", with: "")
                .trimmingCharacters(in: CharacterSet(charactersIn: "/"))
            if let url = Bundle.main.url(forResource: cleanPath, withExtension: nil, subdirectory: "Assets") {
                doc = PDFDocument(url: url)
            } else if FileManager.default.fileExists(atPath: trimmed) {
                doc = PDFDocument(url: URL(fileURLWithPath: trimmed))
            }
        }

        guard let loaded = doc else {
            currentDoc = nil
            return -1
        }
        currentDoc = loaded
        return loaded.pageCount
    }

    func writeChunk(_ chunk: String, isFirst: Bool) {
        if isFirst { chunkBuffer = "" }
        chunkBuffer.append(chunk)
    }

    func finishChunks() -> Int {
        let b64 = chunkBuffer
        chunkBuffer = ""
        guard let data = Data(base64Encoded: b64, options: .ignoreUnknownCharacters),
              let doc = PDFDocument(data: data) else {
            currentDoc = nil
            return -1
        }
        currentDoc = doc
        return doc.pageCount
    }

    func renderPageDataUri(pageNumber1Based: Int, targetWidthPx: Int) -> String {
        guard let doc = currentDoc else { return "" }
        let idx = pageNumber1Based - 1
        guard idx >= 0 && idx < doc.pageCount, let page = doc.page(at: idx) else { return "" }

        let bounds = page.bounds(for: .mediaBox)
        let w = max(1.0, bounds.width)
        let reqW = CGFloat(max(240, min(2048, targetWidthPx)))
        let scale = reqW / w
        let size = CGSize(width: bounds.width * scale, height: bounds.height * scale)

        let format = UIGraphicsImageRendererFormat()
        format.scale = 1.0
        let renderer = UIGraphicsImageRenderer(size: size, format: format)
        let img = renderer.image { ctx in
            UIColor.white.set()
            ctx.fill(CGRect(origin: .zero, size: size))
            ctx.cgContext.translateBy(x: 0, y: size.height)
            ctx.cgContext.scaleBy(x: scale, y: -scale)
            page.draw(with: .mediaBox, to: ctx.cgContext)
        }
        guard let png = img.pngData() else { return "" }
        return "data:image/png;base64," + png.base64EncodedString()
    }

    func closePdf() {
        currentDoc = nil
        chunkBuffer = ""
    }
}

final class DheenPdfSchemeHandler: NSObject, WKURLSchemeHandler {
    private let pdfManager: PdfBridgeManager

    init(pdfManager: PdfBridgeManager) {
        self.pdfManager = pdfManager
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(NSError(domain: "DheenPdf", code: -1))
            return
        }
        let host = url.host ?? ""
        let comps = URLComponents(url: url, resolvingAgainstBaseURL: false)
        let bodyStr = urlSchemeTask.request.httpBody.flatMap { String(data: $0, encoding: .utf8) } ?? ""

        var responseText = ""
        switch host {
        case "open":
            responseText = String(pdfManager.openPdf(base64OrPath: bodyStr))
        case "chunk":
            let isFirst = comps?.queryItems?.first(where: { $0.name == "first" })?.value == "1"
            pdfManager.writeChunk(bodyStr, isFirst: isFirst)
            responseText = "1"
        case "finish":
            responseText = String(pdfManager.finishChunks())
        case "render":
            let page = Int(comps?.queryItems?.first(where: { $0.name == "page" })?.value ?? "1") ?? 1
            let width = Int(comps?.queryItems?.first(where: { $0.name == "width" })?.value ?? "1080") ?? 1080
            responseText = pdfManager.renderPageDataUri(pageNumber1Based: page, targetWidthPx: width)
        case "close":
            pdfManager.closePdf()
            responseText = "1"
        default:
            responseText = ""
        }

        let data = responseText.data(using: .utf8) ?? Data()
        let resp = HTTPURLResponse(
            url: url,
            statusCode: 200,
            httpVersion: "HTTP/1.1",
            headerFields: [
                "Content-Type": "text/plain; charset=utf-8",
                "Access-Control-Allow-Origin": "*",
                "Content-Length": "\(data.count)"
            ]
        )!
        urlSchemeTask.didReceive(resp)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}
}
