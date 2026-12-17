const recoveryForm = document.getElementById("recovery-form");

recoveryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const admission = document.getElementById("admission").value.trim();
    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message");

    if (admission === "" || email === "") {

        message.style.color = "red";
        message.textContent = "Please complete all fields.";

    } else {

        message.style.color = "green";
        message.textContent =
            "Recovery request submitted successfully. This is a demonstration.";

    }

});