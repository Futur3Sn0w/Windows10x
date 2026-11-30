import { readPreference } from "../Platform/preferences.js";
// Extracted from the original Windows 10X page.
var ffs1Name = document.getElementById("ffName");
    var ffs1Email = document.getElementById("ffEmail");
    var errMsg = document.getElementById("fbrErr2");
    var oobeScreen1 = document.getElementById("fboScreen1");
    var oobeScreen2 = document.getElementById("fboScreen2");
    var oobeScreen3 = document.getElementById("fboScreen3");
    var oobeScreenLast = document.getElementById("fboScreenLast");
    var firstBoot = document.getElementById("firstBoot");

    function saveOOBEProgress(step) {
        document.cookie = `OOBEFinished=${step}; path=/; SameSite=Lax`;
        try {
            localStorage.setItem("OOBEFinished", String(step));
        } catch {
            // Keep the cookie fallback for browser contexts that block local storage.
        }
    }

    function getOOBEProgress() {
        try {
            const savedStep = localStorage.getItem("OOBEFinished");
            if (savedStep !== null) return savedStep;
        } catch {
            // Fall through to the existing cookie preference.
        }
        return readPreference("OOBEFinished");
    }

    function OOBES1SetCookies() {
        const displayName = ffs1Name.value.trim() || ffs1Name.placeholder || "John Doe";
        document.cookie = "ffNameCookie=" + encodeURIComponent(displayName) + "; path=/";

        if (ffs1Email.value == ''){
            document.cookie = "ffEmailCookie=beta@contoso.com";
        } else {
            document.cookie = "ffEmailCookie=" + encodeURIComponent(ffs1Email.value);
        }
    }

    function OOBESetUsername(){
        const savedUsername = readPreference("ffNameCookie");
        const username = !savedUsername || savedUsername === "User" ? "John Doe" : savedUsername;
        const usernameLabel = document.getElementById("aUTUsername");
        if (usernameLabel) usernameLabel.textContent = username;
    }
    
    function OOBEs1Next() {
        OOBES1SetCookies();
        OOBESetUsername();
        oobeScreen1.style.opacity = "0"
        oobeScreen1.style.zIndex = "0"
        oobeScreen3.style.opacity = "0"
        oobeScreen3.style.zIndex = "0"
        oobeScreenLast.style.opacity = "0"
        oobeScreenLast.style.zIndex = "0"
        oobeScreen2.style.opacity = "1"
        oobeScreen2.style.zIndex = "2"
        document.getElementById("fbr1ComeBack").style.color = "black";
        document.getElementById("fbr1Form").style.opacity = ".5";
        document.getElementById("fbr1Form").style.pointerEvents = "none";
        saveOOBEProgress(1);
        document.getElementById("oobeImg2").style.opacity = "1"
        document.getElementById("oobeImg2").style.transform = "translate(0%)"
    }

    function OOBEs1Back() {
        oobeScreen2.style.opacity = "0"
        oobeScreen2.style.zIndex = "0"
        oobeScreen3.style.opacity = "0"
        oobeScreen3.style.zIndex = "0"
        oobeScreenLast.style.opacity = "0"
        oobeScreenLast.style.zIndex = "0"
        oobeScreen1.style.opacity = "1"
        oobeScreen1.style.zIndex = "2"
        saveOOBEProgress(1);
    }

    function OOBEs2Next(){
        oobeScreen1.style.opacity = "0"
        oobeScreen1.style.zIndex = "0"
        oobeScreen2.style.opacity = "0"
        oobeScreen2.style.zIndex = "0"
        oobeScreenLast.style.opacity = "0"
        oobeScreenLast.style.zIndex = "0"
        oobeScreen3.style.opacity = "1"
        oobeScreen3.style.zIndex = "2"
        saveOOBEProgress(2);
        document.getElementById("oobeImg3").style.opacity = "1"
        document.getElementById("oobeImg3").style.transform = "translate(0%)"
    }

    function OOBEs3Next(){
        oobeScreen1.style.opacity = "0"
        oobeScreen1.style.zIndex = "0"
        oobeScreen2.style.opacity = "0"
        oobeScreen2.style.zIndex = "0"
        oobeScreen3.style.opacity = "0"
        oobeScreen3.style.zIndex = "0"
        oobeScreenLast.style.opacity = "1"
        oobeScreenLast.style.zIndex = "1"
        saveOOBEProgress(3);
    }

    function OOBEsLastFinish() {
        firstBoot.style.opacity = "0";
        firstBoot.style.transform = "scale(2)";
        firstBoot.style.zIndex = "-4";
        saveOOBEProgress(4);
        OOBECompletedCheck();
    }

    function OOBECompletedCheck() {
        const oobeCompleted = getOOBEProgress();

        if (oobeCompleted === "4"){
        firstBoot.style.display = "none";
        } else {
        firstBoot.style.display = "flex";
        }

    }

Object.assign(window, {OOBES1SetCookies, OOBESetUsername, OOBEs1Next, OOBEs1Back, OOBEs2Next, OOBEs3Next, OOBEsLastFinish, OOBECompletedCheck});
