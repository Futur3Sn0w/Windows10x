const { app, BrowserWindow, ipcMain, shell } = require("electron");
const fs = require("node:fs/promises");
const path = require("node:path");

function isAllowedExternalUrl(value) {
    try {
        return new URL(value).protocol === "https:";
    } catch {
        return false;
    }
}

ipcMain.handle("platform:get-info", () => ({
    kind: "electron",
    platform: process.platform,
    version: app.getVersion()
}));

ipcMain.handle("platform:get-eula-text", () => fs.readFile(
    path.join(__dirname, "..", "C", "ProgramData", "Windows 10X", "eula.txt"),
    "utf8"
));

ipcMain.handle("platform:open-external", (_event, value) => {
    if (typeof value !== "string" || !isAllowedExternalUrl(value)) return false;
    return shell.openExternal(value).then(() => true);
});

function createWindow() {
    const window = new BrowserWindow({
        width: 1280,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        backgroundColor: "#000000",
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, "preload.cjs"),
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
            webSecurity: true
        }
    });

    window.loadFile(path.join(__dirname, "..", "C", "index.html"));
    window.webContents.setWindowOpenHandler(({ url }) => {
        if (isAllowedExternalUrl(url)) void shell.openExternal(url);
        return { action: "deny" };
    });
    window.webContents.on("will-navigate", (event, url) => {
        if (url !== window.webContents.getURL()) event.preventDefault();
    });
}

app.whenReady().then(() => {
    createWindow();
    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});
