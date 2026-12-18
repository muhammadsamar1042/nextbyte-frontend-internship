document.addEventListener("DOMContentLoaded", function () {
    // 1. Highlight current active page safely
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-list a");

    navLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });

    // 2. Keyboard-friendly service buttons with live feedback text (no annoying popups)
    const serviceButtons = document.querySelectorAll(".service-item");
    const feedback = document.querySelector("#service-feedback");

    serviceButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const title = btn.getAttribute("data-title") || "Focus Area";
            if (feedback) {
                feedback.textContent = "Selected: " + title;
            }
        });
    });

    // 3. Clean image fallback if banner.jpg is missing
    const heroImage = document.querySelector("#hero-image");
    const imageFallback = document.querySelector("#image-fallback");

    if (heroImage) {
        heroImage.addEventListener("error", function () {
            heroImage.hidden = true;
            if (imageFallback) {
                imageFallback.hidden = false;
            }
        });
    }
});
