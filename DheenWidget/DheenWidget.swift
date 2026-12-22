import WidgetKit
import SwiftUI

struct DheenSlideItem: Decodable {
    let title: String
    let sub: String?
}

struct DheenScheduleItem: Decodable {
    let t: Double
    let l: String?
    let v: String?
}

struct DheenTimelineSnapshot: Decodable {
    let t: Double
    let h: String?
    let al: String?
    let at: String?
    let s: [DheenSlideItem]?
}

struct DheenPrayerEntry: TimelineEntry {
    let date: Date
    let hijri: String
    let title: String
    let subtitle: String
    let adhanLabel: String
    let adhanTime: String
}

struct DheenProvider: TimelineProvider {
    private let suite = "group.org.sunnah.dheen.public"

    func placeholder(in context: Context) -> DheenPrayerEntry {
        DheenPrayerEntry(
            date: Date(),
            hijri: "Dheen",
            title: "Dheen Sanctuary",
            subtitle: "Prayer & Hijri Reminders",
            adhanLabel: "ADHAN",
            adhanTime: "05:15 AM"
        )
    }

    func getSnapshot(in context: Context, completion: @escaping (DheenPrayerEntry) -> Void) {
        completion(loadEntry(at: Date(), slideOffset: 0))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<DheenPrayerEntry>) -> Void) {
        // iOS-native closed-app rotation: pre-generate 60 rotating timeline entries
        // (1 entry every 2 minutes for 2 hours). WidgetKit automatically advances
        // each slide on Home & Lock Screen even when the app is completely closed,
        // with zero background CPU or battery drain.
        let now = Date()
        var entries: [DheenPrayerEntry] = []
        let count = 60
        let stepSeconds: TimeInterval = 60

        for idx in 0..<count {
            let entryDate = now.addingTimeInterval(Double(idx) * stepSeconds)
            entries.append(loadEntry(at: entryDate, slideOffset: idx))
        }

        let nextReload = now.addingTimeInterval(Double(count) * stepSeconds)
        completion(Timeline(entries: entries, policy: .after(nextReload)))
    }

    private func loadEntry(at date: Date, slideOffset: Int) -> DheenPrayerEntry {
        let defaults = UserDefaults(suiteName: suite) ?? .standard
        let hijriRaw = defaults.string(forKey: "dheen_sanctuary_hijri") ?? ""
        var hijri = hijriRaw.isEmpty ? "Dheen" : hijriRaw

        var title = defaults.string(forKey: "dheen_sanctuary_title") ?? "Dheen Sanctuary"
        var subtitle = "Open Dheen to sync prayer & Hijri times"
        var adhanLabel = defaults.string(forKey: "dheen_sanctuary_adhan_label") ?? "ADHAN"
        var adhanTime = defaults.string(forKey: "dheen_sanctuary_adhan_time") ?? "--:--"

        // Prefer 72h time-windowed snapshots so closed-app widget switches prayer windows
        // (Subh -> Dhuhr -> Asr -> Maghrib/Hijri rollover -> Isha -> Tahajjud) automatically
        let entryMs = date.timeIntervalSince1970 * 1000.0
        var matchedSnapshot = false
        if let tlJson = defaults.string(forKey: "dheen_sanctuary_timeline"),
           let data = tlJson.data(using: .utf8),
           let timeline = try? JSONDecoder().decode([DheenTimelineSnapshot].self, from: data),
           !timeline.isEmpty {
            var best: DheenTimelineSnapshot?
            for snap in timeline where snap.t <= entryMs {
                if best == nil || snap.t >= (best?.t ?? 0) {
                    best = snap
                }
            }
            if let snap = best, let slides = snap.s, !slides.isEmpty {
                let slide = slides[slideOffset % slides.count]
                if !slide.title.isEmpty { title = slide.title }
                subtitle = slide.sub ?? ""
                if let h = snap.h, !h.isEmpty { hijri = h }
                if let al = snap.al, !al.isEmpty { adhanLabel = al }
                if let at = snap.at, !at.isEmpty { adhanTime = at }
                matchedSnapshot = true
            }
        }

        // Fallback to flat slide array synced from app.js
        if !matchedSnapshot,
           let slidesJson = defaults.string(forKey: "dheen_sanctuary_slides"),
           let data = slidesJson.data(using: .utf8),
           let slides = try? JSONDecoder().decode([DheenSlideItem].self, from: data),
           !slides.isEmpty {
            let slide = slides[slideOffset % slides.count]
            if !slide.title.isEmpty { title = slide.title }
            subtitle = slide.sub ?? ""
        }

        // Resolve live upcoming Adhan from 48h prayer schedule for this entry's exact timestamp
        if !matchedSnapshot,
           let schedJson = defaults.string(forKey: "dheen_prayer_schedule"),
           let data = schedJson.data(using: .utf8),
           let schedule = try? JSONDecoder().decode([DheenScheduleItem].self, from: data) {
            for item in schedule where item.t > entryMs {
                if let l = item.l, !l.isEmpty { adhanLabel = l }
                if let v = item.v, !v.isEmpty { adhanTime = v }
                break
            }
        }

        return DheenPrayerEntry(
            date: date,
            hijri: hijri,
            title: title,
            subtitle: subtitle,
            adhanLabel: adhanLabel,
            adhanTime: adhanTime
        )
    }
}

