const { app, BrowserWindow, shell, ipcMain } = require('electron');
const path = require('node:path');
const { autoUpdater } = require('electron-updater');
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) app.quit();
let mainWindow;
const configured = () => {
  const pub = require('./package.json').build.publish[0];
  return pub.owner !== 'REPLACE_WITH_GITHUB_OWNER' && pub.repo !== 'REPLACE_WITH_REPOSITORY';
};
const send = (event, payload={}) => { if(mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('forge:update-status',{event,...payload}); };
autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = false;
autoUpdater.on('checking-for-update',()=>send('checking'));
autoUpdater.on('update-available',info=>send('available',{version:info.version,releaseNotes:info.releaseNotes||''}));
autoUpdater.on('update-not-available',()=>send('current'));
autoUpdater.on('download-progress',p=>send('progress',{percent:Math.round(p.percent),transferred:p.transferred,total:p.total}));
autoUpdater.on('update-downloaded',info=>send('downloaded',{version:info.version}));
autoUpdater.on('error',e=>send('error',{message:e.message}));
function createWindow(){
  mainWindow = new BrowserWindow({width:1440,height:920,minWidth:950,minHeight:650,backgroundColor:'#090813',title:'Technomancer Forge',autoHideMenuBar:true,
    webPreferences:{preload:path.join(__dirname,'preload.js'),nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true,devTools:false}});
  mainWindow.loadFile(path.join(__dirname,'app','index.html'));
  mainWindow.webContents.setWindowOpenHandler(({url})=>{
    if(/^https?:\/\//i.test(url)){shell.openExternal(url);return {action:'deny'}}
    if(url.startsWith('blob:')||url==='about:blank')return {action:'allow',overrideBrowserWindowOptions:{webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}}};
    return {action:'deny'};
  });
}
function ready(){if(!app.isPackaged)return 'Updates can only be checked in an installed Windows build.';
 if(!configured())return 'Update publishing is not configured yet. Set your GitHub repository in package.json before building.';
 return null;}
ipcMain.handle('forge:update-info',()=>({version:app.getVersion(),configured:configured(),packaged:app.isPackaged}));
ipcMain.handle('forge:update-check',async()=>{const reason=ready();if(reason)return {ok:false,message:reason};try{await autoUpdater.checkForUpdates();return {ok:true}}catch(e){return {ok:false,message:e.message}}});
ipcMain.handle('forge:update-download',async()=>{const reason=ready();if(reason)return {ok:false,message:reason};try{await autoUpdater.downloadUpdate();return {ok:true}}catch(e){return {ok:false,message:e.message}}});
ipcMain.handle('forge:update-install',()=>{const reason=ready();if(reason)return {ok:false,message:reason};setImmediate(()=>autoUpdater.quitAndInstall(false,true));return {ok:true}});
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})});
app.on('second-instance',()=>{const w=BrowserWindow.getAllWindows()[0];if(w){if(w.isMinimized())w.restore();w.focus()}});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
