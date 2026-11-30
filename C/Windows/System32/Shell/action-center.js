// Extracted from the original Windows 10X page.
function acCollapse() {
    const panel = document.getElementById("acToggles");
    const body = document.getElementById("actBody");
    const toggle = document.getElementById("acthCollapse");
    const expanded = panel.classList.toggle("is-expanded");

    panel.style.height = expanded ? "505px" : "265px";
    body.style.height = expanded ? "400px" : "155px";
    toggle.innerHTML = expanded ? "" : "";
    toggle.setAttribute("aria-label", expanded ? "Collapse quick settings" : "Expand quick settings");
    toggle.setAttribute("aria-expanded", String(expanded));
        }

        function actionCenterBtn() {
            if (document.getElementById("actionCenter").style.opacity === "0") {
                document.getElementById("actionCenter").style.opacity = "1";
                document.getElementById("actionCenter").style.transform = "translateY(0)";
            } else {
                document.getElementById("actionCenter").style.opacity = "0";
                document.getElementById("actionCenter").style.transform = "translateY(100%)";
            }
        }

Object.assign(window, {acCollapse, actionCenterBtn});
