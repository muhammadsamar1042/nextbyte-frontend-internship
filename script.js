document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Theme Toggle Interaction (Dark / Light Mode)
    const themeBtn = document.querySelector("#theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                document.body.style.backgroundColor = "#1a1a1a";
                document.body.style.color = "#f9f9f9";
                themeBtn.textContent = "☀️ Light";
            } else {
                document.body.style.backgroundColor = "#f9f9f9";
                document.body.style.color = "#333";
                themeBtn.textContent = "🌙 Mode";
            }
        });
    }

    // 2. Mobile Navigation Toggle Interaction
    const menuBtn = document.querySelector("#menu-btn");
    const navMenu = document.querySelector("#nav-menu");
    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }

    // 3. Form Validation with Clear Feedback (Valid/Invalid Inputs)
    const contactForm = document.querySelector("#contact-form");
    const formMsg = document.querySelector("#form-msg");

    if (contactForm && formMsg) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Page reload rokne ke liye
            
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
                formMsg.textContent = "✅ Success! Your message has been sent successfully.";
                contactForm.reset();
            }
        });
    }
});
