
// LIBRARY RESOURCE SEARCH AND CATEGORY FILTER

const resourceSearch = document.getElementById("resource-search");
const categoryFilter = document.getElementById("category-filter");
const resourceCards = document.querySelectorAll(".resource-card");
const noResults = document.getElementById("no-results");

function filterResources() {

    const searchTerm = resourceSearch.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleCards = 0;

    resourceCards.forEach(function(card) {

        const resourceName =
            card.querySelector("h3").textContent.toLowerCase();

        const resourceDescription =
            card.querySelector("p").textContent.toLowerCase();

        const resourceCategory =
            card.querySelector("span").textContent.trim();

        const matchesSearch =
            resourceName.includes(searchTerm) ||
            resourceDescription.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            resourceCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";
            visibleCards++;

        } else {

            card.style.display = "none";

        }

    });

    if (visibleCards === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

}

// SEARCH WHEN THE USER TYPES

resourceSearch.addEventListener("input", filterResources);

// FILTER WHEN THE USER SELECTS A CATEGORY

categoryFilter.addEventListener("change", filterResources);

// VIEW RESOURCE DETAILS

const detailsButtons = document.querySelectorAll(".details-button");

detailsButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const resourceCard = button.parentElement;

        const details =
            resourceCard.querySelector(".resource-details");

        if (details.hidden) {

            details.hidden = false;
            button.textContent = "Show Less";

        } else {

            details.hidden = true;
            button.textContent = "View Details";

        }

    });

});

// MOBILE HAMBURGER MENU

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("main-navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("active");

    const isExpanded =
        navigation.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        isExpanded
    );

    menuToggle.setAttribute(
        "aria-label",
        isExpanded
            ? "Close navigation menu"
            : "Open navigation menu"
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
// BACK TO TOP BUTTON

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