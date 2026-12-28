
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

document.addEventListener("DOMContentLoaded", function () {

    const audioPlayers = document.querySelectorAll(".custom-audio-player");

    audioPlayers.forEach(function (player) {

        const audio = player.querySelector("audio");
        const playButton = player.querySelector(".play-btn");
        const playIcon = player.querySelector(".play-icon");
        const progress = player.querySelector(".audio-progress");
        const progressFilled = player.querySelector(".audio-progress-filled");
        const currentTime = player.querySelector(".current-time");
        const duration = player.querySelector(".duration");

        function formatTime(seconds) {
            if (!Number.isFinite(seconds)) return "0:00";

            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = Math.floor(seconds % 60);

            return minutes + ":" + String(remainingSeconds).padStart(2, "0");
        }

        playButton.addEventListener("click", function () {
            if (audio.paused) {
                audio.play();
            } else {
                audio.pause();
            }
        });

   
audio.addEventListener("play", function () {

    audioPlayers.forEach(function (otherPlayer) {
        const otherAudio = otherPlayer.querySelector("audio");

        if (otherAudio !== audio) {
            otherAudio.pause();
        }
    });

    playIcon.textContent = "Ⅱ";
    playButton.setAttribute("aria-label", "Pause");
});

        audio.addEventListener("pause", function () {
            playIcon.textContent = "▶";
            playButton.setAttribute("aria-label", "Lire");
        });

        audio.addEventListener("loadedmetadata", function () {
            duration.textContent = formatTime(audio.duration);
        });

        audio.addEventListener("timeupdate", function () {
    currentTime.textContent = formatTime(audio.currentTime);

    if (audio.duration) {
        const percentage = (audio.currentTime / audio.duration) * 100;

        progressFilled.style.width = percentage + "%";
        progress.style.setProperty("--progress-position", percentage + "%");
    }
});

  function seekAudio(event) {
    if (!audio.duration) return;

    const rect = progress.getBoundingClientRect();
    const position = (event.clientX - rect.left) / rect.width;

    const percentage = Math.max(0, Math.min(position, 1));

    audio.currentTime = percentage * audio.duration;

    progressFilled.style.width = (percentage * 100) + "%";
    progress.style.setProperty(
        "--progress-position",
        (percentage * 100) + "%"
    );
}

progress.addEventListener("pointerdown", function (event) {
    progress.setPointerCapture(event.pointerId);
    seekAudio(event);
});

progress.addEventListener("pointermove", function (event) {
    if (event.buttons === 1 || event.pointerType === "touch") {
        seekAudio(event);
    }
});

        audio.addEventListener("ended", function () {
            progressFilled.style.width = "0%";
            currentTime.textContent = "0:00";
        });

    });

});
