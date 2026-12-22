import Foundation
import SwiftUI
import WebKit
import UIKit

final class DheenBridgeCoordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate, ObservableObject {
    weak var webView: WKWebView?
    let locationCompass = LocationAndCompassManager()
    let notifManager = NotificationAndAlarmManager.shared
    let pdfManager = PdfBridgeManager()

    @Published var browserSheetURL: String?
    @Published var browserIsDark: Bool = false

    override init() {
        super.init()
        locationCompass.onStateChanged = { [weak self] in
            self?.pushStateToJS()
        }
        notifManager.onPermissionChanged = { [weak self] in
            self?.pushStateToJS()
        }
        notifManager.onOpenNotificationsRequested = { [weak self] in
            self?.openNotificationsInWebView()
        }
    }

    func openNotificationsInWebView() {
        DispatchQueue.main.async { [weak self] in
            guard let wv = self?.webView else { return }
            wv.evaluateJavaScript("if (typeof openNotificationsModal === 'function') { openNotificationsModal(); }", completionHandler: nil)
        }
    }

    func pushStateToJS() {
        guard let wv = webView else { return }
        let locEscaped = locationCompass.lastLocationJson
            .replacingOccurrences(of: "\\", with: "\\\\")
            .replacingOccurrences(of: "'", with: "\\'")
        let js = """
        window.__dheenIosState = {
          notifPermission: \(notifManager.hasNotificationPermission ? "true" : "false"),
          locationJson: '\(locEscaped)',
          hasCompass: \(locationCompass.hasCompassSensor ? "true" : "false"),
          heading: \(locationCompass.headingDegrees),
          openNotifications: \(notifManager.pendingOpenNotifications ? "true" : "false")
        };
        """
        DispatchQueue.main.async {
            wv.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any],
              let target = body["target"] as? String,
              let method = body["method"] as? String else { return }
        let args = body["args"] as? [Any] ?? []
        let _ = body["callbackId"] as? String

        switch target {
        case "NativeNotif":
            handleNativeNotif(method: method, args: args)
        case "NativeCompass":
            handleNativeCompass(method: method)
        case "NativeTasbih":
            handleNativeTasbih(method: method, args: args)
        case "NativeBrowser":
            handleNativeBrowser(method: method, args: args)
        default:
            break
        }
    }

    private func handleNativeNotif(method: String, args: [Any]) {
        switch method {
        case "requestPermission":
            notifManager.requestPermission()
        case "requestLocationPermission":
            locationCompass.requestLocationPermission()
        case "setPrayerSchedule":
            if let json = args.first as? String {
                notifManager.saveSharedValue(json, forKey: "dheen_prayer_schedule")
            }
        case "setSanctuaryTimeline":
            if let json = args.first as? String {
                notifManager.saveSanctuaryTimeline(json: json)
            }
        case "setSanctuarySlides":
            let json = (args.first as? String) ?? "[]"
            let hijri = (args.dropFirst().first as? String) ?? ""
            let adhanLabel = (args.dropFirst(2).first as? String) ?? ""
            let adhanTime = (args.dropFirst(3).first as? String) ?? ""
            notifManager.saveSanctuarySlides(json: json, hijri: hijri, adhanLabel: adhanLabel, adhanTime: adhanTime)
        case "clearOpenNotifications":
            notifManager.pendingOpenNotifications = false
        case "requestPinWidget":
            presentWidgetGuideAlert()
        case "updateSanctuaryNotification":
            let hijri = (args.first as? String) ?? ""
            let title = (args.dropFirst().first as? String) ?? ""
            let sub = (args.dropFirst(2).first as? String) ?? ""
            let adhanLabel = (args.dropFirst(3).first as? String) ?? ""
            let adhanTime = (args.dropFirst(4).first as? String) ?? ""
            notifManager.updateSingleSlide(hijri: hijri, title: title, sub: sub, adhanLabel: adhanLabel, adhanTime: adhanTime)
        case "cancelNotification":
            notifManager.cancelAllNotifications()
        case "setAzanAlarmConfig":
            let json = (args.first as? String) ?? "[]"
            let enabled = (args.dropFirst().first as? Bool) ?? true
            notifManager.scheduleAzanAlarms(json: json, enabled: enabled)
        default:
            break
        }
    }

