import { finePointer, reducedMotion } from "./animations.js";

export function initPointerEffects(hero) {
  const halo = document.querySelector(".pointer-halo");
  const pointer = { x: 0, y: 0 };
  let targetX = 0;
  let targetY = 0;
  let haloX = 0;
  let haloY = 0;
  let mouseX = 0;
  let mouseY = 0;
  let magnetic;
  let frame = 0;
  let enabled = false;

  function resetMagnet() {
    if (!magnetic) return;
    magnetic.style.removeProperty("--magnet-x");
    magnetic.style.removeProperty("--magnet-y");
    magnetic = undefined;
  }

  function reset() {
    targetX = targetY = 0;
    halo.hidden = true;
    resetMagnet();
    if (enabled) requestUpdate();
  }

  function draw() {
    frame = 0;
    if (!enabled) return;

    const heroTop = hero.getBoundingClientRect().top;
    const visible = heroTop < innerHeight && heroTop + hero.offsetHeight > 0;
    if (visible) {
      pointer.x += (targetX - pointer.x) * .085;
      pointer.y += (targetY - pointer.y) * .085;
      hero.style.setProperty("--portrait-x", (pointer.x * 5).toFixed(2) + "px");
      hero.style.setProperty("--portrait-y", (pointer.y * 4).toFixed(2) + "px");
      hero.style.setProperty("--portrait-scroll", (Math.min(1, Math.max(0, -heroTop / innerHeight)) * 9).toFixed(2) + "px");
    }
    if (!halo.hidden) {
      haloX += (mouseX - haloX) * .26;
      haloY += (mouseY - haloY) * .26;
      halo.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%)`;
    }
    const heroMoving = visible && Math.hypot(pointer.x - targetX, pointer.y - targetY) > .003;
    const haloMoving = !halo.hidden && Math.hypot(mouseX - haloX, mouseY - haloY) > .2;
    if (heroMoving || haloMoving) requestUpdate();
  }

  function requestUpdate() {
    if (enabled && !frame) frame = requestAnimationFrame(draw);
  }

  document.addEventListener("pointermove", (event) => {
    if (!enabled) return;
    if (event.pointerType !== "mouse") {
      reset();
      return;
    }

    mouseX = event.clientX;
    mouseY = event.clientY;
    if (halo.hidden) {
      haloX = mouseX;
      haloY = mouseY;
      halo.hidden = false;
    }
    halo.classList.toggle("is-interactive", Boolean(event.target.closest("a, button, summary, [role=button]")));
    if (hero.contains(event.target)) {
      const bounds = hero.getBoundingClientRect();
      targetX = (mouseX - bounds.left) / bounds.width * 2 - 1;
      targetY = (mouseY - bounds.top) / bounds.height * 2 - 1;
    } else {
      targetX = targetY = 0;
    }

    const button = event.target.closest("[data-magnetic]");
    if (magnetic !== button) resetMagnet();
    if (button) {
      magnetic = button;
      const bounds = button.getBoundingClientRect();
      magnetic.style.setProperty("--magnet-x", ((mouseX - bounds.left - bounds.width / 2) * .11).toFixed(2) + "px");
      magnetic.style.setProperty("--magnet-y", ((mouseY - bounds.top - bounds.height / 2) * .16).toFixed(2) + "px");
    }
    requestUpdate();
  }, { passive: true });

  function syncMotion() {
    enabled = finePointer.matches && !reducedMotion.matches;
    if (!enabled) {
      reset();
      pointer.x = pointer.y = 0;
      hero.style.removeProperty("--portrait-x");
      hero.style.removeProperty("--portrait-y");
      hero.style.removeProperty("--portrait-scroll");
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      requestUpdate();
    }
  }

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") reset();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", reset);
  addEventListener("blur", reset);
  addEventListener("scroll", () => {
    resetMagnet();
    requestUpdate();
  }, { passive: true });
  finePointer.addEventListener("change", syncMotion);
  reducedMotion.addEventListener("change", syncMotion);
  syncMotion();
  return pointer;
}
