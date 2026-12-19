import SwiftUI

@main
struct DheenPublicApp: App {
    @StateObject private var coordinator = DheenBridgeCoordinator()
    @StateObject private var notifManager = NotificationAndAlarmManager.shared

    var body: some Scene {
        WindowGroup {
            ZStack {
                DheenWebViewContainer(coordinator: coordinator)
                    .ignoresSafeArea()

                if let alarm = notifManager.activeAlarmPopup {
                    AzanAlarmOverlayView(alarm: alarm) {
                        TasbihAudioEngine.shared.stopAlarm()
                        notifManager.activeAlarmPopup = nil
                    }
                    .transition(.opacity)
                }
            }
            .sheet(item: Binding(
                get: { coordinator.browserSheetURL.map { IdentifiableURL(url: $0) } },
                set: { if $0 == nil { coordinator.browserSheetURL = nil } }
            )) { item in
                DoubtBrowserModal(urlString: item.url, isDark: coordinator.browserIsDark) {
                    coordinator.browserSheetURL = nil
                }
            }
        }
    }
}

private struct IdentifiableURL: Identifiable {
    let id = UUID()
    let url: String
}

struct AzanAlarmOverlayView: View {
    let alarm: AzanAlarmPopupData
    let onDismiss: () -> Void

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [Color(red: 0.02, green: 0.14, blue: 0.10), Color(red: 0.04, green: 0.24, blue: 0.17)],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            .ignoresSafeArea()

            VStack(spacing: 18) {
                Text(alarm.brandTitle)
                    .font(.caption.bold())
                    .tracking(1.6)
                    .foregroundColor(Color(red: 0.83, green: 0.69, blue: 0.22))

                Text(alarm.prayerName)
                    .font(.system(size: 34, weight: .heavy))
                    .foregroundColor(.white)

                if !alarm.timeText.isEmpty {
                    Text(alarm.timeText)
                        .font(.system(size: 46, weight: .bold, design: .rounded))
                        .foregroundColor(Color(red: 0.98, green: 0.88, blue: 0.56))
                }

                if !alarm.hijriText.isEmpty {
                    Text(alarm.hijriText)
                        .font(.subheadline.weight(.semibold))
                        .foregroundColor(.white.opacity(0.85))
                }

                if !alarm.subtitle.isEmpty {
                    Text(alarm.subtitle)
                        .font(.footnote)
                        .multilineTextAlignment(.center)
                        .foregroundColor(.white.opacity(0.75))
                        .padding(.horizontal, 28)
                }

                Spacer().frame(height: 16)

                Button(action: onDismiss) {
                    Text(alarm.cancelLabel)
                        .font(.headline.bold())
                        .foregroundColor(Color(red: 0.02, green: 0.14, blue: 0.10))
                        .padding(.horizontal, 44)
                        .padding(.vertical, 14)
                        .background(Color(red: 0.83, green: 0.69, blue: 0.22))
                        .clipShape(Capsule())
                }
            }
            .padding(24)
        }
    }
}
