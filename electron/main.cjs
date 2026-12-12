const { app, BrowserWindow, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');

const PORT = 3007;
let mainWindow;
let serverStarted = false;

function waitForServer(url, timeoutMs = 30000) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const probe = () => {
      const req = http.get(url, (res) => {
        res.resume();
        if (res.statusCode && res.statusCode < 500) return resolve();
        retry();
      });
      req.on('error', retry);
      req.setTimeout(1500, () => req.destroy());
    };
    const retry = () => {
      if (Date.now() - started > timeoutMs) return reject(new Error('Локальный сервер The Forge не запустился за отведённое время.'));
      setTimeout(probe, 400);
    };
    probe();
  });
}

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 900,
    minHeight: 650,
    backgroundColor: '#040406',
    title: 'The Forge — Русская версия',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url) && !url.startsWith(`http://localhost:${PORT}`)) shell.openExternal(url);
    return { action: 'deny' };
  });

  try {
    await waitForServer(`http://127.0.0.1:${PORT}/healthz`);
    await mainWindow.loadURL(`http://127.0.0.1:${PORT}`);
  } catch (error) {
    dialog.showErrorBox('The Forge — ошибка запуска', error.message + '\n\nПопробуйте перезапустить приложение.');
    app.quit();
  }
}

app.whenReady().then(async () => {
  app.setAppUserModelId('com.theforge.russian');
  const dataDir = path.join(app.getPath('userData'), 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  process.env.PORT = String(PORT);
  process.env.DB_PATH = path.join(dataDir, 'database.sqlite');
  process.env.APP_DATA_DIR = dataDir;

  try {
    require(path.join(__dirname, '..', 'server.js'));
    serverStarted = true;
    await createWindow();
  } catch (error) {
    dialog.showErrorBox('Не удалось запустить The Forge', error.stack || error.message);
    app.quit();
  }
});

app.on('window-all-closed', () => app.quit());
app.on('before-quit', () => {
  if (serverStarted) {
    // The local server and SQLite connection are closed automatically when the app process exits.
  }
});
