// 1. Get the HTML elements
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("show-password");
const loginForm = document.getElementById("login-form");
const message = document.getElementById("message");

// 2. Demo student login credentials
const studentAdmission = "P100/1234/2025";
const studentPassword = "student123";

// 3. Show or hide password
showPassword.addEventListener("change", function () {

    if (showPassword.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }

});

// 4. Handle login form submission
loginForm.addEventListener("submit", function (event) {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Get values entered by the student
    const admission = document.getElementById("admission").value.trim();
    const password = passwordInput.value;

    // Check login credentials
    if (
        admission === studentAdmission &&
        password === studentPassword
    ) {

        // Save student name in browser storage
        localStorage.setItem("studentName", "John Kamau");

        // Display success message
        message.style.color = "green";
        message.textContent = "Login successful! Redirecting...";

        // Open student dashboard
        setTimeout(function () {
            window.location.href = "index.html";
        }, 1000);

    } else {

        // Display error message
        message.style.color = "red";
        message.textContent = "Invalid admission number or password.";

    }

});