const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("windows10x", Object.freeze({
    getPlatformInfo: () => ipcRenderer.invoke("platform:get-info"),
    getEulaText: () => ipcRenderer.invoke("platform:get-eula-text"),
    openExternal: (url) => ipcRenderer.invoke("platform:open-external", url)
}));
