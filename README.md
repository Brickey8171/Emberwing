# Emberwing

Dive the hills, ride the slopes and chase the sunset.

A side-scrolling dragon glider for the browser: hold to dive onto downhills, release to launch off the next hill. Land smoothly for **Nice / Good / Perfect** slides, chain three for a **Fire Rush**, collect gems, and reach new islands before the sun goes down.

## Play

- **Desktop:** hold the mouse button or Space to dive, release to soar.
- **Phone:** hold anywhere on the screen. Play in landscape for the best experience.
- **Fullscreen:** the button in the bottom-right corner (phones also go fullscreen when you tap FLY!).
- **iPhone:** Safari → Share → *Add to Home Screen*, then start it from the home screen icon to play without browser bars.

## Publish on GitHub Pages

1. Create a new **public** repository on GitHub (e.g. `emberwing`).
2. Upload everything in this folder (`index.html`, `manifest.webmanifest`, `.nojekyll`, `assets/`, `icons/`, `README.md`) to the root of the repository.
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
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Notes

- Progress (gems, upgrades, dragons, best distance, sound setting) is saved in the player's browser only.
- Music and sound effects are generated live in the browser; sound starts after the first tap or key press.
