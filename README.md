# Prizefire: Vault Run
An original offline, landscape twin-stick arcade arena shooter for Android and desktop browsers. No copied game characters, graphics, levels, music, or code. No account or internet permission needed.

## Play immediately
Open `app/src/main/assets/index.html` in Chrome, Edge, or another modern browser. All game assets and code are embedded in the file.

- **Android/touch:** drag the left half to move, the right half to aim and fire. Use DASH to evade. Rotate to landscape.
- **Keyboard and mouse:** WASD or arrow keys move; hold the mouse button to fire in its direction. IJKL is an alternative keyboard shooting control. Space dashes; Escape pauses.
- **Gamepad:** left stick movement, right stick to fire, first face button to dash. Mapping depends on browser/controller.

Clear waves, collect supplies and choose a run upgrade after each wave. The Warden boss arrives every fifth wave. Health, dodge timing, combo and score are tracked. Records save locally. Includes generated geometric art and synthesized game sound effects; no background music.

## Build the Android APK with GitHub Actions
1. Create a new GitHub repository.
2. Extract this ZIP. Open its project root, which contains `settings.gradle`, `build.gradle`, `app`, `tests`, and the hidden `.github` folder.
3. Upload **all** contents of the project root to your repository, including `.github/workflows/main.yml`. Do not put them under another subfolder.
4. In GitHub select **Actions → Build Android APK → Run workflow** (or push a commit).
5. Open the completed successful run. Download **Prizefire-Vault-Run-APK** from Artifacts. Unzip the artifact to obtain `app-debug.apk`.
6. Transfer to Android and install the APK, allowing installation from the chosen source if Android prompts you.

## Local Android build
Use Android Studio with JDK 17, SDK Platform 35 and Android Gradle Plugin 8.7.3 / Gradle 8.9. Open the project root and sync. With Gradle 8.9 installed, run `gradle assembleDebug`. Output: `app/build/outputs/apk/debug/app-debug.apk`.
The repository intentionally uses the CI-installed Gradle rather than bundling a Gradle wrapper. The workflow supplies the build dependencies.

## Paths
| File | Path |
|---|---|
| Game logic, UI, art | app/src/main/assets/index.html |
| Android activity | app/src/main/java/com/prizefire/vaultrun/MainActivity.java |
| Manifest | app/src/main/AndroidManifest.xml |
| Icon | app/src/main/res/drawable/game_icon.xml |
| App Gradle | app/build.gradle |
| Root Gradle | build.gradle |
| Settings Gradle | settings.gradle |
| APK workflow | .github/workflows/main.yml |
| Automated tests | tests/game.test.cjs |

## Verification
Run `node tests/game.test.cjs` and `node tests/ui.test.cjs` from the project root. The UI test uses simulated DOM/canvas and multi-touch events rather than a real browser. Tests check movement, collision, firing, score, wave progression, upgrades, damage, shielding, dashing, bosses, supplies, hazards and script syntax. A real browser was unavailable for visual testing, and Android SDK/Gradle are not installed in the development environment, so an actual Android APK build must be verified in GitHub Actions or Android Studio. No multiplayer or online leaderboard in v1.
