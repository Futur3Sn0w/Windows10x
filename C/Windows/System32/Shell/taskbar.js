import { readPreference } from "../Platform/preferences.js";
// Extracted from the original Windows 10X page.
let root = document.documentElement;
        var ahCheckbox = document.getElementById("autoHideCheckbox");
        var taskbar = document.getElementById("taskbar");

        function autoHideToggle() {
            if (ahCheckbox.checked == true) {
                taskbar.addEventListener("mouseenter", showTaskbar);
                taskbar.addEventListener("mouseleave", hideTaskbar);
                hideTaskbar();
                document.getElementById("ahLabel").innerHTML = "On"
                document.cookie = "autoHideTB=true";
            } else {
                taskbar.addEventListener("mouseenter", showTaskbar);
                taskbar.removeEventListener("mouseleave", hideTaskbar);
                showTaskbar();
                document.getElementById("ahLabel").innerHTML = "Off"
                document.cookie = "autoHideTB=false";
            }
        }

        function hideTaskbar() {
            taskbar.style.height = "30px";
            document.getElementById("tbButtons").style.opacity = "0";
            document.getElementById("tbIndicator").style.opacity = "1";

        }

        function showTaskbar() {
            taskbar.style.height = "var(--tbSizeM)";
            document.getElementById("tbButtons").style.opacity = "1";
            document.getElementById("tbIndicator").style.opacity = "0";
        }

        function autoHideSave() {
            const tbAutoHide = readPreference("autoHideTB");

            if (tbAutoHide !== null) ahCheckbox.checked = tbAutoHide === "true";
        }

        function setTBSize() {
            const tbSizeCookie = readPreference("tbSize") || "50px";
            root.style.setProperty('--tbSizeM', tbSizeCookie);
        }

        function smallTB() {
            root.style.setProperty('--tbSizeM', '40px');
            document.cookie = "tbSize=40px";
        }

        function medTB() {
            root.style.setProperty('--tbSizeM', '50px');
            document.cookie = "tbSize=50px";
        }

        function largeTB() {
            root.style.setProperty('--tbSizeM', '60px');
            document.cookie = "tbSize=60px";
        }

Object.assign(window, {autoHideToggle, hideTaskbar, showTaskbar, autoHideSave, setTBSize, smallTB, medTB, largeTB});
