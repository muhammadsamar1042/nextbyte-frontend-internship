document.addEventListener("DOMContentLoaded", function () {
    // 1. Dark / Light Theme Toggle with localStorage Persistence
    const themeBtn = document.querySelector("#theme-toggle");
    const savedTheme = localStorage.getItem("preferredTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeBtn) {
            themeBtn.textContent = "☀️ Light Mode";
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            localStorage.setItem("preferredTheme", isDark ? "dark" : "light");
            themeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        });
    }

    // 2. Click Alerts on Header Title and Focus Area Items
    const headerTitle = document.querySelector("header h1");
    if (headerTitle) {
        headerTitle.style.cursor = "pointer";
        headerTitle.addEventListener("click", function () {
            alert("Welcome to NextByte Studio Internship Project!");
        });
    }

    const listItems = document.querySelectorAll("#services li");
    listItems.forEach(function (item) {
        item.style.cursor = "pointer";
        item.addEventListener("click", function () {
            alert("Selected Focus Area: " + item.textContent);
        });
    });

    // 3. FAQ Accordion Toggle
    const faqButtons = document.querySelectorAll(".faq-question");
    faqButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const answer = btn.nextElementSibling;
            if (answer) {
                const isVisible = answer.style.display === "block";
                answer.style.display = isVisible ? "none" : "block";
            }
        });
    });

    // 4. Contact Form Validation with Feedback
    const contactForm = document.querySelector("#contact-form");
    const formMsg = document.querySelector("#form-msg");

    if (contactForm && formMsg) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.querySelector("#name").value.trim();
            const email = document.querySelector("#email").value.trim();

            if (name === "" || email === "") {
                formMsg.style.color = "red";
                formMsg.textContent = "❌ Error: Please fill in all required fields!";
            } else if (!email.includes("@") || !email.includes(".")) {
                formMsg.style.color = "orange";
                formMsg.textContent = "⚠️ Warning: Please enter a valid email address!";
            } else {
                formMsg.style.color = "green";
                formMsg.textContent = "✅ Success! Your message has been validated.";
                contactForm.reset();
            }
        });
    }
});
