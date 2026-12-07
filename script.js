document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Theme Toggle Interaction (Dark / Light Mode)
    const themeBtn = document.querySelector("#theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                themeBtn.textContent = "☀️ Light Mode";
            } else {
                themeBtn.textContent = "🌙 Dark Mode";
            }
        });
    }

    // 2. Form Validation with Clear Feedback (Valid/Invalid Inputs)
    const contactForm = document.querySelector("#contact-form");
    const formMsg = document.querySelector("#form-msg");

    if (contactForm && formMsg) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Page reload hone se rokna
            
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

    // 3. Click Alerts (Header & Services)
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
});
