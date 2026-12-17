// ==================================
// 1. SIDEBAR MENU
// ==================================

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.querySelector(".sidebar");

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {

        if (window.innerWidth <= 768) {

            sidebar.classList.toggle("mobile-open");

            const isOpen = sidebar.classList.contains("mobile-open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

        } else {

            sidebar.classList.toggle("collapsed");

        }

    });

    // Close sidebar after selecting a link on mobile

    const sidebarLinks = sidebar.querySelectorAll("a");

    sidebarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 768) {

                sidebar.classList.remove("mobile-open");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    });

}

// ==================================
// 2. DISPLAY STAFF NAME
// ==================================

const staffName = localStorage.getItem("staffName");

// CHECK STAFF LOGIN SESSION

if (!staffName) {

    window.location.href = "login.html";

}

const staffNameElement = document.getElementById("staff-name");

if (staffName && staffNameElement) {

    staffNameElement.textContent = staffName;

}


// ==================================
// 3. LOGOUT FUNCTIONALITY
// ==================================

const logoutButton = document.getElementById("logout-button");

if (logoutButton) {

    logoutButton.addEventListener("click", function (event) {

        event.preventDefault();

        localStorage.removeItem("staffName");

        window.location.href = "login.html";

    });

}


// ==================================
// 4. STUDENT SEARCH
// ==================================

const studentSearch = document.getElementById("student-search");
const studentRows = document.querySelectorAll("#student-table tbody tr");

if (studentSearch) {

    studentSearch.addEventListener("input", function () {

        const searchValue = studentSearch.value.toLowerCase();

        studentRows.forEach(function (row) {

            const studentDetails = row.textContent.toLowerCase();

            if (studentDetails.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

}


// ==================================
// 5. LEAVE APPLICATION SUBMISSION
// ==================================

const leaveForm = document.getElementById("leave-form");

if (leaveForm) {

    leaveForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const leaveType = document.getElementById("leave-type").value;
        const startDate = document.getElementById("start-date").value;
        const endDate = document.getElementById("end-date").value;
        const reason = document.getElementById("leave-reason").value.trim();

        const leaveMessage = document.getElementById("leave-message");

        // CHECK LEAVE DATES

        if (endDate < startDate) {

            leaveMessage.textContent = "End date cannot be earlier than start date.";

            return;

        }

        // CREATE APPLICATION

        const application = {

            reference: "LEAVE" + Date.now(),
            staffName: localStorage.getItem("staffName"),
            leaveType: leaveType,
            startDate: startDate,
            endDate: endDate,
            reason: reason,
            status: "Pending",
            dateSubmitted: new Date().toLocaleDateString()

        };

        // GET EXISTING APPLICATIONS

        let applications = JSON.parse(
            localStorage.getItem("leaveApplications")
        ) || [];

        // SAVE APPLICATION

        applications.push(application);

        localStorage.setItem(
            "leaveApplications",
            JSON.stringify(applications)
        );

        leaveMessage.textContent =
            "Leave application submitted successfully. Reference: " +
            application.reference;

        leaveForm.reset();

    });

}


// ==================================
// 6. DISPLAY LEAVE APPLICATIONS
// ==================================

const leaveTableBody = document.getElementById("leave-table-body");

if (leaveTableBody) {

    const applications = JSON.parse(
        localStorage.getItem("leaveApplications")
    ) || [];

    if (applications.length === 0) {

        leaveTableBody.innerHTML = `
            <tr>
                <td colspan="6">No leave applications submitted yet.</td>
            </tr>
        `;

    } else {

        applications.forEach(function (application) {

            const row = document.createElement("tr");

            const values = [
                application.leaveType,
                application.startDate,
                application.endDate,
                application.reason,
                application.status,
                application.dateSubmitted
            ];

            values.forEach(function (value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            leaveTableBody.appendChild(row);

        });

    }

}
// BACK TO TOP BUTTON
const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});

backToTopButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});