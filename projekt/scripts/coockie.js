console.log("Script geladen");

window.addEventListener("DOMContentLoaded", () => {

    const banner = document.getElementById("cookieBanner");
    const overlay = document.getElementById("cookieOverlay");

    const acceptBtn = document.getElementById("acceptCookies");
    const declineBtn = document.getElementById("declineCookies");

    const musicOverlay = document.getElementById("musicOverlay");

    const musicYes = document.getElementById("musicYes");
    const musicNo = document.getElementById("musicNo");

    const bgMusic = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");

    let musicPlaying = false;

    function closeBanner() {

        banner.classList.add("hide");
        overlay.classList.add("hide");

        setTimeout(() => {

            banner.style.display = "none";
            overlay.style.display = "none";

            musicOverlay.style.display = "flex";

        }, 400);
    }

    acceptBtn.addEventListener("click", closeBanner);

    declineBtn.addEventListener("click", closeBanner);

    musicYes.addEventListener("click", () => {

        bgMusic.play();

        musicPlaying = true;

        musicToggle.textContent = "❚❚";

        musicOverlay.style.display = "none";
    });

    musicNo.addEventListener("click", () => {

        musicPlaying = false;

        musicToggle.textContent = "▶";

        musicOverlay.style.display = "none";
    });

    musicToggle.addEventListener("click", () => {

        if (musicPlaying) {

            bgMusic.pause();

            musicPlaying = false;

            musicToggle.textContent = "▶";

        } else {

            bgMusic.play();

            musicPlaying = true;

            musicToggle.textContent = "❚❚";
        }
    });
});

/** Hier hat ChatGPT gekocht, ich verstehe den code so zu 75% */