
// ===============================
// 1. MENU MOBILE
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Fermer le menu après avoir cliqué sur un lien

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// ===============================
// 2. ANIMATION AU DEFILEMENT
// ===============================

const elements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

elements.forEach(function (element) {

    observer.observe(element);

});

// ===============================
// 3. MESSAGE DE BIENVENUE
// ===============================

console.log("Bienvenue sur le portfolio de HILARY !");
console.log("Développeur Full Stack en devenir.");
