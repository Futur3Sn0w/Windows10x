// Extracted from the original Windows 10X page.
function openCalcFromStartMenu() {
        document.getElementById("calculator").style.transformOrigin = "center";
        document.getElementById("calculator").style.transform = "scale(1)";
        document.getElementById("calculator").style.opacity = "1";
        document.getElementById("tbUnpinned").appendChild(document.getElementById("tbbCalculator"));
        document.getElementById("startMenu").style.transform = "translateX(-50%) translateY(100%)";
        document.getElementById("startMenu").style.opacity = '0';
        document.getElementById("actionCenter").style.transform = "translateY(100%)";
        document.getElementById("actionCenter").style.opacity = '0';
        document.getElementById("tbbCalculator").onclick = showHideCalculator;
    }

    function openCalcFromTaskbar() {
        document.getElementById("calculator").style.transformOrigin = "center";
        document.getElementById("calculator").style.transform = "scale(1)";
        document.getElementById("calculator").style.opacity = "1";
        document.getElementById("startMenu").style.transform = "translateX(-50%) translateY(100%)";
        document.getElementById("startMenu").style.opacity = '0';
        document.getElementById("actionCenter").style.transform = "translateY(100%)";
        document.getElementById("actionCenter").style.opacity = '0';
        document.getElementById("tbbCalculator").onclick = showHideCalculator;
    }

    function closeCalculatorPinned() {
        document.getElementById("calculator").style.transformOrigin = "center";
        document.getElementById("calculator").style.transform = "scale(0)";
        document.getElementById("calculator").style.opacity = "0";
        document.getElementById("tbbSettings").onclick = openCalcFromTaskbar;
        resetCalculator();
    }

    function closeCalculator() {
        document.getElementById("calculator").style.transformOrigin = "center";
        document.getElementById("calculator").style.transform = "scale(0)";
        document.getElementById("calculator").style.opacity = "0";
        document.getElementById("tbNonVisible").appendChild(document.getElementById("tbbCalculator"));
        resetCalculator();
    }

    function hideCalculator() {
        document.getElementById("calculator").style.transformOrigin = "bottom";
        document.getElementById("calculator").style.transform = "scale(0)";
        document.getElementById("calculator").style.opacity = "0";
    }

    function showCalculator() {
        document.getElementById("calculator").style.transformOrigin = "bottom";
        document.getElementById("calculator").style.transform = "scale(1) ";
        document.getElementById("calculator").style.opacity = "1";
    }

    function resetCalculator() {
        document.getElementById("result").value = "";
    }

    function showHideCalculator() {
        if (document.getElementById("calculator").style.transform === "scale(0)") {
            showCalculator();
        } else {
            hideCalculator();
        }
    }

Object.assign(window, {openCalcFromStartMenu, openCalcFromTaskbar, closeCalculatorPinned, closeCalculator, hideCalculator, showCalculator, resetCalculator, showHideCalculator});
