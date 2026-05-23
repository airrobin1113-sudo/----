const opening = document.getElementById("opening");
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
const revealItems = document.querySelectorAll(".reveal");

window.addEventListener("load", () => {
  setTimeout(() => {
    opening.classList.add("hide");
  }, 2300);
});

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
});

function revealOnScroll() {
  revealItems.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < window.innerHeight * 0.86) {
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);