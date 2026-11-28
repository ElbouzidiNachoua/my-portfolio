/* =========================================================
   script.js: small helpers that bring the page to life
   ========================================================= */

const header  = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navLinks");
const links   = document.querySelectorAll(".nav-links a");

/* 1. MOBILE MENU: open/close the dropdown with the hamburger button */
function setMenu(open) {
  navList.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);                 // tells screen readers the state
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!navList.classList.contains("open")));
links.forEach(link => link.addEventListener("click", () => setMenu(false))); // close after choosing a link
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* 2. HEADER SHADOW: appears once you scroll down a little */
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

/* 3. ACTIVE LINK: highlights the menu item of the section you are viewing */
const sections = document.querySelectorAll("main section[id]");
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });                        // triggers near the middle of the screen
sections.forEach(s => spy.observe(s));

/* 4. SCROLL REVEAL: cards and skill boxes fade in as they appear */
const items = document.querySelectorAll(".card, .skill-box");
items.forEach(el => el.classList.add("reveal"));
const reveal = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);                              // only animate once
    }
  });
}, { threshold: 0.15 });
items.forEach(el => reveal.observe(el));
