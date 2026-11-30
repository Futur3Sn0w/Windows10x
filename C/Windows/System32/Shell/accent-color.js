import { readPreference } from "../Platform/preferences.js";
// Extracted from the original Windows 10X page.
const root = document.documentElement;

function accentColor1() {
    setAccentColor("#3D7FD5", "#2E60A2");
}

function accentColor2() {
    setAccentColor("#30AEAA", "#217B78");
}

function accentColor3() {
    setAccentColor("#B32B1D", "#801E14");
}

function accentColor4() {
    setAccentColor("#0283E5", "#0165B2");
}

function accentColor5() {
    setAccentColor("#C67AB8", "#935A88");
}

function accentColor6() {
    setAccentColor("#397079", "#28545B");
}

function setAccentColor(color, hoverColor) {
    root.style.setProperty("--accent", color);
    root.style.setProperty("--accent-hov", hoverColor);
    document.cookie = `accentColor=${encodeURIComponent(color)}`;
    document.cookie = `accentColorHov=${encodeURIComponent(hoverColor)}`;
}

function accentColorLd() {
    const accentCookie = readPreference("accentColor");
    const accentCookieHov = readPreference("accentColorHov");

    if (accentCookie) root.style.setProperty("--accent", accentCookie);
    if (accentCookieHov) root.style.setProperty("--accent-hov", accentCookieHov);
}

Object.assign(window, {
    accentColor1,
    accentColor2,
    accentColor3,
    accentColor4,
    accentColor5,
    accentColor6,
    accentColorLd
});
