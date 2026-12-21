document.addEventListener("DOMContentLoaded", function () {
    // 1. Project highlight buttons on services.html
    const projectButtons = document.querySelectorAll(".project-btn");
    const projectOutput = document.querySelector("#project-output");

    projectButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            if (projectOutput) {
                projectOutput.textContent = button.getAttribute("data-summary") || "";
            }
        });
    });

    // 2. Safe image fallback on index.html
    const heroImage = document.querySelector("#hero-image");
    const imageFallback = document.querySelector("#image-fallback");

    if (heroImage) {
        if (heroImage.complete && heroImage.naturalWidth === 0) {
            heroImage.hidden = true;
            if (imageFallback) {
                imageFallback.hidden = false;
            }
        }

        heroImage.addEventListener("error", function () {
            heroImage.hidden = true;
            if (imageFallback) {
                imageFallback.hidden = false;
            }
        });
    }

    // 3. Client-side contact/application form demo on contact.html
    const demoForm = document.querySelector("#demo-form");
    const formStatus = document.querySelector("#form-status");

    if (demoForm && formStatus) {
        demoForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameInput = document.querySelector("#full-name");
            const emailInput = document.querySelector("#email");
            const trackInput = document.querySelector("#track");

            const nameValue = nameInput ? nameInput.value.trim() : "";
            const emailValue = emailInput ? emailInput.value.trim() : "";
            const trackValue = trackInput && trackInput.value.trim() ? trackInput.value.trim() : "General Inquiry";

            if (!nameValue || !emailValue || !emailValue.includes("@")) {
                formStatus.textContent = "Please enter a valid name and email address.";
                return;
            }

            const demoEntries = JSON.parse(localStorage.getItem("capstoneDemoSubmissions") || "[]");
            demoEntries.push({
                name: nameValue,
                track: trackValue,
                submittedAt: new Date().toISOString()
            });
            localStorage.setItem("capstoneDemoSubmissions", JSON.stringify(demoEntries));

            formStatus.textContent = "Demo recorded locally for " + nameValue + " (" + trackValue + "). No data was sent to a server.";
            demoForm.reset();
        });
    }
});
