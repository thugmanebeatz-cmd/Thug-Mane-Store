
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
