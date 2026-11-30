// Extracted from the original Windows 10X page.
document.addEventListener("keydown", (event) => {
    if (event.target.matches("textarea") && event.key === "Enter" && !event.shiftKey) event.preventDefault();
});
