function setupNav() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.classList.toggle("is-open");
  });
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

function setupBackToTop() {
  document.querySelectorAll(".back-to-top").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  });
}

setupNav();
setupBackToTop();
