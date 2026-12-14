const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('forgeUpdates',Object.freeze({
 info:()=>ipcRenderer.invoke('forge:update-info'),
 check:()=>ipcRenderer.invoke('forge:update-check'),
 download:()=>ipcRenderer.invoke('forge:update-download'),
 install:()=>ipcRenderer.invoke('forge:update-install'),
 subscribe:(callback)=>{if(typeof callback!=='function')return;ipcRenderer.on('forge:update-status',(_event,data)=>callback(data));}
}));
