const themeButton = document.getElementById("theme");

function applyTheme(light) {
  document.documentElement.dataset.theme = light ? "light" : "dark";
  themeButton.setAttribute("aria-pressed", String(light));
}

try {
  applyTheme(localStorage.getItem("appearance") === "light");
} catch {
  applyTheme(false);
}
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme !== "light");
  try {
    localStorage.setItem("appearance", document.documentElement.dataset.theme);
  } catch {
    // The choice still applies when the browser disables persistent storage.
  }
});