/* ==================================
   1. MOBILE NAVIGATION
================================== */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("main-navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("active");

    const isExpanded = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

    menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Close navigation menu" : "Open navigation menu"
    );

});


// CLOSE MENU AFTER CLICKING A NAVIGATION LINK

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


/* ==================================
   2. APPLICATION FORM
================================== */

const applicationForm = document.getElementById("application-form");

if (applicationForm) {

    applicationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // GET FORM DETAILS

        const fullName = document.getElementById("full-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const county = document.getElementById("county").value.trim();
        const qualification = document.getElementById("qualification").value;
        const programme = document.getElementById("programme").value.trim();
        const studyMode = document.getElementById("study-mode").value;

        const applicationMessage =
            document.getElementById("application-message");


        // CREATE APPLICATION RECORD

        const application = {

            reference: "KAR" + Date.now(),
            fullName: fullName,
            email: email,
            phone: phone,
            county: county,
            qualification: qualification,
            programme: programme,
            studyMode: studyMode,
            dateSubmitted: new Date().toLocaleDateString()

        };


        // GET EXISTING APPLICATIONS

        let applications = JSON.parse(
            localStorage.getItem("universityApplications")
        ) || [];


        // SAVE APPLICATION

        applications.push(application);

        localStorage.setItem(
            "universityApplications",
            JSON.stringify(applications)
        );


        // DISPLAY SUCCESS MESSAGE

        applicationMessage.textContent =
            "Application submitted successfully! Your reference number is: " +
            application.reference;

        applicationMessage.style.color = "#14532D";


        // CLEAR FORM

        applicationForm.reset();

    });

}
/* ==================================
   3. BACK TO TOP BUTTON
================================== */

const backToTopButton = document.getElementById("back-to-top");

// SHOW BUTTON WHEN SCROLLING DOWN

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTopButton.style.display = "block";

    } else {

        backToTopButton.style.display = "none";

    }

});

// SCROLL SMOOTHLY TO THE TOP

backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});