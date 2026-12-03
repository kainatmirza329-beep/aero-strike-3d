# Aero Strike 3D

An original arcade flight shooter inspired by classic top-down air-combat games. The game runs as a single HTML file in a browser, as a portable Windows desktop app, and inside a small Android WebView app.

## Play

- Web: https://kainatmirza329-beep.github.io/aero-strike-3d/
- Desktop installer: download the latest Windows Setup `.exe` from Releases.
- Desktop controls: WASD / arrow keys to fly, Space to fire, Shift to boost, Z for shield, X for EMP.
- Mobile: portrait mode; use the left joystick and on-screen Fire, Boost, Shield, and EMP buttons.

## Build locally

- Web: open `index.html` in a modern browser with internet access for the Three.js CDN.
- Windows: install Node.js 24, run `npm install`, then `npm run build:win` to create the NSIS setup `.exe`.
- Android: install JDK 17, Gradle 8.9, and Android SDK platform 35, then run `gradle assembleDebug`.

The GitHub Actions release workflow builds both downloadable app packages whenever changes are pushed to `main`.
