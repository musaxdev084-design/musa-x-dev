
// Wait until the HTML page is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Select all navigation links
    const navLinks = document.querySelectorAll(".navbar a");

    // Add smooth scrolling to navigation links
    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            // Check if the link points to a section on this page
            if (targetId && targetId.startsWith("#")) {

                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }

        });

    });

});



// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });

}




// Dark and Light Mode with LocalStorage

const themeToggle = document.getElementById("theme-toggle");

// Read saved theme
const savedTheme = localStorage.getItem("theme");

// Apply saved theme
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
} else {
    document.body.classList.remove("light-theme");
}

// Update button icon
if (themeToggle) {

    themeToggle.textContent =
        document.body.classList.contains("light-theme") ? "🌙" : "☀️";

    // Change and save theme
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        localStorage.setItem("theme", isLight ? "light" : "dark");

        themeToggle.textContent = isLight ? "🌙" : "☀️";

    });

}


// Contact Form Validation

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill in all fields.";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formStatus.textContent = "Please enter a valid email address.";
            return;
        }

        formStatus.textContent = "Your form is valid! Backend connection is coming soon.";

        contactForm.reset();

    });

}



// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".about, .skills, .projects, .contact"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

}

// HERO TYPEWRITER ANIMATION

(function () {

    const typingElement = document.querySelector(".hero-typing");

    if (!typingElement) return;

    const text = "Aspiring Full-Stack Developer";

    // Show complete text if reduced motion is preferred
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typingElement.textContent = text;
        return;
    }

    let index = 0;

    function typeText() {

        if (index < text.length) {

            typingElement.textContent += text.charAt(index);

            index++;

            setTimeout(typeText, 85);

        }

    }

    typeText();

})();
