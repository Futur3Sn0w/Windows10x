// Extracted from the original Windows 10X page.
document.getElementById("tbbSettings").oncontextmenu = rightClick2;
    document.getElementById("tbbCalculator").oncontextmenu = rightClick3;

    function rightClick2(e) {
        e.preventDefault();

        if (document.getElementById("icSettings").style.opacity == "1")
            hideMenu();
        else {
            var menu2 = document.getElementById("icSettings")

            menu2.style.opacity = '1';
            menu2.style.zIndex = '30';
        }
    }

    function rightClick3(e) {
        e.preventDefault();

        if (document.getElementById("icCalc").style.opacity == "1")
            hideMenu();
        else {
            var menu2 = document.getElementById("icCalc")

            menu2.style.opacity = '1';
            menu2.style.zIndex = '30';
        }
    }

Object.assign(window, {rightClick2, rightClick3});
