// Cursor Logic
const cursor = document.getElementById("cursor");
if (window.innerWidth > 768) {
  window.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });

  const interactives = document.querySelectorAll(
    "a, button, .glass-card, .btn",
  );
  interactives.forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
  });
}

// Intersection Observer for Reveal Animation
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);

reveals.forEach((el) => revealObserver.observe(el));

// Theme Toggle
const toggle = document.getElementById("theme-toggle");
const ball = document.getElementById("toggle-ball");
const html = document.documentElement;

// Check local storage
const theme = localStorage.getItem("theme");
if (theme === "light") {
  html.setAttribute("data-theme", "light");
  ball.style.transform = "translateX(16px)";
}

toggle.addEventListener("click", () => {
  if (html.getAttribute("data-theme") === "light") {
    html.removeAttribute("data-theme");
    localStorage.setItem("theme", "dark");
    ball.style.transform = "translateX(0px)";
  } else {
    html.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    ball.style.transform = "translateX(16px)";
  }
});

// Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