struct DheenWidgetEntryView: View {
    @Environment(\.widgetFamily) private var family
    var entry: DheenProvider.Entry

    private var darkEmerald: Color { Color(red: 0.024, green: 0.196, blue: 0.145) }
    private var deepEmerald: Color { Color(red: 0.024, green: 0.306, blue: 0.231) }
    private var subEmerald: Color { Color(red: 0.051, green: 0.231, blue: 0.180).opacity(0.85) }
    private var labelEmerald: Color { Color(red: 0.016, green: 0.471, blue: 0.341) }
    private var amberChevron: Color { Color(red: 0.722, green: 0.525, blue: 0.043) }
    private var goldBorder: Color { Color.white.opacity(0.75) }
    private var pillSurface: Color { Color.white.opacity(0.45) }
    private var emeraldGradient: LinearGradient {
        LinearGradient(
            colors: [
                Color(red: 0.87, green: 0.90, blue: 0.88).opacity(0.95),
                Color(red: 0.76, green: 0.81, blue: 0.79).opacity(0.92),
                Color(red: 0.68, green: 0.73, blue: 0.71).opacity(0.95)
            ],
            startPoint: .topLeading,
            endPoint: .bottomTrailing
        )
    }

    var body: some View {
        if #available(iOS 16.0, *), family == .accessoryRectangular {
            lockScreenView
        } else {
            switch family {
            case .systemSmall:
                smallWidgetView
            case .systemLarge:
                largeWidgetView
            default:
                mediumWidgetView
            }
        }
    }

    private var lockScreenView: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(entry.hijri)
                .font(.caption2.bold())
                .lineLimit(1)
                .minimumScaleFactor(0.7)
            Text(entry.title)
                .font(.caption.bold())
                .lineLimit(1)
                .minimumScaleFactor(0.7)
            Text("\(entry.adhanLabel) \(entry.adhanTime)")
                .font(.caption2)
                .opacity(0.85)
                .lineLimit(1)
                .minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private var smallWidgetView: some View {
        // Small widget: ONLY show Adhan time centered (clean, zero truncation)
        VStack(spacing: 4) {
            Text(entry.adhanLabel)
                .font(.system(size: 12.5, weight: .bold))
                .foregroundColor(labelEmerald)
                .lineLimit(1)
                .minimumScaleFactor(0.75)

            Text(entry.adhanTime)
                .font(.system(size: 28, weight: .heavy, design: .rounded))
                .foregroundColor(darkEmerald)
                .lineLimit(1)
                .minimumScaleFactor(0.65)
        }
        .padding(14)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .center)
        .background(emeraldGradient)
        .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 24, style: .continuous)
                .stroke(goldBorder, lineWidth: 1.2)
        )
    }

    private var mediumWidgetView: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text(entry.hijri)
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(deepEmerald)
                    .lineLimit(1)
                    .minimumScaleFactor(0.7)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 3.5)
                    .background(pillSurface)
                    .clipShape(Capsule())
                    .overlay(Capsule().stroke(goldBorder, lineWidth: 0.9))
                Spacer()
                Text("›")
                    .font(.system(size: 18, weight: .bold))
                    .foregroundColor(amberChevron)
            }

            HStack(alignment: .center, spacing: 10) {
                VStack(alignment: .leading, spacing: 3) {
                    Text(entry.title)
                        .font(.system(size: 16, weight: .bold))
                        .foregroundColor(darkEmerald)
                        .lineLimit(2)
                        .minimumScaleFactor(0.68)

                    if !entry.subtitle.isEmpty {
                        Text(entry.subtitle)
                            .font(.system(size: 11.5))
                            .foregroundColor(subEmerald)
                            .lineLimit(2)
                            .minimumScaleFactor(0.7)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)

                if !entry.adhanTime.isEmpty {
                    VStack(spacing: 2) {
                        Text(entry.adhanLabel)
                            .font(.system(size: 9.5, weight: .bold))
                            .foregroundColor(labelEmerald)
                            .lineLimit(1)
                            .minimumScaleFactor(0.68)
                        Text(entry.adhanTime)
                            .font(.system(size: 14, weight: .heavy, design: .rounded))
                            .foregroundColor(darkEmerald)
                            .lineLimit(1)
                            .minimumScaleFactor(0.68)
                    }
                    .padding(.horizontal, 11)
                    .padding(.vertical, 8)
                    .background(pillSurface)
                    .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
                    .overlay(RoundedRectangle(cornerRadius: 14, style: .continuous).stroke(goldBorder, lineWidth: 0.9))
                }
            }
        }
        .padding(14)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .center)
        .background(emeraldGradient)
        .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 24, style: .continuous)
                .stroke(goldBorder, lineWidth: 1.2)
        )
    }

    private var largeWidgetView: some View {
        VStack(alignment: .leading, spacing: 14) {
            HStack {
                Text(entry.hijri)
                    .font(.system(size: 13, weight: .bold))
                    .foregroundColor(deepEmerald)
                    .lineLimit(1)
                    .minimumScaleFactor(0.75)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 5)
                    .background(pillSurface)
                    .clipShape(Capsule())
                    .overlay(Capsule().stroke(goldBorder, lineWidth: 1.0))
                Spacer()
                Text("Dheen")
                    .font(.system(size: 12, weight: .bold))
                    .foregroundColor(amberChevron)
            }

            Spacer(minLength: 4)

            VStack(alignment: .leading, spacing: 6) {
                Text(entry.title)
                    .font(.system(size: 23, weight: .heavy))
                    .foregroundColor(darkEmerald)
                    .lineLimit(4)
                    .minimumScaleFactor(0.65)

                if !entry.subtitle.isEmpty {
                    Text(entry.subtitle)
                        .font(.system(size: 14.5))
                        .foregroundColor(subEmerald)
                        .lineLimit(4)
                        .minimumScaleFactor(0.7)
                }
            }

            Spacer(minLength: 4)

            if !entry.adhanTime.isEmpty {
                HStack {
                    Text(entry.adhanLabel)
                        .font(.system(size: 12, weight: .bold))
                        .foregroundColor(labelEmerald)
                        .lineLimit(1)
                        .minimumScaleFactor(0.7)
                    Spacer()
                    Text(entry.adhanTime)
                        .font(.system(size: 19, weight: .heavy, design: .rounded))
                        .foregroundColor(darkEmerald)
                        .lineLimit(1)
                        .minimumScaleFactor(0.7)
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 12)
                .background(pillSurface)
                .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: 16, style: .continuous).stroke(goldBorder, lineWidth: 1.0))
            }
        }
        .padding(18)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .background(emeraldGradient)
        .clipShape(RoundedRectangle(cornerRadius: 26, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 26, style: .continuous)
                .stroke(goldBorder, lineWidth: 1.3)
        )
    }
}

@main
struct DheenWidget: Widget {
    let kind: String = "DheenWidget"

    private var supportedWidgetFamilies: [WidgetFamily] {
        if #available(iOS 16.0, *) {
            return [.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular]
        } else {
            return [.systemSmall, .systemMedium, .systemLarge]
        }
    }

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: DheenProvider()) { entry in
            DheenWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Dheen Sanctuary")
        .description("Curved, live-rotating prayer windows and Hijri reminders.")
        .supportedFamilies(supportedWidgetFamilies)
    }
}
