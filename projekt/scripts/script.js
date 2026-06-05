let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    navbar.style.top = "-100px";
  } else {
    navbar.style.top = "20px";
  }
  lastScroll = currentScroll;
});

/** Hier hat ChatGPT gekocht, ich verstehe den code so zu 75% */