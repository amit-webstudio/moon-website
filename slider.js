const slider = document.querySelector(".hero-slider");
const hero = slider.closest(".hero");
const slides = [...slider.querySelectorAll("img")];
const controls = document.createElement("div");
controls.className = "slider-controls";
let current = 0;
let timer;

function showSlide(index) {
  current = index;
  slides.forEach((slide, i) => {
    slide.setAttribute("aria-hidden", i !== current);
    dots[i].setAttribute("aria-pressed", i === current);
  });
}

function pause() {
  clearInterval(timer);
}

function resume() {
  pause();
  if (!hero.matches(":hover, :focus-within")) {
    timer = setInterval(() => showSlide((current + 1) % slides.length), 4000);
  }
}

const dots = slides.map((slide, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", "Show photo " + (i + 1));
  dot.addEventListener("click", () => showSlide(i));
  controls.append(dot);
  return dot;
});

slider.append(controls);
hero.addEventListener("mouseenter", pause);
hero.addEventListener("mouseleave", resume);
hero.addEventListener("focusin", pause);
hero.addEventListener("focusout", () => queueMicrotask(resume));
showSlide(0);
resume();
