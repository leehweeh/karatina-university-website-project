// STAFF PASSWORD RECOVERY

const recoveryForm = document.getElementById("recovery-form");

recoveryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const staffId = document.getElementById("staff-id").value.trim();
    const email = document.getElementById("staff-email").value.trim();

    const recoveryMessage = document.getElementById("recovery-message");

    // CHECK THAT ALL FIELDS ARE COMPLETED
    if (staffId === "" || email === "") {

        recoveryMessage.textContent = "Please complete all fields.";
        recoveryMessage.style.color = "red";

        return;
    }

    // DISPLAY RECOVERY CONFIRMATION
    recoveryMessage.textContent =
        "Recovery request submitted successfully.";

    recoveryMessage.style.color = "green";

});