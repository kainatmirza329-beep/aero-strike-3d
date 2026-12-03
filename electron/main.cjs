const { app, BrowserWindow, clipboard, ipcMain } = require('electron');
const path = require('node:path');

const GAME_URL = 'https://kainatmirza329-beep.github.io/aero-strike-3d/';
const APK_URL = 'https://github.com/kainatmirza329-beep/aero-strike-3d/releases/latest/download/aero-strike-3d-android.apk';

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 800,
    minHeight: 520,
    title: 'Aero Strike 3D',
    autoHideMenuBar: true,
    backgroundColor: '#071322',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
}

ipcMain.handle('share-game-links', () => {
  clipboard.writeText(`Play Aero Strike 3D: ${GAME_URL}\nDownload the Android APK: ${APK_URL}`);
  return true;
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
