const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('AeroShareBridge', {
  share: () => ipcRenderer.invoke('share-game-links')
});