    private func handleNativeCompass(method: String) {
        switch method {
        case "start":
            locationCompass.startCompass()
        case "stop":
            locationCompass.stopCompass()
        default:
            break
        }
    }

    private func handleNativeTasbih(method: String, args: [Any]) {
        switch method {
        case "playClick":
            TasbihAudioEngine.shared.playClick(isMark: false)
        case "markAudio":
            TasbihAudioEngine.shared.playClick(isMark: true)
        case "vibrate":
            let ms = (args.first as? Double) ?? 25.0
            TasbihAudioEngine.shared.vibrate(ms: ms)
        case "vibratePattern":
            let arr = (args.first as? [Double]) ?? [0, 40, 60, 40]
            var delayMs = 0.0
            for (i, dur) in arr.enumerated() {
                if i % 2 == 1 {
                    DispatchQueue.main.asyncAfter(deadline: .now() + delayMs / 1000.0) {
                        TasbihAudioEngine.shared.vibrate(ms: dur)
                    }
                }
                delayMs += max(0.0, dur)
            }
        default:
            break
        }
    }

    private func handleNativeBrowser(method: String, args: [Any]) {
        switch method {
        case "openExternalUrl":
            if let raw = args.first as? String, let url = URL(string: raw) {
                DispatchQueue.main.async {
                    UIApplication.shared.open(url, options: [:], completionHandler: nil)
                }
            }
        case "openInAppBrowser":
            let url = (args.first as? String) ?? "https://notebooklm.google.com"
            let theme = (args.dropFirst().first as? String) ?? "light"
            DispatchQueue.main.async {
                self.browserIsDark = theme.lowercased() == "dark"
                self.browserSheetURL = url
            }
        case "updateTheme":
            let theme = (args.first as? String) ?? "light"
            DispatchQueue.main.async {
                self.browserIsDark = theme.lowercased() == "dark"
            }
        case "shareText":
            let text = (args.first as? String) ?? ""
            presentShareSheet(items: [text])
        case "shareAssetOrData":
            let name = (args.first as? String) ?? "dheen_share.txt"
            let pathOrData = (args.dropFirst().first as? String) ?? ""
            let tmp = FileManager.default.temporaryDirectory.appendingPathComponent(name)
            let cleanAsset = pathOrData.trimmingCharacters(in: CharacterSet(charactersIn: "/"))
            if let assetUrl = Bundle.main.url(forResource: cleanAsset, withExtension: nil, subdirectory: "Assets"),
               let assetData = try? Data(contentsOf: assetUrl) {
                try? assetData.write(to: tmp, options: .atomic)
            } else if pathOrData.hasPrefix("data:") || pathOrData.contains(";base64,"),
                      let b64 = pathOrData.components(separatedBy: ",").last,
                      let decoded = Data(base64Encoded: b64, options: .ignoreUnknownCharacters) {
                try? decoded.write(to: tmp, options: .atomic)
            } else {
                try? pathOrData.write(to: tmp, atomically: true, encoding: .utf8)
            }
            presentShareSheet(items: [tmp])
        case "shareFile":
            let path = (args.first as? String) ?? ""
            let url = URL(fileURLWithPath: path)
            if FileManager.default.fileExists(atPath: path) {
                presentShareSheet(items: [url])
            }
        case "deleteFile":
            let path = (args.first as? String) ?? ""
            if !path.isEmpty && FileManager.default.fileExists(atPath: path) {
                try? FileManager.default.removeItem(atPath: path)
            }
        default:
            break
        }
    }

