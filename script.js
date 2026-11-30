// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Animate skill bars when they scroll into view (level is out of 5)
const cards = document.querySelectorAll(".skill-card");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const level = Number(entry.target.dataset.level);
        entry.target.querySelector(".bar span").style.width = (level / 5) * 100 + "%";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);
cards.forEach((card) => observer.observe(card));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
