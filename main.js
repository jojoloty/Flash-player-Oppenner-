const { app, BrowserWindow, protocol, net, Menu } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }
]);

app.whenReady().then(() => {
  protocol.handle('app', (req) => {
    const p = path.join(__dirname, 'www', decodeURIComponent(new URL(req.url).pathname));
    return net.fetch(pathToFileURL(p).toString());
  });
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({ width: 1100, height: 750, backgroundColor: '#18181b', autoHideMenuBar: true });
  win.loadURL('app://local/index.html');
});
app.on('window-all-closed', () => app.quit());
