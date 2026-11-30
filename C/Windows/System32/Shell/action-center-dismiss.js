// Extracted from the original Windows 10X page.
document.addEventListener('mouseup', function(e) {
            var container2 = document.getElementById("actionCenter");
            if (!container2.contains(e.target)) {
                container2.style.transform = "translateY(100%)";
                container2.style.opacity = '0';
            }
        });
