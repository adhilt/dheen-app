import Foundation
import CoreLocation
import CoreMotion
import Combine

final class LocationAndCompassManager: NSObject, ObservableObject, CLLocationManagerDelegate {
    private let locationManager = CLLocationManager()
    private let motionManager = CMMotionManager()

    @Published var lastLocationJson: String = ""
    @Published var headingDegrees: Double = 0.0
    @Published var hasCompassSensor: Bool = CLLocationManager.headingAvailable()

    var onStateChanged: (() -> Void)?

    override init() {
        super.init()
        locationManager.delegate = self
        locationManager.desiredAccuracy = kCLLocationAccuracyBest
        locationManager.headingFilter = 1.0
        let status = locationManager.authorizationStatus
        if status == .authorizedWhenInUse || status == .authorizedAlways {
            locationManager.requestLocation()
        }
    }

    func requestLocationPermission() {
        let status = locationManager.authorizationStatus
        if status == .notDetermined {
            locationManager.requestWhenInUseAuthorization()
        } else if status == .authorizedWhenInUse || status == .authorizedAlways {
            locationManager.requestLocation()
        }
    }

    func startCompass() {
        hasCompassSensor = CLLocationManager.headingAvailable()
        if CLLocationManager.headingAvailable() {
            locationManager.startUpdatingHeading()
        } else if motionManager.isDeviceMotionAvailable {
            hasCompassSensor = true
            motionManager.deviceMotionUpdateInterval = 0.1
            motionManager.startDeviceMotionUpdates(to: .main) { [weak self] motion, _ in
                guard let self, let yaw = motion?.attitude.yaw else { return }
                let deg = (-(yaw * 180.0 / .pi) + 360.0).truncatingRemainder(dividingBy: 360.0)
                self.headingDegrees = deg
                self.onStateChanged?()
            }
        }
    }

    func stopCompass() {
        locationManager.stopUpdatingHeading()
        motionManager.stopDeviceMotionUpdates()
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = manager.authorizationStatus
        if status == .authorizedWhenInUse || status == .authorizedAlways {
            manager.requestLocation()
        }
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let loc = locations.last else { return }
        let payload: [String: Any] = [
            "lat": loc.coordinate.latitude,
            "lon": loc.coordinate.longitude,
            "alt": loc.altitude,
            "acc": loc.horizontalAccuracy,
            "provider": "corelocation"
        ]
        if let data = try? JSONSerialization.data(withJSONObject: payload),
           let json = String(data: data, encoding: .utf8) {
            lastLocationJson = json
            onStateChanged?()
        }
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        // Degrade gracefully to IP/offline fallback in JS
    }

    func locationManager(_ manager: CLLocationManager, didUpdateHeading newHeading: CLHeading) {
        let h = newHeading.trueHeading >= 0 ? newHeading.trueHeading : newHeading.magneticHeading
        if h >= 0 {
            headingDegrees = h
            onStateChanged?()
        }
    }
}
