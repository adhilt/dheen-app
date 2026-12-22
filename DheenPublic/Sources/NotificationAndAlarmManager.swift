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

    func saveSanctuaryTimeline(json: String) {
        let defaults = UserDefaults(suiteName: Self.appGroupId) ?? .standard
        defaults.set(json, forKey: "dheen_sanctuary_timeline")
        WidgetCenter.shared.reloadAllTimelines()
    }

    func saveSanctuarySlides(json: String, hijri: String, adhanLabel: String, adhanTime: String) {
        let defaults = UserDefaults(suiteName: Self.appGroupId) ?? .standard
        defaults.set(json, forKey: "dheen_sanctuary_slides")
        defaults.set(hijri, forKey: "dheen_sanctuary_hijri")
        defaults.set(adhanLabel, forKey: "dheen_sanctuary_adhan_label")
        defaults.set(adhanTime, forKey: "dheen_sanctuary_adhan_time")
        defaults.set(true, forKey: "dheen_sanctuary_active")
        if let data = json.data(using: .utf8),
           let arr = try? JSONSerialization.jsonObject(with: data) as? [[String: Any]],
           let first = arr.first {
            if let title = first["title"] as? String, !title.isEmpty {
                defaults.set(title, forKey: "dheen_sanctuary_title")
            }
            if let sub = first["sub"] as? String {
                defaults.set(sub, forKey: "dheen_sanctuary_sub")
            }
        }
        WidgetCenter.shared.reloadAllTimelines()
    }

    func updateSingleSlide(hijri: String, title: String, sub: String, adhanLabel: String, adhanTime: String) {
        let defaults = UserDefaults(suiteName: Self.appGroupId) ?? .standard
        if !hijri.isEmpty { defaults.set(hijri, forKey: "dheen_sanctuary_hijri") }
        if !title.isEmpty { defaults.set(title, forKey: "dheen_sanctuary_title") }
        if !sub.isEmpty { defaults.set(sub, forKey: "dheen_sanctuary_sub") }
        if !adhanLabel.isEmpty { defaults.set(adhanLabel, forKey: "dheen_sanctuary_adhan_label") }
        if !adhanTime.isEmpty { defaults.set(adhanTime, forKey: "dheen_sanctuary_adhan_time") }
        defaults.set(true, forKey: "dheen_sanctuary_active")
        WidgetCenter.shared.reloadAllTimelines()
    }

    func scheduleAzanAlarms(json: String, enabled: Bool) {
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { requests in
            let azanIds = requests.map(\.identifier).filter { $0.hasPrefix("dheen_azan_") }
            if !azanIds.isEmpty {
                center.removePendingNotificationRequests(withIdentifiers: azanIds)
            }
            guard enabled,
                  let data = json.data(using: .utf8),
                  let arr = try? JSONSerialization.jsonObject(with: data) as? [[String: Any]] else {
                return
            }

            TasbihAudioEngine.shared.ensureAzanSoundFileInLibrary()

            // iOS allows up to 64 pending local notifications (7 days x 5 prayers = 35)
            let now = Date()
            var scheduled = 0
            for (idx, item) in arr.enumerated() where scheduled < 60 {
                let triggerMs: Double?
                if let d = item["t"] as? Double {
                    triggerMs = d
                } else if let n = item["t"] as? NSNumber {
                    triggerMs = n.doubleValue
                } else if let d = item["triggerAtMs"] as? Double {
                    triggerMs = d
                } else if let n = item["triggerAtMs"] as? NSNumber {
                    triggerMs = n.doubleValue
                } else {
                    triggerMs = nil
                }
                guard let ms = triggerMs else { continue }
                let fireDate = Date(timeIntervalSince1970: ms / 1000.0)
                if fireDate <= now { continue }

                let prayer = (item["l"] as? String) ?? (item["prayer"] as? String) ?? "Adhan"
                let timeStr = (item["v"] as? String) ?? (item["timeStr"] as? String) ?? ""
                let hijri = (item["h"] as? String) ?? (item["hijri"] as? String) ?? ""
                let brand = (item["b"] as? String) ?? (item["brand"] as? String) ?? "DHEEN • ADHAN ALARM"
                let subtitle = (item["s"] as? String) ?? (item["subtitle"] as? String) ?? prayer
                let cancelTxt = (item["c"] as? String) ?? (item["cancelLabel"] as? String) ?? "CANCEL"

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
                scheduled += 1
            }
        }
    }

    func cancelAllNotifications() {
        let defaults = UserDefaults(suiteName: Self.appGroupId) ?? .standard
        defaults.set(false, forKey: "dheen_sanctuary_active")
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { requests in
            let liveIds = requests.map(\.identifier).filter { !$0.hasPrefix("dheen_azan_") }
            if !liveIds.isEmpty {
                center.removePendingNotificationRequests(withIdentifiers: liveIds)
            }
        }
        center.removeAllDeliveredNotifications()
        WidgetCenter.shared.reloadAllTimelines()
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
        completionHandler([.banner, .sound, .list])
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
