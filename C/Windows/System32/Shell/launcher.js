// Extracted from the original Windows 10X page.
var startMenu = document.getElementById("startMenu");
        var startButton = document.getElementById("startButton");
        var appSection = document.getElementById("smbSect2");
            var siteSection = document.getElementById("smbSect3");
            var showAll = document.getElementById("showAllBtn");

        function startBtn() {
            if (document.getElementById("startMenu").style.opacity === "0") {
                document.getElementById("startMenu").style.opacity = "1";
                document.getElementById("startMenu").style.transform = "translateX(-50%) translateY(0)";
                startButton.removeEventListener("mouseenter", colorStartBtn);
                startButton.removeEventListener("mouseleave", resetStartBtn);
                colorStartBtn();
            } else {
                document.getElementById("startMenu").style.opacity = "0";
                document.getElementById("startMenu").style.transform = "translateX(-50%) translateY(100%)";
                startButton.addEventListener("mouseenter", colorStartBtn);
                startButton.addEventListener("mouseleave", resetStartBtn);
                resetStartBtn();
            }
        }

        document.addEventListener('mouseup', function(e) {
            var container = document.getElementById("startMenu");
            if (!container.contains(e.target)) {
                container.style.transform = "translateX(-50%) translateY(100%)";
                container.style.opacity = '0';
                startButton.addEventListener("mouseenter", colorStartBtn);
                startButton.addEventListener("mouseleave", resetStartBtn);
                appSection.style.height = "300px";
                siteSection.style.display = "flex";
                showAll.innerHTML = "Show all";
                resetStartBtn();
            }
        });

        startButton.addEventListener("mouseenter", colorStartBtn);
        startButton.addEventListener("mouseleave", resetStartBtn);

        function colorStartBtn() {
            startButton.style.backgroundImage = "url(Windows/Resources/Taskbar/startColor.svg)";
        }

        function resetStartBtn() {
            startButton.style.backgroundImage = "var(--start-btn)";
        }

Object.assign(window, {startBtn, colorStartBtn, resetStartBtn});
