export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
export const finePointer = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 44rem)");

export function initAnimations(hero) {
  initIntro(hero.querySelector("img"));
  initScrollReveals();
}

function initIntro(portrait) {
  const intro = document.getElementById("preloader");
  const root = document.documentElement;
  const sessionKey = "jisan-cinematic-intro";
  if (location.hash || reducedMotion.matches || document.hidden || scrollY > 0) return;

  try {
    if (sessionStorage.getItem(sessionKey)) {
      root.classList.add("hero-ready");
      return;
    }
    sessionStorage.setItem(sessionKey, "seen");
  } catch {
    root.classList.add("hero-ready");
    return;
  }

  const started = performance.now();
  const listeners = new AbortController();
  let releaseTimer;
  let hideTimer;
  let leaving = false;
  intro.hidden = false;
  root.classList.add("intro-active");

  function finish(animate) {
    clearTimeout(deadline);
    clearTimeout(releaseTimer);
    if (animate && !leaving) {
      leaving = true;
      root.classList.remove("intro-active");
      root.classList.add("hero-ready");
      intro.classList.add("is-leaving");
      hideTimer = setTimeout(() => {
        intro.hidden = true;
        listeners.abort();
      }, 380);
      return;
    }
    if (!animate) {
      clearTimeout(hideTimer);
      intro.hidden = true;
      root.classList.remove("intro-active", "hero-ready");
      listeners.abort();
    }
  }

  const deadline = setTimeout(() => finish(true), 760);
  const skip = () => finish(false);
  document.addEventListener("keydown", skip, { signal: listeners.signal });
  document.addEventListener("pointerdown", skip, { signal: listeners.signal });
  document.addEventListener("visibilitychange", skip, { signal: listeners.signal });
  reducedMotion.addEventListener("change", skip, { signal: listeners.signal });

  portrait.decode().catch(() => {}).then(() => {
    if (!listeners.signal.aborted && !leaving) {
      releaseTimer = setTimeout(() => finish(true), Math.max(0, 330 - (performance.now() - started)));
    }
  });
}

function initScrollReveals() {
  if (!("IntersectionObserver" in window)) return;
  const staggered = [...document.querySelectorAll("[data-stagger] > *")];
  const elements = [...document.querySelectorAll("[data-reveal]"), ...staggered];
  const revealed = new WeakSet();
  staggered.forEach((element, index) => {
    element.style.setProperty("--reveal-delay", Math.min(index * 65, 195) + "ms");
  });

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal(entry.target, true);
    }
  }, { threshold: 0.12 });

  function reveal(element, animate) {
    observer.unobserve(element);
    revealed.add(element);
    const pending = element.classList.contains("reveal-pending");
    element.classList.remove("reveal-pending");
    if (pending && animate) element.classList.add("reveal-in");
  }

  function syncMotion() {
    observer.disconnect();
    for (const element of elements) element.classList.remove("reveal-pending", "reveal-in");
    if (reducedMotion.matches) return;
    const pending = elements.filter((element) => !revealed.has(element) && element.getBoundingClientRect().top > innerHeight);
    for (const element of pending) {
      element.classList.add("reveal-pending");
      observer.observe(element);
    }
  }

  document.addEventListener("focusin", ({ target }) => {
    const pending = target.closest(".reveal-pending");
    if (pending) reveal(pending, false);
  });
  reducedMotion.addEventListener("change", syncMotion);
  syncMotion();
}
