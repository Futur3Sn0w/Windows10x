import { readPreference } from "../Platform/preferences.js";
// Extracted from the original Windows 10X page.
function ifPinSettings(){
            if (document.getElementById("settPinBtn").innerHTML === "Pin to taskbar"){
                pinSettings();
            } else {
                unpinSettings();
            }
        }

        function pinSettings() {
            document.getElementById("settPinBtn").innerHTML = "Unpin from taskbar";
            document.getElementById("dc1").onclick = openSettingsToBackgroundTB;
            document.getElementById("tbbSettings").onclick = openSettingsFromTaskbar;
            document.getElementById("ss2IconSettings").onclick = openSettingsFromTaskbar;
            document.getElementById("settingsCloseBtn").onclick = closeSettingsPinned;
            document.getElementById("tbPinned").appendChild(document.getElementById("tbbSettings"));
            document.cookie = "settingsPinned=tbPinned";
        }
        
        function unpinSettings(){
            document.getElementById("settPinBtn").innerHTML = "Pin to taskbar";
            document.getElementById("dc1").onclick = openSettingsToBackgroundSM;
            document.getElementById("tbbSettings").onclick = showHideSettings;
            document.getElementById("ss2IconSettings").onclick = openSettingsFromStartMenu;
            document.getElementById("settingsCloseBtn").onclick = closeSettings;
            if (document.getElementById("settingsApp").style.opacity === "1") {
            document.getElementById("tbUnpinned").appendChild(document.getElementById("tbbSettings"));
            } else {
            document.getElementById("tbNonVisible").appendChild(document.getElementById("tbbSettings"));
            }
            document.cookie = "settingsPinned=tbUnpinned";
        }

        function getSettingsPinnedState(){
            const settPinCookie = readPreference("settingsPinned");

            if (settPinCookie === "tbPinned"){
                pinSettings();
            } else {
                unpinSettings();
            }
        }

Object.assign(window, {ifPinSettings, pinSettings, unpinSettings, getSettingsPinnedState});
