document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-toggle-btn");
  const menuPanel = document.getElementById("menu-drawer");

  if (!menuBtn || !menuPanel) return;

  menuBtn.addEventListener("click", () => {
    const willOpen = menuPanel.hasAttribute("hidden");

    if (willOpen) {
      menuPanel.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.textContent = "Hide Menu";
      menuPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      menuPanel.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menu";
    }
  });
});
