
const showMenu = document.getElementById("showMenu");
const hideMenu = document.getElementById("hideMenu");
const fullMenu = document.getElementById("fullMenu");

showMenu.addEventListener("click", () => {
  fullMenu.hidden = false;
  fullMenu.scrollIntoView({ behavior: "smooth", block: "start" });
});

hideMenu.addEventListener("click", () => {
  fullMenu.hidden = true;
  document.getElementById("preview").scrollIntoView({ behavior: "smooth" });
});

const tabs = document.querySelectorAll(".menu-tab");
const menuItems = document.querySelectorAll(".menu-item");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.dataset.filter;

    menuItems.forEach(item => {
      item.hidden = filter !== "all" && item.dataset.category !== filter;
    });
  });
});

const mobileToggle = document.querySelector(".mobile-toggle");
const nav = document.querySelector(".header nav");

mobileToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});
