document.addEventListener("DOMContentLoaded", function () {
    // 1. Automatically highlight current active page in navigation
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-list a");

    navLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // 2. Interactive alert on Services page cards
    const serviceCards = document.querySelectorAll(".service-item");
    serviceCards.forEach(function (card) {
        card.addEventListener("click", function () {
            const title = card.querySelector("h3");
            if (title) {
                alert("Selected Focus Area: " + title.textContent);
            }
        });
    });

    // 3. Fallback check if banner image is missing in folder
    const heroImage = document.querySelector("#hero-image");
    if (heroImage) {
        heroImage.addEventListener("error", function () {
            heroImage.style.display = "none";
        });
    }
});
