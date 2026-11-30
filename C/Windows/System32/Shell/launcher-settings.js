import { readPreference } from "../Platform/preferences.js";
// Extracted from the original Windows 10X page.
var startMenu = document.getElementById("startMenu");
        var wpStartMenu = document.getElementById("wpStartMenu");
        var wpStartMenu0 = document.getElementById("wpStartMenu0");
        var wpIcons0 = document.getElementById("wpsmbIcons");
        var wpIcons = document.getElementById("wpsmbIcons0");

        function launcherMed() {
            startMenu.style.width = "700px";
            wpStartMenu.style.width = "120px";
            wpStartMenu0.style.width = "120px";
            wpIcons.style.gap = "16% 7%";
            wpIcons0.style.gap = "16% 7%";
            document.cookie = "launcherSize=medium";
        }

        function launcherLarge() {
            startMenu.style.width = "900px";
            wpStartMenu.style.width = "160px";
            wpStartMenu0.style.width = "160px";
            wpIcons.style.gap = "16% 10%";
            wpIcons0.style.gap = "16% 10%";
            document.cookie = "launcherSize=large";
        }

        function loadLauncherSize() {
            const launcherSizeC = readPreference("launcherSize");

            if (launcherSizeC === "medium") {
                launcherMed();
            } else if (launcherSizeC === "large") {
                launcherLarge();
            }
        }

Object.assign(window, {launcherMed, launcherLarge, loadLauncherSize});
