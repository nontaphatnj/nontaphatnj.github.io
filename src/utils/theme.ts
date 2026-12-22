/** Runs in <head> before the page is drawn, so the wrong colors never flash. Dark until the visitor picks light. */
export const THEME_SCRIPT = `(function () {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    document.documentElement.dataset.theme = saved === "light" ? "light" : "dark";
})();`;

export function toggleTheme() {
    const { dataset } = document.documentElement;
    dataset.theme = dataset.theme === "dark" ? "light" : "dark";
    try {
        localStorage.setItem("theme", dataset.theme);
    } catch {
        // Storage can be blocked; the choice then lasts for this visit only.
    }
}
