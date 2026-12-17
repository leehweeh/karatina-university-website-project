
(function () {

    // ==================================
    // 1. HAMBURGER MENU
    // ==================================

    var menuToggle = document.getElementById("menu-toggle");
    var sidebar = document.querySelector(".sidebar");

    if (menuToggle && sidebar) {

        menuToggle.addEventListener("click", function () {

            if (window.innerWidth <= 768) {

                sidebar.classList.toggle("mobile-open");

                var isOpen = sidebar.classList.contains("mobile-open");

                menuToggle.setAttribute("aria-expanded", String(isOpen));

            } else {

                sidebar.classList.toggle("collapsed");

                var isCollapsed = sidebar.classList.contains("collapsed");

                menuToggle.setAttribute("aria-expanded", String(!isCollapsed));

            }

        });

        var sidebarLinks = sidebar.querySelectorAll("a");

        for (var i = 0; i < sidebarLinks.length; i++) {

            sidebarLinks[i].addEventListener("click", function () {

                if (window.innerWidth <= 768) {

                    sidebar.classList.remove("mobile-open");

                    menuToggle.setAttribute("aria-expanded", "false");

                }

            });

        }

    }

    // ==================================
    // 2. STUDENT LOGIN SESSION
    // ==================================

    var studentName = localStorage.getItem("studentName");

    if (!studentName) {

        window.location.href = "login.html";
        return;

    }

    var studentNameElement = document.getElementById("student-name");

    if (studentNameElement) {

        studentNameElement.textContent = studentName;

    }

    // ==================================
    // 3. DOWNLOAD FEE STATEMENT
    // ==================================

    var downloadButton = document.getElementById("download-statement");

    if (downloadButton) {

        downloadButton.addEventListener("click", function () {

            var statement = [
                "IT UNIVERSITY",
                "STUDENT FEE STATEMENT",
                "",
                "Student Name: John Kamau",
                "Admission Number: P100/1234/2025",
                "Course: Bachelor of Information Technology",
                "",
                "-----------------------------------",
                "",
                "Total Fees: KSh 85,000",
                "Amount Paid: KSh 72,500",
                "Outstanding Balance: KSh 12,500",
                "",
                "-----------------------------------",
                "",
                "PAYMENT HISTORY",
                "",
                "05/09/2026 - M-Pesa - KSh 30,000",
                "15/09/2026 - Bank - KSh 25,000",
                "10/10/2026 - M-Pesa - KSh 17,500",
                "",
                "-----------------------------------",
                "",
                "This is a demonstration statement."
            ].join("\n");

            var blob = new Blob([statement], {
                type: "text/plain;charset=utf-8"
            });

            var fileURL = URL.createObjectURL(blob);

            var link = document.createElement("a");

            link.href = fileURL;
            link.download = "Student-Fee-Statement.txt";

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            window.setTimeout(function () {
                URL.revokeObjectURL(fileURL);
            }, 1000);

            var financeMessage = document.getElementById("finance-message");

            if (financeMessage) {
                financeMessage.textContent = "Fee statement download initiated.";
            }

        });

    }

    // ==================================
    // 4. LIBRARY SEARCH
    // ==================================

    var librarySearch = document.getElementById("library-search");
    var resourceItems = document.querySelectorAll(".resource-item");

    if (librarySearch) {

        librarySearch.addEventListener("input", function () {

            var searchText = librarySearch.value.toLowerCase();

            for (var j = 0; j < resourceItems.length; j++) {

                var resourceText = resourceItems[j].textContent.toLowerCase();

                if (resourceText.indexOf(searchText) !== -1) {

                    resourceItems[j].style.display = "flex";

                } else {

                    resourceItems[j].style.display = "none";

                }

            }

        });

    }

    // ==================================
    // 5. STUDENT LOGOUT
    // ==================================

    var logoutButton = document.getElementById("logout-button");

    if (logoutButton) {

        logoutButton.addEventListener("click", function (event) {

            event.preventDefault();

            localStorage.removeItem("studentName");

            window.location.href = "login.html";

        });

    }

})();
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