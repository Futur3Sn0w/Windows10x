// Extracted from the original Windows 10X page.
function showAllLauncherBtn() {
            var appSection = document.getElementById("smbSect2");
            var siteSection = document.getElementById("smbSect3");
            var showAll = document.getElementById("showAllBtn");

            if (appSection.style.height === "300px") {
                appSection.style.height = "780px";
                siteSection.style.display = "none";
                showAll.innerHTML = "Show less";
            } else {
                appSection.style.height = "300px";
                siteSection.style.display = "flex";
                showAll.innerHTML = "Show all";
            }
        }

Object.assign(window, {showAllLauncherBtn});
