import SwiftUI
import WebKit

struct DoubtBrowserModal: View {
    let urlString: String
    let isDark: Bool
    let onDismiss: () -> Void

    @State private var webViewRef: WKWebView?
    @State private var autoScrolling: Bool = false
    @State private var scrollSpeed: Double = 45.0
    @State private var timer: Timer?

    var body: some View {
        VStack(spacing: 0) {
            // Top bar matching Dheen's integrated NotebookLM header
            HStack(spacing: 12) {
                Button(action: {
                    stopScroll()
                    onDismiss()
                }) {
                    Image(systemName: "chevron.left")
                        .font(.system(size: 17, weight: .semibold))
                        .padding(8)
                }

                Text("Dheen • NotebookLM")
                    .font(.headline)
                    .lineLimit(1)

                Spacer()

                Button(action: { webViewRef?.reload() }) {
                    Image(systemName: "arrow.clockwise")
                        .padding(8)
                }

                Button(action: { toggleAutoScroll() }) {
                    Image(systemName: autoScrolling ? "pause.circle.fill" : "chevron.down.circle")
                        .font(.system(size: 19))
                        .foregroundColor(Color(red: 0.02, green: 0.59, blue: 0.41))
                        .padding(6)
                }
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 8)
            .background(isDark ? Color(white: 0.10) : Color(white: 0.97))

            DoubtWebView(urlString: urlString, webViewRef: $webViewRef)

            if autoScrolling {
                HStack(spacing: 12) {
                    Button(action: { toggleAutoScroll() }) {
                        Image(systemName: "pause.fill")
                            .foregroundColor(.white)
                            .padding(8)
                            .background(Color(red: 0.02, green: 0.59, blue: 0.41))
                            .clipShape(Circle())
                    }
                    Slider(value: $scrollSpeed, in: 10...200)
                    Text("\(Int(scrollSpeed)) px/s")
                        .font(.caption.monospacedDigit())
                        .foregroundColor(.secondary)
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 8)
                .background(isDark ? Color(white: 0.12) : Color(white: 0.95))
            }
        }
        .preferredColorScheme(isDark ? .dark : .light)
        .onDisappear { stopScroll() }
    }

    private func toggleAutoScroll() {
        autoScrolling.toggle()
        if autoScrolling {
            timer = Timer.scheduledTimer(withTimeInterval: 0.05, repeats: true) { _ in
                let dy = scrollSpeed * 0.05
                webViewRef?.evaluateJavaScript("window.scrollBy(0, \(dy));", completionHandler: nil)
            }
        } else {
            stopScroll()
        }
    }

    private func stopScroll() {
        autoScrolling = false
        timer?.invalidate()
        timer = nil
    }
}

private struct DoubtWebView: UIViewRepresentable {
    let urlString: String
    @Binding var webViewRef: WKWebView?

    func makeUIView(context: Context) -> WKWebView {
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        let wv = WKWebView(frame: .zero, configuration: cfg)
        DispatchQueue.main.async { webViewRef = wv }
        if let url = URL(string: urlString) {
            wv.load(URLRequest(url: url))
        }
        return wv
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
