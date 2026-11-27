const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    title: 'Kiln',
    backgroundColor: '#e9edf2',
    webPreferences: { webviewTag: true, contextIsolation: false, nodeIntegration: true }
  });
  win.setMenuBarVisibility(false);

  // Keys pressed while a web page has focus never reach index.html, so catch them here
  win.webContents.on('did-attach-webview', (e, guest) => {
    guest.on('before-input-event', (ev, input) => {
      const mod = input.control || input.meta;
      if (input.type === 'keyDown' && (input.key === 'F12' || (mod && input.shift && input.key.toLowerCase() === 'i'))) {
        ev.preventDefault();
        win.webContents.send('toggle-devtools');
      }
    });
  });
  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => BrowserWindow.getAllWindows().length === 0 && createWindow());
});
app.on('window-all-closed', () => process.platform !== 'darwin' && app.quit());
