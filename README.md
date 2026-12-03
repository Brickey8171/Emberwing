# Emberwing

Dive the hills, ride the slopes and chase the sunset.

![Emberwing menu](docs/menu.jpg)

A side-scrolling dragon glider for the browser: hold to dive onto downhills, release to launch off the next hill. Land smoothly for **Nice / Good / Perfect** slides, chain three for a **Fire Rush**, collect gems, and reach new islands before the sun goes down.

## Screenshots

| | |
| --- | --- |
| ![Flying over the hills](docs/flying.jpg) | ![Rolling hills ahead](docs/rolling-hills.jpg) |
| *Launch off a hill and soar* | *Dive onto the next downhill to keep your speed* |
| ![Choose your dragon](docs/dragons.jpg) | ![Upgrades](docs/upgrades.jpg) |
| *Five dragons to unlock* | *Upgrades bought with gems* |

![Nightfall](docs/nightfall.jpg)
*When the sun sets, the run ends, and your dragon curls up to sleep under the moon.*

## Play

- **Desktop:** hold the mouse button or Space to dive, release to soar.
- **Phone:** hold anywhere on the screen. Play in landscape for the best experience.
- **Fullscreen:** the button in the bottom-right corner (phones also go fullscreen when you tap FLY!).
- **iPhone:** Safari → Share → *Add to Home Screen*, then start it from the home screen icon to play without browser bars.

## Publish on GitHub Pages

1. Create a new **public** repository on GitHub (e.g. `emberwing`).
2. Upload everything in this folder (`index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, `assets/`, `icons/`, `docs/`, `README.md`, `LICENSE`) to the root of the repository.
   - In the web interface: *Add file → Upload files*, drag the folder contents in, then *Commit changes*.
3. Go to **Settings → Pages**, set *Source* to **Deploy from a branch**, choose **main** and **/ (root)**, and click *Save*.
4. After a minute the game is live at `https://<your-username>.github.io/<repository-name>/`.

Or from a terminal:

```bash
cd emberwing
git init -b main
git add .
git commit -m "Emberwing"
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole game (HTML, CSS and JavaScript in one file) |
| `manifest.webmanifest` | App info so phones can install it full screen, in landscape |
| `assets/` | Dragon sprite sheets, gems, potion, effects, ground tiles, logo, icons, background images and videos |
| `icons/` | App icons and favicon |
| `docs/` | Screenshots used in this README (not needed by the game) |
| `LICENSE` | MIT License for the code; terms for the artwork |
| `sw.js` | Service worker: offline cache and updates |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## App (PWA)

Emberwing is a Progressive Web App:

- **Install:** an *Install* button appears in the menu on Android and desktop Chrome/Edge. On iPhone/iPad it explains *Share → Add to Home Screen*. Installed, it opens full screen in landscape like a normal app.
- **Offline:** after the first visit, the game is cached and works without internet (the animated backgrounds need a connection; offline the still paintings are shown instead).
- **Updating:** when you change files, open `sw.js` and bump `VERSION` (e.g. `emberwing-v2`), then upload. Players get the new version on their next visit.
- The service worker only runs over HTTPS, which GitHub Pages provides automatically.

## Notes

- Progress (gems, upgrades, dragons, best distance, sound setting) is saved in the player's browser only.
- Music and sound effects are generated live in the browser; sound starts after the first tap or key press.

## License

- **Code** (`index.html`, `sw.js`, `manifest.webmanifest`): [MIT License](LICENSE). Free to use, copy and modify, as long as the copyright notice is kept.
- **Artwork and media** (`assets/`, `icons/`, `docs/`): © 2026 Ziegel, all rights reserved. They may not be reused in other projects without permission.

## iPhone app (unsigned .ipa)
The repository also builds the game as a native iOS app. A GitHub Action rebuilds it whenever the game changes on `main`:

1. Download **Emberwing-unsigned.ipa** from **Releases → Emberwing (latest)**. You can also start a build by hand: open **Actions → Build unsigned iOS IPA → Run workflow**.
2. Install it with a sideloading tool that signs it for you, such as AltStore, SideStore, Sideloadly or TrollStore.

When you push a tag like `v1.0`, the workflow also creates a normal release with the `.ipa` attached.

The app runs in landscape and fullscreen, and hides the iPhone home bar while you play. It works offline. The build setup lives in `ios-build/` (Capacitor) and `.github/workflows/ios-ipa.yml`.

## Android app (.apk)
A second GitHub Action builds an Android app whenever the game changes on `main`:

1. On your Android phone, open **Releases → Emberwing (latest)** and download **Emberwing.apk**.
2. Open the file to install it. Allow "Install unknown apps" for your browser when Android asks.

Every build is signed with the same key (`android-build/emberwing.keystore`), so a new version installs over the old one and keeps your progress. The app runs in landscape and fullscreen and works offline. The setup lives in `android-build/` and `.github/workflows/android-apk.yml`.
