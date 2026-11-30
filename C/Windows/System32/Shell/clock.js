// Extracted from the original Windows 10X page.
function showTime() {
            var date = new Date();
            var h = date.getHours(); // 0 - 23
            var m = date.getMinutes(); // 0 - 59
            var session = "AM";

            if (h == 0) {
                h = 12;
            }

            if (h > 12) {
                h = h - 12;
                session = "PM";
            }

            h = (h < 10) ? h : h;
            m = (m < 10) ? "0" + m : m;

            var time = h + ":" + m;
            document.getElementById("saTime").innerText = time;
            document.getElementById("saTime").textContent = time;

            setTimeout(showTime, 1000);

        }

        showTime();

Object.assign(window, {showTime});
