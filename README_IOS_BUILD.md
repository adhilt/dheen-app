# Dheen Public (iOS)

Complete iOS port of **Dheen Public** (`d:\sunnah\clean_app`) using standard Apple permission prompts (no Android broker/auto-tapper code).

## How to Build on macOS (or GitHub Actions)
1. Install XcodeGen: `brew install xcodegen`
2. Generate the project: `cd ios_public && xcodegen generate`
3. Open `DheenPublic.xcodeproj` in Xcode, select your Apple Developer Team for signing, and run on your iPhone.
4. Or push `ios_public/` to GitHub and run the included `.github/workflows/ios_build.yml` workflow on `macos-latest` to produce `Dheen_Public_unsigned.ipa`.
