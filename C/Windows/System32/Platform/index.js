const desktopBridge = globalThis.windows10x ?? null;

export const platform = Object.freeze({
    kind: desktopBridge ? "electron" : "web",
    getInfo: () => desktopBridge?.getPlatformInfo() ?? Promise.resolve({
        kind: "web",
        platform: navigator.platform,
        language: navigator.language
    }),
    loadEulaText: () => desktopBridge?.getEulaText() ?? fetch(
        new URL("../../../ProgramData/Windows%2010X/eula.txt", import.meta.url)
    ).then((response) => {
        if (!response.ok) throw new Error(`Unable to load setup terms (${response.status})`);
        return response.text();
    }),
    openExternal: (url) => {
        if (desktopBridge) return desktopBridge.openExternal(url);
        const target = new URL(url, window.location.href);
        if (target.protocol !== "https:") return false;
        window.open(target.href, "_blank", "noopener,noreferrer");
        return true;
    }
});

globalThis.windows10xPlatform = platform;

if (desktopBridge) {
    document.addEventListener("click", (event) => {
        const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
        if (!link || new URL(link.href).origin === window.location.origin) return;
        event.preventDefault();
        void platform.openExternal(link.href);
    });
}
