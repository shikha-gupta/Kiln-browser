# Kiln

A small tabbed browser built with Electron and plain JavaScript.

## Run
1. Install Node.js (v18+).
2. In this folder: `npm install`
3. Start: `npm start`

## Features
Tabs, back/forward/reload, smart address bar (URL or search), bookmarks (right-click to remove),
favicons, loading indicator, error page, popups open in new tabs.

Developer tools: F12 or Ctrl+Shift+I, the wrench button, or right-click > Inspect element.

Shortcuts: Ctrl+T new tab, Ctrl+W close, Ctrl+L address bar, Ctrl+R reload, Ctrl+Tab next tab.

## Build a desktop installer
1. `npm install`
2. `npm run dist`
3. Find the installer in the `dist` folder (.exe on Windows, .dmg on Mac, .AppImage on Linux).

Build on the system you are targeting. Optional: add an `icon.ico` (Windows), `icon.icns` (Mac) or `icon.png` (Linux, 512x512) in a `build` folder to set the app icon.
