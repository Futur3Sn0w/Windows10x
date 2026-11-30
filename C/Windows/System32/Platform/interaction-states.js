const accessibleNamesByClass = {
    wbMin: "Minimize window",
    wbClose: "Close window",
    settingsBackButton: "Back",
    fbosBackBtn: "Back",
    dci: "Change your wallpaper",
    acthCollapse: "Expand quick settings",
    actfbSettings: "Open Settings",
    actfbPower: "Power",
    actfbKeyboard: "Keyboard layout",
    actfbUsertile: "User account",
    wsp: "Wallpaper option",
    aColor: "Accent color option"
};

function getAccessibleName(element) {
    const dataName = element.dataset.tooltip
        || element.dataset.tabLabel
        || element.dataset.label
        || element.dataset.actLabel
        || element.dataset.tileName
        || element.dataset.taskbarSize;
    if (dataName) return dataName;

    const visibleText = element.textContent.trim();
    if (visibleText) return visibleText;

    for (const [className, name] of Object.entries(accessibleNamesByClass)) {
        if (element.classList.contains(className)) {
            if (className === "wsp") return `${name} ${element.className.match(/ws(?:d)?(\d)/)?.[1] || ""}`.trim();
            if (className === "aColor") return `${name} ${element.className.match(/ac(\d)/)?.[1] || ""}`.trim();
            return name;
        }
    }

    return element.id || "Interactive control";
}

function enableKeyboardInteraction(element) {
    if (element.dataset.uiKeyboardReady === "true") return;

    element.dataset.uiKeyboardReady = "true";
    element.dataset.uiInteractive = "true";
    element.tabIndex = 0;
    element.setAttribute("role", "button");
    if (!element.hasAttribute("aria-label")) {
        element.setAttribute("aria-label", getAccessibleName(element));
    }

    element.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            element.click();
        } else if (event.key === " ") {
            event.preventDefault();
            element.dataset.spaceActivation = "true";
        }
    });

    element.addEventListener("keyup", (event) => {
        if (event.key === " " && element.dataset.spaceActivation === "true") {
            delete element.dataset.spaceActivation;
            event.preventDefault();
            element.click();
        }
    });

    element.addEventListener("blur", () => {
        delete element.dataset.spaceActivation;
    });
}

document.querySelectorAll("[onclick]").forEach((element) => {
    const handler = element.getAttribute("onclick");
    const isNativeControl = /^(BUTTON|INPUT|SELECT|TEXTAREA|A)$/.test(element.tagName);
    if (handler && handler.trim() && !isNativeControl) enableKeyboardInteraction(element);
});
