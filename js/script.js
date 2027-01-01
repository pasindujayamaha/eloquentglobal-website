const button = document.querySelector(".mobile-menu-button");
const menu = document.querySelector(".main-navigation");
if (button && menu) {
  const closeMenu = () => { menu.classList.remove("open"); button.setAttribute("aria-expanded", "false"); };
  button.addEventListener("click", () => { const opened = menu.classList.toggle("open"); button.setAttribute("aria-expanded", String(opened)); });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 900) closeMenu(); });
}
