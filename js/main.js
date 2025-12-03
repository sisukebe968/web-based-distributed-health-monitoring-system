// ===============================
// MAIN.JS – Global UI Enhancements
// ===============================

// Add shadow to navbar on scroll
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if(window.scrollY > 20){
        nav.classList.add("nav-shadow");
    } else {
        nav.classList.remove("nav-shadow");
    }
});

// Smooth fade-in animation on elements
const fadeElements = document.querySelectorAll(".fade-in");

const appearOptions = {
    threshold: 0.3,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, appearOptions);

fadeElements.forEach(el => appearOnScroll.observe(el));

// Hover animation for role cards
document.querySelectorAll(".role-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-12px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

// Mobile menu toggle (if you add one later)
const menuBtn = document.querySelector(".menu-btn");
const mobileNav = document.querySelector(".mobile-nav");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
    });
}
