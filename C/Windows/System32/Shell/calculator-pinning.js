import { readPreference } from "../Platform/preferences.js";
// Extracted from the original Windows 10X page.
function ifPinCalc(){
        if (document.getElementById("calcPinBtn").innerHTML === "Pin to taskbar"){
            pinCalc();
        } else {
            unpinCalc();
        }
    }

    function pinCalc() {
        document.getElementById("calcPinBtn").innerHTML = "Unpin from taskbar";
        document.getElementById("tbbCalculator").onclick = openCalcFromTaskbar;
        document.getElementById("ss2IconCalc").onclick = openCalcFromTaskbar;
        document.getElementById("calcCloseBtn").onclick = closeCalculatorPinned;
        document.getElementById("tbPinned").appendChild(document.getElementById("tbbCalculator"));
        document.cookie = "calcPinned=tbPinned";
    }
    
    function unpinCalc(){
        document.getElementById("calcPinBtn").innerHTML = "Pin to taskbar";
        document.getElementById("tbbCalculator").onclick = showHideCalculator;
        document.getElementById("ss2IconCalc").onclick = openCalcFromStartMenu;
        document.getElementById("calcCloseBtn").onclick = closeCalculator;
        if (document.getElementById("calculator").style.opacity === "1") {
        document.getElementById("tbUnpinned").appendChild(document.getElementById("tbbCalculator"));
        } else {
        document.getElementById("tbNonVisible").appendChild(document.getElementById("tbbCalculator"));
        }
        document.cookie = "calcPinned=tbUnpinned";
    }

    function getCalcPinnedState(){
        const calcPinCookie = readPreference("calcPinned");

        if (calcPinCookie === "tbPinned"){
            pinCalc();
        } else {
            unpinCalc();
        }
    }

Object.assign(window, {ifPinCalc, pinCalc, unpinCalc, getCalcPinnedState});
