
"use strict";

/* =========================================
   Mobile Navigation
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    // Open and close navigation menu
    menuToggle.addEventListener("click", () => {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        navLinks.classList.toggle("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );

    });


    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navLinks.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });


    // Reset navigation when returning to desktop layout
    window.matchMedia("(min-width: 769px)").addEventListener(
        "change",
        (event) => {

            if (event.matches) {

                navLinks.classList.remove("is-open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        }
    );

}

/* =========================================
   Theme Toggle
========================================= */

const themeToggle = document.querySelector(".theme-toggle");
const rootElement = document.documentElement;

if (themeToggle) {

    // Load saved theme safely
    let savedTheme = "dark";

    try {
        const storedTheme = localStorage.getItem("portfolio-theme");

        if (storedTheme === "light" || storedTheme === "dark") {
            savedTheme = storedTheme;
        }
    } catch (error) {
        // Continue with dark theme if storage is unavailable
    }

    // Apply theme and update button
    function applyTheme(theme) {

        rootElement.setAttribute("data-theme", theme);

        const isLight = theme === "light";

        themeToggle.textContent = isLight ? "☾ Dark" : "☀ Light";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            String(isLight)
        );
    }

    // Apply saved theme on page load
    applyTheme(savedTheme);

    // Toggle theme on button click
    themeToggle.addEventListener("click", () => {

        const currentTheme =
            rootElement.getAttribute("data-theme") || "dark";

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

        try {
            localStorage.setItem("portfolio-theme", newTheme);
        } catch (error) {
            // Theme still works even if storage is unavailable
        }

    });

}
