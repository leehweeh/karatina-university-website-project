// GET APPLICATION RECORDS FROM LOCAL STORAGE

const applications = JSON.parse(
    localStorage.getItem("universityApplications")
) || [];


// GET HTML ELEMENTS

const applicationsTable = document.getElementById("applications-table");

const totalApplications = document.getElementById("total-applications");

const emptyMessage = document.getElementById("empty-message");

const searchInput = document.getElementById("search-input");


// DISPLAY TOTAL APPLICATIONS

totalApplications.textContent = applications.length;


// FUNCTION TO DISPLAY APPLICATIONS

function displayApplications(records) {

    applicationsTable.innerHTML = "";

    if (records.length === 0) {

        emptyMessage.style.display = "block";

        return;

    }

    emptyMessage.style.display = "none";


    records.forEach(function(application) {

        const row = document.createElement("tr");

        const details = [
            application.reference,
            application.fullName,
            application.email,
            application.phone,
            application.county,
            application.qualification,
            application.programme,
            application.studyMode,
            application.dateSubmitted
        ];

        details.forEach(function(detail) {

            const cell = document.createElement("td");

            cell.textContent = detail || "Not provided";

            row.appendChild(cell);

        });

        applicationsTable.appendChild(row);

    });

}


// SEARCH APPLICATIONS

searchInput.addEventListener("input", function() {

    const searchTerm = searchInput.value.toLowerCase();

    const filteredApplications = applications.filter(function(application) {

        return (
            application.fullName.toLowerCase().includes(searchTerm) ||
            application.reference.toLowerCase().includes(searchTerm)
        );

    });

    displayApplications(filteredApplications);

});


// DISPLAY ALL APPLICATIONS WHEN PAGE LOADS

displayApplications(applications);