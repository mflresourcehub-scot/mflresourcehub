
/* ==========================
   Mobile Navigation
========================== */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navActions = document.querySelector(".nav-actions");

if (menuToggle && mainNav && navActions) {

    function closeMenu() {
        mainNav.classList.remove("open");
        navActions.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("open");

        navActions.classList.toggle("open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    document.querySelectorAll(".main-nav a, .nav-actions a")
        .forEach(link => {
            link.addEventListener("click", closeMenu);
        });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

}


/* ==========================
   Automatic Footer Year
========================== */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
