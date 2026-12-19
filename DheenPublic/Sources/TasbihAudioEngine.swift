import Foundation
import AVFoundation
import UIKit

final class TasbihAudioEngine {
    static let shared = TasbihAudioEngine()
    private var clickPlayer: AVAudioPlayer?
    private var alarmPlayer: AVAudioPlayer?
    private var alarmHapticWorkItems: [DispatchWorkItem] = []

    private init() {
        prepareAudioSession()
        ensureAzanSoundFileInLibrary()
    }

    private func prepareAudioSession() {
        let session = AVAudioSession.sharedInstance()
        try? session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
        try? session.setActive(true)
    }

    func playClick(isMark: Bool = false) {
        DispatchQueue.global(qos: .userInteractive).async { [weak self] in
            let data = Self.buildChimeWav(
                frequencies: isMark ? [659.25, 880.0] : [528.0],
                noteDurationSec: isMark ? 0.09 : 0.055,
                gapSec: 0.02,
                totalDurationSec: isMark ? 0.22 : 0.08
            )
            DispatchQueue.main.async {
                self?.clickPlayer = try? AVAudioPlayer(data: data)
                self?.clickPlayer?.volume = 0.7
                self?.clickPlayer?.play()
            }
        }
    }

    func vibrate(ms: Double = 25) {
        DispatchQueue.main.async {
            let style: UIImpactFeedbackGenerator.FeedbackStyle = ms >= 50 ? .heavy : .light
            let gen = UIImpactFeedbackGenerator(style: style)
            gen.prepare()
            gen.impactOccurred()
        }
    }

    func playAlarmLoop() {
        stopAlarmHaptics()
        let url = Self.azanSoundURL()
        if !FileManager.default.fileExists(atPath: url.path) {
            ensureAzanSoundFileInLibrary()
        }
        alarmPlayer = try? AVAudioPlayer(contentsOf: url)
        alarmPlayer?.numberOfLoops = 1
        alarmPlayer?.volume = 1.0
        alarmPlayer?.play()
        startSyncedAlarmHaptics()
    }

    func stopAlarm() {
        alarmPlayer?.stop()
        alarmPlayer = nil
        stopAlarmHaptics()
    }

    private func startSyncedAlarmHaptics() {
        // Synced to the "dum ..dum.. plum......." 2.2s Tasbih cycle across 60s (27 cycles)
        let offsets: [(Double, UIImpactFeedbackGenerator.FeedbackStyle, CGFloat)] = [
            (0.00, .soft, 0.65),
            (0.30, .medium, 0.72),
            (0.62, .heavy, 0.98)
        ]
        for cycle in 0..<27 {
            let base = Double(cycle) * 2.2
            for (offset, style, intensity) in offsets {
                let item = DispatchWorkItem { [weak self] in
                    guard self?.alarmPlayer?.isPlaying == true else { return }
                    let gen = UIImpactFeedbackGenerator(style: style)
                    gen.prepare()
                    gen.impactOccurred(intensity: intensity)
                }
                alarmHapticWorkItems.append(item)
                DispatchQueue.main.asyncAfter(deadline: .now() + base + offset, execute: item)
            }
        }
    }

    private func stopAlarmHaptics() {
        alarmHapticWorkItems.forEach { $0.cancel() }
        alarmHapticWorkItems.removeAll()
    }

    static func azanSoundURL() -> URL {
        let lib = FileManager.default.urls(for: .libraryDirectory, in: .userDomainMask)[0]
        let soundsDir = lib.appendingPathComponent("Sounds", isDirectory: true)
        try? FileManager.default.createDirectory(at: soundsDir, withIntermediateDirectories: true)
        return soundsDir.appendingPathComponent("azan_tasbih.wav")
    }

    func ensureAzanSoundFileInLibrary() {
        let url = Self.azanSoundURL()
        // 28.6-second "dum ..dum.. plum......." Tasbih rhythm (13 cycles x 2.2s, under iOS 30s limit)
        let wav = Self.buildDumDumPlumWav(cycles: 13)
        if let existing = try? Data(contentsOf: url), existing.count == wav.count {
            return
        }
        try? wav.write(to: url, options: .atomic)
    }

