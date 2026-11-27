# Kiln

A small tabbed browser built with Electron and plain JavaScript.

<img width="500" height="400" alt="image" src="https://github.com/user-attachments/assets/5f34a003-1d20-4d54-8174-3201e424f955" />

<img width="500" height="400" alt="image" src="https://github.com/user-attachments/assets/bdf6a401-d09c-423a-8990-bbbd76682d03" />

<img width="500" height="400" alt="image" src="https://github.com/user-attachments/assets/a73cd0ea-17e1-481b-af0d-aa38cad0eff5" />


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
