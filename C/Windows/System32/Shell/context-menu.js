// Extracted from the original Windows 10X page.
document.onclick = hideMenu;
        document.getElementById("desktopLayer").oncontextmenu = rightClick;

        function hideMenu() {
            document.getElementById("desktopContext").style.opacity = "0";
            document.getElementById("icSettings").style.opacity = "0";
            document.getElementById("icSettings").style.zIndex = "1";
            document.getElementById("icCalc").style.opacity = "0";
            document.getElementById("icCalc").style.zIndex = "1";
        }

        function rightClick(e) {
            e.preventDefault();

            if (document.getElementById("desktopContext").style.opacity == "1")
                hideMenu();
            else {
                var menu = document.getElementById("desktopContext")

                menu.style.opacity = '1';
                menu.style.left = e.pageX + "px";
                menu.style.top = e.pageY + "px";
            }
        }

Object.assign(window, {hideMenu, rightClick});
