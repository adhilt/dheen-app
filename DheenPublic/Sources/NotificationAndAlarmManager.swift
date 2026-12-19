import Foundation
import UserNotifications
import WidgetKit
import Combine

struct AzanAlarmPopupData: Identifiable {
    let id = UUID()
    let prayerName: String
    let timeText: String
    let hijriText: String
    let brandTitle: String
    let subtitle: String
    let cancelLabel: String
}

final class NotificationAndAlarmManager: NSObject, ObservableObject, UNUserNotificationCenterDelegate {
    static let shared = NotificationAndAlarmManager()
    static let appGroupId = "group.org.sunnah.dheen.public"

    @Published var hasNotificationPermission: Bool = false
    @Published var activeAlarmPopup: AzanAlarmPopupData?
    var pendingOpenNotifications: Bool = false

    var onPermissionChanged: (() -> Void)?
    var onOpenNotificationsRequested: (() -> Void)?

    private override init() {
        super.init()
        UNUserNotificationCenter.current().delegate = self
        refreshPermissionStatus()
    }

    func refreshPermissionStatus() {
        UNUserNotificationCenter.current().getNotificationSettings { [weak self] settings in
            let granted = settings.authorizationStatus == .authorized ||
                          settings.authorizationStatus == .provisional
            DispatchQueue.main.async {
                self?.hasNotificationPermission = granted
                self?.onPermissionChanged?()
            }
        }
    }

    func requestPermission() {
        var opts: UNAuthorizationOptions = [.alert, .sound, .badge]
        if #available(iOS 15.0, *) {
            opts.insert(.timeSensitive)
        }
        UNUserNotificationCenter.current().requestAuthorization(options: opts) { [weak self] granted, _ in
            DispatchQueue.main.async {
                self?.hasNotificationPermission = granted
                self?.onPermissionChanged?()
            }
        }
    }

    func saveSharedValue(_ value: String, forKey key: String) {
        let defaults = UserDefaults(suiteName: Self.appGroupId) ?? .standard
        defaults.set(value, forKey: key)
        WidgetCenter.shared.reloadAllTimelines()
    }

    func saveSanctuarySlides(json: String, hijri: String, adhanLabel: String, adhanTime: String) {
        let defaults = UserDefaults(suiteName: Self.appGroupId) ?? .standard
        defaults.set(json, forKey: "dheen_sanctuary_slides")
        defaults.set(hijri, forKey: "dheen_sanctuary_hijri")
        defaults.set(adhanLabel, forKey: "dheen_sanctuary_adhan_label")
        defaults.set(adhanTime, forKey: "dheen_sanctuary_adhan_time")
        defaults.set(true, forKey: "dheen_sanctuary_active")
        WidgetCenter.shared.reloadAllTimelines()
    }

    func scheduleAzanAlarms(json: String, enabled: Bool) {
        let center = UNUserNotificationCenter.current()
        center.removeAllPendingNotificationRequests()
        guard enabled,
              let data = json.data(using: .utf8),
              let arr = try? JSONSerialization.jsonObject(with: data) as? [[String: Any]] else {
            return
        }

        TasbihAudioEngine.shared.ensureAzanSoundFileInLibrary()

        // iOS allows up to 64 pending local notifications
        for (idx, item) in arr.prefix(60).enumerated() {
            guard let triggerMs = item["triggerAtMs"] as? Double else { continue }
            let fireDate = Date(timeIntervalSince1970: triggerMs / 1000.0)
            if fireDate <= Date() { continue }

            let prayer = (item["prayer"] as? String) ?? "Adhan"
            let timeStr = (item["timeStr"] as? String) ?? ""
            let hijri = (item["hijri"] as? String) ?? ""
            let brand = (item["brand"] as? String) ?? "DHEEN • ADHAN ALARM"
            let subtitle = (item["subtitle"] as? String) ?? prayer
            let cancelTxt = (item["cancelLabel"] as? String) ?? "CANCEL"

            let content = UNMutableNotificationContent()
            content.title = "\(prayer) \(timeStr)".trimmingCharacters(in: .whitespaces)
            content.subtitle = hijri
            content.body = subtitle
            content.sound = UNNotificationSound(named: UNNotificationSoundName("azan_tasbih.wav"))
            content.userInfo = [
                "isAzan": true,
                "prayer": prayer,
                "timeStr": timeStr,
                "hijri": hijri,
                "brand": brand,
                "subtitle": subtitle,
                "cancelLabel": cancelTxt
            ]
            if #available(iOS 15.0, *) {
                content.interruptionLevel = .timeSensitive
            }

            let comps = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute, .second], from: fireDate)
            let trigger = UNCalendarNotificationTrigger(dateMatching: comps, repeats: false)
            let req = UNNotificationRequest(identifier: "dheen_azan_\(idx)", content: content, trigger: trigger)
            center.add(req)
        }
    }

    func cancelAllNotifications() {
        UNUserNotificationCenter.current().removeAllPendingNotificationRequests()
        UNUserNotificationCenter.current().removeAllDeliveredNotifications()
    }

    // Show full-screen in-app popup when Adhan notification arrives in foreground
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        let info = notification.request.content.userInfo
        if (info["isAzan"] as? Bool) == true || info["prayer"] != nil {
            presentPopup(from: info)
        }
        completionHandler([.banner, .sound])
    }

    // Handle tap: Adhan opens alarm popup; Sanctuary notification opens Notifications modal
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        let info = response.notification.request.content.userInfo
        if (info["isAzan"] as? Bool) == true || (info["openNotifications"] as? Bool) != true && info["prayer"] != nil {
            presentPopup(from: info)
        } else {
            DispatchQueue.main.async {
                self.pendingOpenNotifications = true
                self.onOpenNotificationsRequested?()
            }
        }
        completionHandler()
    }

    private func presentPopup(from info: [AnyHashable: Any]) {
        DispatchQueue.main.async {
            TasbihAudioEngine.shared.playAlarmLoop()
            self.activeAlarmPopup = AzanAlarmPopupData(
                prayerName: (info["prayer"] as? String) ?? "Adhan",
                timeText: (info["timeStr"] as? String) ?? "",
                hijriText: (info["hijri"] as? String) ?? "",
                brandTitle: (info["brand"] as? String) ?? "DHEEN • ADHAN ALARM",
                subtitle: (info["subtitle"] as? String) ?? "",
                cancelLabel: (info["cancelLabel"] as? String) ?? "CANCEL"
            )
        }
    }
}
