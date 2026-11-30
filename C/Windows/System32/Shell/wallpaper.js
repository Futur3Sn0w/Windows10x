import { readPreference } from "../Platform/preferences.js";
// Extracted from the original Windows 10X page.
const wallpaperFiles = {
    wall1: "../../Web/Wallpaper/Static/wall1.jpg",
    wall2: "../../Web/Wallpaper/Static/wall2.jpg",
    wall3: "../../Web/Wallpaper/Static/wall3.jpg",
    wall4: "../../Web/Wallpaper/Static/wall4.jpg",
    wall5: "../../Web/Wallpaper/Static/wall5.jpg",
    dynaWall1: { light: "../../Web/Wallpaper/Dynamic/0Light.jpg", dark: "../../Web/Wallpaper/Dynamic/0Dark.jpg" },
    dynaWall2: { light: "../../Web/Wallpaper/Dynamic/1Light.jpg", dark: "../../Web/Wallpaper/Dynamic/1Dark.jpg" },
    dynaWall3: { light: "../../Web/Wallpaper/Dynamic/2Light.jpg", dark: "../../Web/Wallpaper/Dynamic/2Dark.jpg" },
    dynaWall4: { light: "../../Web/Wallpaper/Dynamic/3Light.jpg", dark: "../../Web/Wallpaper/Dynamic/3Dark.jpg" }
};

const legacyWallpaperKeys = {
    "var(--wall1)": "wall1", "var(--wall2)": "wall2", "var(--wall3)": "wall3",
    "var(--wall4)": "wall4", "var(--wall5)": "wall5",
    "var(--dynamicWall1)": "dynaWall1", "var(--dynamicWall2)": "dynaWall2",
    "var(--dynamicWall3)": "dynaWall3", "var(--dynamicWall4)": "dynaWall4"
};

function wallpaperUrl(key) {
    const file = wallpaperFiles[key] || wallpaperFiles.wall1;
    const path = typeof file === "string" ? file : file[matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"];
    return new URL(path, import.meta.url).href;
}

let currentWallpaperKey = "wall1";

function applyWallpaper(key, persist = true) {
    const normalizedKey = legacyWallpaperKeys[key] || (wallpaperFiles[key] ? key : "wall1");
    currentWallpaperKey = normalizedKey;
    const backgroundImage = `url("${wallpaperUrl(normalizedKey)}")`;

    ["body", "wallPrev", "wallPrev2", "wallImgAC"].forEach((id) => {
        const element = document.getElementById(id);
        if (element) element.style.backgroundImage = backgroundImage;
    });

    if (persist) document.cookie = `wall=${encodeURIComponent(normalizedKey)}; path=/`;
}

function setWall() {
    applyWallpaper(readPreference("wall") || "wall1", false);
}

function wall1() { applyWallpaper("wall1"); }
function wall2() { applyWallpaper("wall2"); }
function wall3() { applyWallpaper("wall3"); }
function wall4() { applyWallpaper("wall4"); }
function wall5() { applyWallpaper("wall5"); }
function dynaWall1() { applyWallpaper("dynaWall1"); }
function dynaWall2() { applyWallpaper("dynaWall2"); }
function dynaWall3() { applyWallpaper("dynaWall3"); }
function dynaWall4() { applyWallpaper("dynaWall4"); }

matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (currentWallpaperKey.startsWith("dynaWall")) applyWallpaper(currentWallpaperKey, false);
});

Object.assign(window, {setWall, wall1, wall2, wall3, wall4, wall5, dynaWall1, dynaWall2, dynaWall3, dynaWall4});
