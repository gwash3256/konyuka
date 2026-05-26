document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelector(".nav-links");
    const menuToggle = document.querySelector(".menu-toggle");
    const popMenu = document.getElementById("popMenu");

    if (!navLinks || !menuToggle) {
        return;
    }

    function closeMenu() {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        popMenu?.classList.remove("active");
    }

    window.toggleMenu = function () {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
        popMenu?.classList.toggle("active");
    };

    menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        window.toggleMenu();
    });

    document.addEventListener("click", function (event) {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target) && !popMenu?.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
});
