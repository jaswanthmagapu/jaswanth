/* ========================================
   THEME TOGGLE
======================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Get saved theme from local storage

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme

if (savedTheme) {

    document.documentElement.setAttribute("data-theme", savedTheme);

} else {

    // Use system preference when no theme has been saved

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    document.documentElement.setAttribute(
        "data-theme",
        prefersDark ? "dark" : "light"
    );

}


// Update theme icon

function updateThemeIcon() {

    const currentTheme = document.documentElement.getAttribute(
        "data-theme"
    );

    if (currentTheme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Initial icon

updateThemeIcon();


// Toggle theme

themeToggle.addEventListener("click", () => {

    const currentTheme = document.documentElement.getAttribute(
        "data-theme"
    );

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    // Remember user's choice

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

    updateThemeIcon();

});



/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navigationItems = document.querySelectorAll(".nav-links a");


// Open and close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu after clicking a navigation link

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Close menu with Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.focus();

    }

});



/* ========================================
   SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(".reveal");


// Check reduced motion preference

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (reducedMotion) {

    // Show everything immediately

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

} else {

    // Intersection Observer

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        }

    );


    // Observe all reveal elements

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}



/* ========================================
   CLOSE MOBILE MENU ON RESIZE
======================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});



/* ========================================
   FOOTER YEAR
======================================== */

// Automatically update copyright year

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} MAGAPU JASWANTH SAI`;

}