    private static func buildDumDumPlumWav(cycles: Int) -> Data {
        let sampleRate = 22050
        let cycleSec = 2.2
        let totalSamples = Int(Double(sampleRate) * cycleSec * Double(cycles))
        var mix = [Double](repeating: 0.0, count: totalSamples)
        let beats: [(Double, Double, Double, Double)] = [
            (0.00, 528.0, 0.065, 0.72),
            (0.30, 528.0, 0.065, 0.76),
            (0.62, 783.99, 0.110, 0.95)
        ]
        for c in 0..<cycles {
            let baseSec = Double(c) * cycleSec
            for (offset, freq, dur, gain) in beats {
                let startIdx = Int((baseSec + offset) * Double(sampleRate))
                let count = Int(dur * Double(sampleRate))
                for j in 0..<count {
                    let idx = startIdx + j
                    if idx >= totalSamples { break }
                    let localT = Double(j) / Double(sampleRate)
                    let env = exp(-5.5 * localT / dur) * sin(.pi * min(1.0, localT / 0.008))
                    mix[idx] += gain * env * sin(2.0 * .pi * freq * localT)
                }
            }
        }
        var pcm = Data(capacity: 44 + totalSamples * 2)
        func appendU32(_ v: UInt32) {
            var le = v.littleEndian
            pcm.append(Data(bytes: &le, count: 4))
        }
        func appendU16(_ v: UInt16) {
            var le = v.littleEndian
            pcm.append(Data(bytes: &le, count: 2))
        }
        let dataBytes = UInt32(totalSamples * 2)
        pcm.append("RIFF".data(using: .ascii)!)
        appendU32(36 + dataBytes)
        pcm.append("WAVE".data(using: .ascii)!)
        pcm.append("fmt ".data(using: .ascii)!)
        appendU32(16)
        appendU16(1)
        appendU16(1)
        appendU32(UInt32(sampleRate))
        appendU32(UInt32(sampleRate * 2))
        appendU16(2)
        appendU16(16)
        pcm.append("data".data(using: .ascii)!)
        appendU32(dataBytes)
        for sampleVal in mix {
            let s16 = Int16(max(-32767.0, min(32767.0, sampleVal * 32767.0))).littleEndian
            var le = s16
            pcm.append(Data(bytes: &le, count: 2))
        }
        return pcm
    }

    private static func buildChimeWav(
        frequencies: [Double],
        noteDurationSec: Double,
        gapSec: Double,
        totalDurationSec: Double
    ) -> Data {
        let sampleRate = 22050
        let totalSamples = Int(Double(sampleRate) * totalDurationSec)
        let stepSec = noteDurationSec + gapSec
        var pcm = Data(capacity: 44 + totalSamples * 2)

        func appendU32(_ v: UInt32) {
            var le = v.littleEndian
            pcm.append(Data(bytes: &le, count: 4))
        }
        func appendU16(_ v: UInt16) {
            var le = v.littleEndian
            pcm.append(Data(bytes: &le, count: 2))
        }

        let dataBytes = UInt32(totalSamples * 2)
        pcm.append("RIFF".data(using: .ascii)!)
        appendU32(36 + dataBytes)
        pcm.append("WAVE".data(using: .ascii)!)
        pcm.append("fmt ".data(using: .ascii)!)
        appendU32(16)
        appendU16(1) // PCM
        appendU16(1) // Mono
        appendU32(UInt32(sampleRate))
        appendU32(UInt32(sampleRate * 2))
        appendU16(2)
        appendU16(16)
        pcm.append("data".data(using: .ascii)!)
        appendU32(dataBytes)

        for i in 0..<totalSamples {
            let t = Double(i) / Double(sampleRate)
            let cycleIdx = Int(t / stepSec)
            let localT = t - Double(cycleIdx) * stepSec
            var sampleVal = 0.0
            if localT < noteDurationSec {
                let freq = frequencies[cycleIdx % frequencies.count]
                let env = exp(-4.5 * localT / noteDurationSec) * sin(.pi * min(1.0, localT / 0.015))
                sampleVal = 0.45 * env * sin(2.0 * .pi * freq * localT)
            }
            let s16 = Int16(max(-32767.0, min(32767.0, sampleVal * 32767.0))).littleEndian
            var le = s16
            pcm.append(Data(bytes: &le, count: 2))
        }
        return pcm
    }
}
