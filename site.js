const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const mobile = window.matchMedia("(max-width: 760px)");

function setMenuOpen(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}

function updateMenu() {
  menu.hidden = !mobile.matches;
  setMenuOpen(false);
}

updateMenu();
mobile.addEventListener("change", updateMenu);
menu.addEventListener("click", () => setMenuOpen(!nav.classList.contains("is-open")));

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !nav.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenuOpen(false);
    menu.focus();
  }
});

const languageControls = document.querySelector(".language-controls");
const languageButtons = [...languageControls.querySelectorAll("button")];
const conversations = document.querySelectorAll("[data-conversation]");

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    for (const option of languageButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }

    for (const conversation of conversations) {
      conversation.hidden = conversation.dataset.conversation !== button.dataset.language;
    }
  });
}

languageControls.hidden = false;

if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("reveal-in");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    observer.observe(element);
  }
}
