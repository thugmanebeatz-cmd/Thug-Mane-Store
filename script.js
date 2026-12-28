
// =====================================
// THUG MANE — LANGUAGE SWITCHER
// French by default
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const languageButtons = document.querySelectorAll(".lang-btn");

    function changeLanguage(language) {

        // Update page language
        document.documentElement.lang = language;

        // Translate all elements with language attributes
        const translatableElements = document.querySelectorAll("[data-fr][data-en]");

        translatableElements.forEach(function (element) {
            element.innerHTML = element.getAttribute("data-" + language);
            
    const toggleButton = document.getElementById("toggle-productions");
    const productionsGrid = document.querySelector(".productions-grid");

    if (toggleButton && productionsGrid) {
        toggleButton.addEventListener("click", function () {
            const isExpanded = productionsGrid.classList.toggle("show-all");

            const language = document.documentElement.lang;

            if (isExpanded) {
                toggleButton.textContent =
                    language === "en" ? "VIEW LESS" : "VOIR MOINS";
            } else {
                toggleButton.textContent =
                    language === "en" ? "VIEW MORE" : "VOIR PLUS";
            }
        });
    }

        });

        // Update active language button
        languageButtons.forEach(function (button) {
            button.classList.toggle(
                "active",
                button.getAttribute("data-lang") === language
            );
        });

        // Save language preference
        localStorage.setItem("thugManeLanguage", language);
    }

    // Language button events
    languageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedLanguage = button.getAttribute("data-lang");

            changeLanguage(selectedLanguage);

        });

    });

    // Load saved language, otherwise use French
    const savedLanguage = localStorage.getItem("thugManeLanguage");

    changeLanguage(savedLanguage || "fr");

});
