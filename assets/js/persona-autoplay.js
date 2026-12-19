// Smooth automatic persona rotation, preserving the original swipe/navigation controls.
(() => {
  const track = document.getElementById("persona-track");
  const region = track?.closest(".persona");
  const controls = region?.querySelector(".persona-controls");
  if (!track || !controls || !region) return;
  const slides = [...track.querySelectorAll(".persona-slide")];
  if (slides.length < 2) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover)");
  const interval = 5000;
  let paused = reduced.matches;
  let hovered = false;
  let visible = true;
  let pointerDown = false;
  let lastActivity = Date.now();
  let loopClone = null;
  let loopTimeout = 0;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "persona-autoplay";
  button.style.fontSize = "1rem";
  function showState() {
    button.textContent = paused ? "▶" : "Ⅱ";
    button.setAttribute("aria-label", paused ? "자동 넘김 재생" : "자동 넘김 일시 정지");
    button.title = paused ? "자동 넘김 재생" : "자동 넘김 일시 정지";
  }
  showState();
  controls.append(button);
  button.addEventListener("click", () => {
    paused = !paused;
    lastActivity = Date.now();
    showState();
  });
  function touchActivity() { lastActivity = Date.now(); }
  region.addEventListener("pointerenter", () => { if (finePointer.matches) hovered = true; });
  region.addEventListener("pointerleave", () => { hovered = false; touchActivity(); });
  region.addEventListener("pointerdown", () => { pointerDown = true; touchActivity(); });
  window.addEventListener("pointerup", () => { pointerDown = false; touchActivity(); });
  window.addEventListener("pointercancel", () => { pointerDown = false; touchActivity(); });
  region.addEventListener("focusin", touchActivity);
  region.addEventListener("focusout", touchActivity);
  region.addEventListener("keydown", touchActivity);
  document.addEventListener("visibilitychange", touchActivity);
  reduced.addEventListener("change", () => {
    if (reduced.matches) paused = true;
    showState();
    touchActivity();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      touchActivity();
    }, { threshold: 0.3 }).observe(region);
  }
  function finishLoop(force = false) {
    if (!loopClone) return;
    const arrived = Math.abs(track.scrollLeft - slides.length * track.clientWidth) < 4;
    if (!arrived && !force) return;
    clearTimeout(loopTimeout);
    if (arrived) track.scrollTo({ left: 0, behavior: "instant" });
    loopClone.remove();
    loopClone = null;
    touchActivity();
  }
  track.addEventListener("scroll", () => {
    touchActivity();
    finishLoop();
  }, { passive: true });
  track.addEventListener("scrollend", () => finishLoop());
  function tick() {
    if (paused || reduced.matches || hovered || pointerDown || !visible ||
        document.hidden || track.clientWidth === 0 || (region.contains(document.activeElement) && document.activeElement !== button) ||
        Date.now() - lastActivity < interval || loopClone) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index < slides.length - 1) {
      track.scrollTo({ left: (index + 1) * track.clientWidth, behavior: "smooth" });
    } else {
      loopClone = slides[0].cloneNode(true);
      loopClone.setAttribute("aria-hidden", "true");
      loopClone.inert = true;
      track.append(loopClone);
      track.scrollTo({ left: slides.length * track.clientWidth, behavior: "smooth" });
      loopTimeout = setTimeout(() => finishLoop(true), 1800);
    }
    touchActivity();
  }
  setInterval(tick, 500);
})();
