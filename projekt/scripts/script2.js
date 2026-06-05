function toggleMenu() {

    document.getElementById("sidebar").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");

    const sidebar = document.getElementById("sidebar");
    const musicBtn = document.getElementById("musicToggle");

    if (sidebar.classList.contains("active")) {
        musicBtn.style.display = "none";
    } else {
        musicBtn.style.display = "flex";
    }
}

function closeMenu() {

    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");

    document.getElementById("musicToggle").style.display = "flex";
}

document.querySelectorAll(".dropdown-btn").forEach(btn => {

    btn.addEventListener("click", function() {

        let dropdown = this.nextElementSibling;

        if (dropdown.style.maxHeight) {

            dropdown.style.maxHeight = null;

        } else {

            dropdown.style.maxHeight = dropdown.scrollHeight + "px";
        }
    });
});

document.querySelectorAll(".sidebar a").forEach(link => {

    link.addEventListener("click", function() {

        closeMenu();

        const href = this.getAttribute("href");

        if (!href || href === "#") return;

        const target = document.querySelector(href);

        if (!target) return;

        setTimeout(() => {

            target.classList.add("highlight");

            setTimeout(() => {
                target.classList.remove("highlight");
            }, 1000);

        }, 300);
    });
});



/** Hier hat ChatGPT gekocht, ich verstehe den code so zu 75% */