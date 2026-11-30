// Extracted from the original Windows 10X page.
function openSettingsFromStartMenu() {
            document.getElementById("settingsApp").style.transformOrigin = "center";
            document.getElementById("settingsApp").style.transform = "scale(1)";
            document.getElementById("settingsApp").style.opacity = "1";
            document.getElementById("tbUnpinned").appendChild(document.getElementById("tbbSettings"));
            document.getElementById("startMenu").style.transform = "translateX(-50%) translateY(100%)";
            document.getElementById("startMenu").style.opacity = '0';
            document.getElementById("actionCenter").style.transform = "translateY(100%)";
            document.getElementById("actionCenter").style.opacity = '0';
            document.getElementById("tbbSettings").onclick = showHideSettings;
        }

        function openSettingsFromTaskbar() {
            document.getElementById("settingsApp").style.transformOrigin = "center";
            document.getElementById("settingsApp").style.transform = "scale(1)";
            document.getElementById("settingsApp").style.opacity = "1";
            document.getElementById("startMenu").style.transform = "translateX(-50%) translateY(100%)";
            document.getElementById("startMenu").style.opacity = '0';
            document.getElementById("actionCenter").style.transform = "translateY(100%)";
            document.getElementById("actionCenter").style.opacity = '0';
            document.getElementById("tbbSettings").onclick = showHideSettings;
        }

        function openSettingsToBackgroundSM() {
            settTab4();
            openSettingsFromStartMenu();
        }

        function openSettingsToBackgroundTB() {
            settTab4();
            openSettingsFromTaskbar();
        }

        function openSettingsToBackground() {
            openSettingsToBackgroundSM();
        }

        function openSettings() {
            openSettingsFromTaskbar();
        }

        function closeSettingsPinned() {
            document.getElementById("settingsApp").style.transformOrigin = "center";
            document.getElementById("settingsApp").style.transform = "scale(0)";
            document.getElementById("settingsApp").style.opacity = "0";
            document.getElementById("tbbSettings").onclick = openSettingsFromTaskbar;
            resetSettings();
        }

        function closeSettings() {
            document.getElementById("settingsApp").style.transformOrigin = "center";
            document.getElementById("settingsApp").style.transform = "scale(0)";
            document.getElementById("settingsApp").style.opacity = "0";
            document.getElementById("tbNonVisible").appendChild(document.getElementById("tbbSettings"));
            resetSettings();
        }

        function hideSettings() {
            document.getElementById("settingsApp").style.transformOrigin = "bottom";
            document.getElementById("settingsApp").style.transform = "scale(0)";
            document.getElementById("settingsApp").style.opacity = "0";
        }

        function showSettings() {
            document.getElementById("settingsApp").style.transformOrigin = "bottom";
            document.getElementById("settingsApp").style.transform = "scale(1)";
            document.getElementById("settingsApp").style.opacity = "1";
        }

        function resetSettings() {
            document.getElementById("page0").style.opacity = "1";
            document.getElementById("page0").style.zIndex = "5";
            document.getElementById("page0").style.transform = "scale(1)";
            document.getElementById("page1").style.opacity = "0";
            document.getElementById("page1").style.zIndex = "4";
            document.getElementById("page1").style.transform = "scale(.8)";
            document.getElementById("page2").style.opacity = "0";
            document.getElementById("page2").style.zIndex = "4";
            document.getElementById("page2").style.transform = "scale(.8)";
            document.getElementById("settBack").style.display = "none";
            document.getElementById("settingsTitlebarText").style.left = "15px";
            settT4P1();
        }

        function settTab1() {
            document.getElementById("page1").style.zIndex = "5";
            document.getElementById("page1").style.opacity = "1";
            document.getElementById("page1").style.transform = "scale(1)";
            document.getElementById("page2").style.opacity = "0";
            document.getElementById("page2").style.zIndex = "4";
            document.getElementById("page2").style.transform = "scale(.8)";
            document.getElementById("page0").style.opacity = "0";
            document.getElementById("page0").style.zIndex = "4";
            document.getElementById("page0").style.transform = "scale(1.2)";
            document.getElementById("settBack").style.display = "flex";
            document.getElementById("settingsTitlebarText").style.left = "60px";
            document.getElementById("sp2Tabs").style.display = "none"
            document.getElementById("sp1Tabs").style.display = "flex"
            document.getElementById("ssLabel").innerHTML = "System"
        }

        function settTab4() {
            document.getElementById("page2").style.zIndex = "5";
            document.getElementById("page2").style.opacity = "1";
            document.getElementById("page2").style.transform = "scale(1)";
            document.getElementById("page0").style.opacity = "0";
            document.getElementById("page0").style.zIndex = "4";
            document.getElementById("page0").style.transform = "scale(1.2)";
            document.getElementById("settBack").style.display = "flex";
            document.getElementById("settingsTitlebarText").style.left = "60px";
            document.getElementById("sp2Tabs").style.display = "flex"
            document.getElementById("sp1Tabs").style.display = "none"
            document.getElementById("ssLabel").innerHTML = "Personalization"
        }

        function settT4P1() {
            document.getElementById("ssTab1").style.borderLeftColor = "var(--accent)"
            document.getElementById("ssTab2").style.borderLeftColor = "transparent"
            document.getElementById("ssTab6").style.borderLeftColor = "transparent"
            document.getElementById("ssTab7").style.borderLeftColor = "transparent"
            document.getElementById("sspage0").style.opacity = 1;
            document.getElementById("sspage0").style.zIndex = 6;
            document.getElementById("ssPage2").style.opacity = 0;
            document.getElementById("ssPage2").style.zIndex = 4;
            document.getElementById("ssPage7").style.opacity = 0;
            document.getElementById("ssPage7").style.zIndex = 4;
            document.getElementById("ssPage6").style.opacity = 0;
            document.getElementById("ssPage6").style.zIndex = 4;
        }

        function settT4P2() {
            document.getElementById("ssTab2").style.borderLeftColor = "var(--accent)"
            document.getElementById("ssTab1").style.borderLeftColor = "transparent"
            document.getElementById("ssTab6").style.borderLeftColor = "transparent"
            document.getElementById("ssTab7").style.borderLeftColor = "transparent"
            document.getElementById("ssPage2").style.opacity = 1;
            document.getElementById("ssPage2").style.zIndex = 6;
            document.getElementById("sspage0").style.opacity = 0;
            document.getElementById("sspage0").style.zIndex = 4;
            document.getElementById("ssPage7").style.opacity = 0;
            document.getElementById("ssPage7").style.zIndex = 4;
            document.getElementById("ssPage6").style.opacity = 0;
            document.getElementById("ssPage6").style.zIndex = 4;
        }

        function settT4P6() {
            document.getElementById("ssTab6").style.borderLeftColor = "var(--accent)"
            document.getElementById("ssTab1").style.borderLeftColor = "transparent"
            document.getElementById("ssTab2").style.borderLeftColor = "transparent"
            document.getElementById("ssTab7").style.borderLeftColor = "transparent"
            document.getElementById("ssPage6").style.opacity = 1;
            document.getElementById("ssPage6").style.zIndex = 6;
            document.getElementById("ssPage7").style.opacity = 0;
            document.getElementById("ssPage7").style.zIndex = 4;
            document.getElementById("ssPage2").style.opacity = 0;
            document.getElementById("ssPage2").style.zIndex = 4;
            document.getElementById("sspage0").style.opacity = 0;
            document.getElementById("sspage0").style.zIndex = 4;
        }

        function settT4P7() {
            document.getElementById("ssTab7").style.borderLeftColor = "var(--accent)"
            document.getElementById("ssTab6").style.borderLeftColor = "transparent"
            document.getElementById("ssTab1").style.borderLeftColor = "transparent"
            document.getElementById("ssTab2").style.borderLeftColor = "transparent"
            document.getElementById("ssPage7").style.opacity = 1;
            document.getElementById("ssPage7").style.zIndex = 6;
            document.getElementById("sspage0").style.opacity = 0;
            document.getElementById("sspage0").style.zIndex = 4;
            document.getElementById("ssPage2").style.opacity = 0;
            document.getElementById("ssPage2").style.zIndex = 4;
            document.getElementById("ssPage6").style.opacity = 0;
            document.getElementById("ssPage6").style.zIndex = 4;
        }

        function settT1P1() {
            document.getElementById("ss2Tab1").style.borderLeftColor = "var(--accent)"
            document.getElementById("ss2Page1").style.opacity = 1;
            document.getElementById("ssPage1").style.zIndex = 6;
        }

        function showHideSettings() {
            if (document.getElementById("settingsApp").style.transform === "scale(0)") {
                showSettings();
            } else {
                hideSettings();
            }
        }

Object.assign(window, {openSettingsFromStartMenu, openSettingsFromTaskbar, openSettingsToBackgroundSM, openSettingsToBackgroundTB, openSettingsToBackground, openSettings, closeSettingsPinned, closeSettings, hideSettings, showSettings, resetSettings, settTab1, settTab4, settT4P1, settT4P2, settT4P6, settT4P7, settT1P1, showHideSettings});
