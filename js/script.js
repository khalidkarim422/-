// ========================================
// DOM ELEMENTS
// ========================================

const body = document.body;

const header = document.querySelector(".header");

const hero = document.querySelector(".hero");

const navbar = document.querySelector(".navbar");

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll("section");

const counters = document.querySelectorAll(".counter");

const statsSection = document.querySelector(".stats");

// ========================================
// MOBILE MENU
// ========================================

const toggleMenu = () => {

    navbar.classList.toggle("active");

    body.classList.toggle("menu-open");

};

menuToggle?.addEventListener("click", toggleMenu);

// Keyboard accessibility

menuToggle?.addEventListener("keydown", (e) => {

    if (e.key === "Enter" || e.key === " ") {

        e.preventDefault();

        toggleMenu();

    }

});

// Close menu on link click

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        body.classList.remove("menu-open");

    });

});

// Close menu outside click

document.addEventListener("click", (e) => {

    const clickedInsideMenu =
        navbar.contains(e.target);

    const clickedToggle =
        menuToggle.contains(e.target);

    if (
        !clickedInsideMenu &&
        !clickedToggle &&
        navbar.classList.contains("active")
    ) {

        navbar.classList.remove("active");

        body.classList.remove("menu-open");

    }

});

// ========================================
// REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll(`
    .section-title,
    .service-card,
    .feature-card,
    .portfolio-card,
    .map-card,
    .cta-section,
    .footer-column
`);

revealElements.forEach(element => {

    if (element.classList.contains("service-card")) {

        element.classList.add("reveal");

    }

    else if (element.classList.contains("feature-card")) {

        element.classList.add("reveal-left");

    }

    else if (element.classList.contains("portfolio-card")) {

        element.classList.add("reveal-zoom");

    }

    else {

        element.classList.add("reveal");

    }

});

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);

revealElements.forEach(element => {

    revealObserver.observe(element);

});

// ========================================
// COUNTER ANIMATION
// ========================================

let counterStarted = false;

const startCounter = () => {

    if (counterStarted) return;

    counterStarted = true;

    counters.forEach(counter => {

        const target =
            parseInt(counter.dataset.target);

        let current = 0;

        const increment =
            target / 80;

        const updateCounter = () => {

            current += increment;

            if (current < target) {

                counter.textContent =
                    `${Math.ceil(current)}+`;

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent =
                    `${target}+`;

            }

        };

        updateCounter();

    });

};

const counterObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startCounter();

            }

        });

    },

    {
        threshold: 0.3
    }

);

if (statsSection) {

    counterObserver.observe(statsSection);

}

// ========================================
// ACTIVE NAVIGATION
// ========================================

const updateActiveNav = () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >=
            sectionTop - sectionHeight / 3
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

};

// ========================================
// SCROLL EFFECTS
// ========================================

let ticking = false;

const handleScroll = () => {

    const scrollY = window.scrollY;

    // Header effect

    header.classList.toggle(
        "scrolled",
        scrollY > 80
    );

    // Hero parallax

    if (hero) {

        hero.style.backgroundPosition =
            `center calc(50% + ${scrollY * 0.2}px)`;

    }

    // Active nav

    updateActiveNav();

    ticking = false;

};

window.addEventListener(

    "scroll",

    () => {

        if (!ticking) {

            requestAnimationFrame(() => {

                handleScroll();

            });

            ticking = true;

        }

    },

    {
        passive: true
    }

);

// ========================================
// INITIAL LOAD
// ========================================

window.addEventListener("load", () => {

    handleScroll();

});