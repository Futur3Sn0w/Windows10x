import { platform } from "../Platform/index.js";

platform.loadEulaText()
    .then((eulaData) => {
        const eulaBox = document.getElementById("fbr3Box");
        if (eulaBox) eulaBox.innerHTML = eulaData;
    })
    .catch((error) => console.error(error));
