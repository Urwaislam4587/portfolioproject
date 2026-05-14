const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-link");
const revealSections = document.querySelectorAll(".reveal-section");
const scrollButtons = document.querySelectorAll("[data-scroll]");
const demoForms = document.querySelectorAll("form");

function getHeaderOffset() {
    return header ? header.offsetHeight + 24 : 0;
}

function closeMenu() {
    if (!nav || !menuToggle) {
        return;
    }

    nav.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

function openMenu() {
    if (!nav || !menuToggle) {
        return;
    }

    nav.classList.add("is-open");
    menuToggle.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
}

function scrollToTarget(selector) {
    const target = document.querySelector(selector);

    if (!target) {
        return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();

    window.scrollTo({
        top,
        behavior: "smooth"
    });
}

function updateActiveNav() {
    const marker = window.scrollY + getHeaderOffset() + 20;

    navLinks.forEach((link) => {
        const target = document.querySelector(link.getAttribute("href"));

        if (!target) {
            return;
        }

        const start = target.offsetTop;
        const end = start + target.offsetHeight;
        const isActive = marker >= start && marker < end;

        link.classList.toggle("active", isActive);
    });
}

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.contains("is-open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) {
            return;
        }

        event.preventDefault();
        scrollToTarget(href);
        closeMenu();
    });
});

scrollButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const target = button.getAttribute("data-scroll");

        if (target) {
            scrollToTarget(target);
        }
    });
});

document.querySelectorAll('a[href^="#"]:not(.nav-link)').forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        if (!href || href === "#") {
            event.preventDefault();
            return;
        }

        event.preventDefault();
        scrollToTarget(href);
        closeMenu();
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.16
});

revealSections.forEach((section, index) => {
    if (index === 0) {
        section.classList.add("is-visible");
        return;
    }

    observer.observe(section);
});

demoForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const submitButton = form.querySelector('button[type="submit"]');

        if (!submitButton) {
            return;
        }

        const previousText = submitButton.innerHTML;
        submitButton.innerHTML = "Sent";

        window.setTimeout(() => {
            submitButton.innerHTML = previousText;
        }, 1600);
    });
});

window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
    updateActiveNav();
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
        closeMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

updateActiveNav();
