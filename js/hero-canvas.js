import { finePointer, reducedMotion } from "./animations.js";

const tau = Math.PI * 2;
const orbits = [
  { radius: .77, angle: -.55, squash: .28, speed: .14 },
  { radius: 1, angle: .31, squash: .43, speed: -.09 },
  { radius: 1.16, angle: -.31, squash: .62, speed: .066 },
];

export function initHeroCanvas(hero, pointer) {
  const canvas = hero.querySelector(".hero-canvas");
  if (!("IntersectionObserver" in window) || !("ResizeObserver" in window)) return;
  let context;

  let width = 0;
  let height = 0;
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let visible = false;
  let enabled = false;

  function resize() {
    if (!enabled) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;

    const ratio = Math.min(devicePixelRatio || 1, 1.65, Math.sqrt(2_650_000 / (width * height)));
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  }

  function drawOrbit(orbit, index, centerX, centerY, radius, count, time) {
    const cos = Math.cos(orbit.angle);
    const sin = Math.sin(orbit.angle);
    const points = [];
    context.beginPath();

    for (let i = 0; i < count; i++) {
      const phase = i / count * tau + time * orbit.speed + index * .72;
      const x = radius * Math.cos(phase);
      const y = radius * orbit.squash * Math.sin(phase);
      const depth = (Math.sin(phase) + 1) / 2;
      const px = centerX + x * cos - y * sin;
      const py = centerY + x * sin + y * cos;
      points.push({ x: px, y: py, depth });
      if (i === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    }

    context.closePath();
    context.strokeStyle = "rgba(125, 153, 255, .19)";
    context.stroke();

    for (const [i, point] of points.entries()) {
      context.beginPath();
      context.arc(point.x, point.y, i % 5 === 0 ? 2.2 : 1.1, 0, tau);
      context.fillStyle = `rgba(151, 177, 255, ${.21 + point.depth * .45})`;
      context.fill();

      if (i % 5 === 0) {
        const neighbor = points[(i + 3) % count];
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(neighbor.x, neighbor.y);
        context.strokeStyle = "rgba(125, 153, 255, .15)";
        context.stroke();
      }
    }
  }

  function render() {
    context.clearRect(0, 0, width, height);
    const centerX = width * .65 + pointer.x * 29;
    const centerY = height * .5 + pointer.y * 22;
    const size = Math.min(width * .45, height * .68);
    const count = width < 1024 ? 16 : 25;

    orbits.forEach((orbit, index) => {
      drawOrbit(orbit, index, centerX, centerY, size * orbit.radius, count, elapsed);
    });

    // Stationary stars provide a reference for the moving orbits.
    context.fillStyle = "rgba(156, 179, 255, .24)";
    for (let i = 0; i < count; i++) {
      const x = ((i * 79 + 41) % 257) / 257 * width;
      const y = ((i * 107 + 23) % 229) / 229 * height;
      context.fillRect(x, y, 1.25, 1.25);
    }
  }

  function tick(now) {
    if (!previous || now - previous >= 30) {
      if (previous) elapsed += Math.min(now - previous, 64) / 1000;
      previous = now;
      if (width && height) render();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncLoop() {
    if (enabled && visible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
  }

  function syncMotion() {
    enabled = finePointer.matches && !reducedMotion.matches;
    canvas.hidden = !enabled;
    if (enabled) {
      context ??= canvas.getContext("2d");
      if (context) resize();
      else {
        enabled = false;
        canvas.hidden = true;
      }
    } else if (context) {
      canvas.width = canvas.height = 1;
    }
    syncLoop();
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncLoop();
  }).observe(hero);
  new ResizeObserver(resize).observe(hero);
  document.addEventListener("visibilitychange", syncLoop);
  finePointer.addEventListener("change", syncMotion);
  reducedMotion.addEventListener("change", syncMotion);
  syncMotion();
}
