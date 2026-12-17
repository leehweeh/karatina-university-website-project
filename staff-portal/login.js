// 1. GET FORM ELEMENTS
const loginForm = document.getElementById("staff-login-form");
const staffIdInput = document.getElementById("staff-id");
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("show-password");
const loginMessage = document.getElementById("login-message");

// 2. SHOW OR HIDE PASSWORD
showPassword.addEventListener("change", function () {
    if (showPassword.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});

// 3. HANDLE LOGIN
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const staffId = staffIdInput.value.trim();
    const password = passwordInput.value;

    // DEMONSTRATION LOGIN CREDENTIALS
    const correctStaffId = "staff001";
    const correctPassword = "staff123";

    if (staffId === correctStaffId && password === correctPassword) {

        localStorage.setItem("staffName", "Mary Wanjiku");

        window.location.href = "index.html";

    } else {

        loginMessage.textContent = "Invalid Staff ID or Password.";

    }

});