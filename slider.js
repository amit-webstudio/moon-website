(() => {
  const hero = document.querySelector(".hero");
  const slider = hero.querySelector(".hero-slider");
  const slides = [...slider.querySelectorAll("img")];
  const controls = document.createElement("div");
  controls.className = "slider-controls";
  const desktop = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 52rem)");
  let current = 0;
  let timer;
  let touch;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.setAttribute("aria-hidden", i !== current);
      dots[i].setAttribute("aria-pressed", i === current);
    });
  }

  function schedule() {
    clearInterval(timer);
    if (document.hidden || touch || (desktop.matches && hero.matches(":hover"))) return;
    timer = setInterval(() => showSlide(current + 1), 3500);
  }

  const dots = slides.map((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show photo " + (i + 1));
    dot.addEventListener("click", () => {
      showSlide(i);
      schedule();
    });
    controls.append(dot);
    return dot;
  });
  slider.append(controls);
  hero.addEventListener("mouseenter", schedule);
  hero.addEventListener("mouseleave", schedule);
  desktop.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  hero.addEventListener("touchstart", event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
    schedule();
  }, { passive: true });
  hero.addEventListener("touchend", event => {
    if (!touch) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY)) {
      showSlide(current + (dx < 0 ? 1 : -1));
    }
    touch = null;
    schedule();
  });
  hero.addEventListener("touchcancel", () => {
    touch = null;
    schedule();
  });
  showSlide(0);
  schedule();

  const grid = document.querySelector(".photo-grid");
  const more = document.querySelector(".gallery-more");
  if (more) {
    const extra = [...grid.children].slice(12);
    extra.forEach(link => link.hidden = true);
    more.hidden = !extra.length;
    more.addEventListener("click", () => {
      extra.forEach(link => link.hidden = false);
      more.setAttribute("aria-expanded", "true");
      more.hidden = true;
      extra[0].focus({ preventScroll: true });
    });
  }

  const viewer = document.createElement("dialog");
  viewer.className = "photo-viewer";
  viewer.setAttribute("aria-label", "Enlarged decoration photo");
  const photo = new Image();
  const close = document.createElement("button");
  close.setAttribute("aria-label", "Close photo");
  close.textContent = "\u00d7";
  viewer.append(photo, close);
  document.body.append(viewer);
  viewer.addEventListener("click", () => viewer.close());
  grid.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || !viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    photo.src = link.href;
    photo.alt = link.querySelector("img").alt;
    viewer.showModal();
  });
})();
