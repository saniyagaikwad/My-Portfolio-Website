
// ==========================
// LIGHT AND DARK MODE
// ==========================

const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

function updateThemeButton() {
    if (!themeButton) return;

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    themeButton.textContent =
        currentTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

updateThemeButton();

if (themeButton) {
    themeButton.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton();
    });
}


// ==========================
// MOBILE NAVIGATION
// ==========================

const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}


// ==========================
// CONTACT FORM
// ==========================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const status = document.getElementById("form-status");

        if (status) {
            status.textContent =
                `Thank you, ${name}! Your form is ready.`;
        }

        contactForm.reset();
    });
}
