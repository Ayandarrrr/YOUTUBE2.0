const darkModeBtn = document.getElementById("dark-mode-btn");
const storedTheme = localStorage.getItem("theme");

if (storedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

darkModeBtn?.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";

  if (nextTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  localStorage.setItem("theme", nextTheme);
});
