const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const navBtn = document.querySelector(".nav-btn");

// Toggle mobile menu
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
});

// Close mobile menu when a link is clicked
const closeMenu = () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.classList.remove("no-scroll");
};

// Add click event to all nav links
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove("active"));
        // Add active class to clicked link
        link.classList.add("active");
        closeMenu();
    });
});

if (navBtn) {
    navBtn.addEventListener("click", closeMenu);
}

// Add smooth styling change on scroll
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 20) {
        navbar.style.padding = "0.8rem 5%";
        navbar.style.background = "rgba(255, 255, 255, 0.9)";
        navbar.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.08)";
    } else {
        navbar.style.padding = "1rem 5%";
        navbar.style.background = "rgba(255, 255, 255, 0.7)";
        navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.05)";
    }
});