    private func handlePdf(method: String, args: [Any], callbackId: String?) {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            guard let self else { return }
            var result: Any = NSNull()
            switch method {
            case "openPdf":
                let src = (args.dropFirst().first as? String) ?? (args.first as? String) ?? ""
                result = self.pdfManager.openPdf(base64OrPath: src)
            case "writePdfChunk":
                let idx = (args.dropFirst().first as? Int) ?? 0
                let chunk = (args.dropFirst(2).first as? String) ?? (args.first as? String) ?? ""
                self.pdfManager.writeChunk(chunk, isFirst: idx == 0)
                result = true
            case "finishPdfChunks":
                result = self.pdfManager.finishChunks()
            case "renderPageBase64":
                let page = (args.dropFirst().first as? Int) ?? 0
                let scale = (args.dropFirst(2).first as? Double) ?? 2.0
                result = self.pdfManager.renderPageDataUri(pageNumber1Based: page + 1, targetWidthPx: Int(scale * 600))
            case "closePdf":
                result = true
            default:
                break
            }

            if let cb = callbackId {
                let jsonArg: String
                if let str = result as? String {
                    let escaped = str.replacingOccurrences(of: "\\", with: "\\\\").replacingOccurrences(of: "'", with: "\\'")
                    jsonArg = "'\(escaped)'"
                } else if let data = try? JSONSerialization.data(withJSONObject: result),
                          let str = String(data: data, encoding: .utf8) {
                    jsonArg = str
                } else {
                    jsonArg = "null"
                }
                DispatchQueue.main.async {
                    self.webView?.evaluateJavaScript("window.__resolveDheenIosCallback('\(cb)', \(jsonArg));", completionHandler: nil)
                }
            }
        }
    }

    private func presentWidgetGuideAlert() {
        DispatchQueue.main.async {
            guard let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
                  let root = scene.windows.first?.rootViewController else { return }
            let ac = UIAlertController(
                title: "Add Dheen Widget",
                message: "1. Go to your iPhone Home Screen (or Lock Screen).\n2. Touch & hold an empty area until apps jiggle.\n3. Tap + in the top corner and search \"Dheen\".\n4. Choose Small, Medium, or Large curved widget — it rotates live even when the app is closed.",
                preferredStyle: .alert
            )
            ac.addAction(UIAlertAction(title: "OK", style: .default))
            root.present(ac, animated: true)
        }
    }

    private func presentShareSheet(items: [Any]) {
        DispatchQueue.main.async {
            guard let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
                  let root = scene.windows.first?.rootViewController else { return }
            let vc = UIActivityViewController(activityItems: items, applicationActivities: nil)
            root.present(vc, animated: true)
        }
    }

    // Handle JS alert() and confirm() cleanly
    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        presentAlert(title: "Dheen", message: message, isConfirm: false) { _ in completionHandler() }
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        presentAlert(title: "Dheen", message: message, isConfirm: true, completion: completionHandler)
    }

    private func presentAlert(title: String, message: String, isConfirm: Bool, completion: @escaping (Bool) -> Void) {
        guard let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
              let root = scene.windows.first?.rootViewController else {
            completion(false)
            return
        }
        let ac = UIAlertController(title: title, message: message, preferredStyle: .alert)
        ac.addAction(UIAlertAction(title: "OK", style: .default) { _ in completion(true) })
        if isConfirm {
            ac.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completion(false) })
        }
        root.present(ac, animated: true)
    }
}

struct DheenWebViewContainer: UIViewRepresentable {
    @ObservedObject var coordinator: DheenBridgeCoordinator

    func makeCoordinator() -> DheenBridgeCoordinator { coordinator }

    func makeUIView(context: Context) -> WKWebView {
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        cfg.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        cfg.setURLSchemeHandler(DheenPdfSchemeHandler(pdfManager: coordinator.pdfManager), forURLScheme: "dheenpdf")

        if let bridgePath = Bundle.main.path(forResource: "DheenNativeBridge", ofType: "js"),
           let bridgeJs = try? String(contentsOfFile: bridgePath, encoding: .utf8) {
            let script = WKUserScript(source: bridgeJs, injectionTime: .atDocumentStart, forMainFrameOnly: false)
            cfg.userContentController.addUserScript(script)
        }
        cfg.userContentController.add(coordinator, name: "dheenBridge")

        let wv = WKWebView(frame: .zero, configuration: cfg)
        wv.navigationDelegate = coordinator
        wv.uiDelegate = coordinator
        wv.scrollView.bounces = true
        wv.scrollView.showsVerticalScrollIndicator = false
        wv.scrollView.showsHorizontalScrollIndicator = false
        wv.isOpaque = false
        coordinator.webView = wv

        if let indexUrl = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Assets") {
            let assetsDir = indexUrl.deletingLastPathComponent()
            wv.loadFileURL(indexUrl, allowingReadAccessTo: assetsDir)
        }
        return wv
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
