import { reducedMotion } from "./animations.js";
import { element, control, options, range, button, status, frameLoop } from "./playground-ui.js";

export function mount(body, exhibit) {
  const canvas = element("canvas", "physics-canvas");
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Particle field. Use arrow keys to steer the interaction point, or move a pointer over the canvas.");
  const context = canvas.getContext("2d");
  if (!context) {
    body.append(status("This browser could not create a Canvas 2D context."));
    return;
  }

  const density = range(24, 180, 104);
  const strength = range(20, 160, 85);
  const mode = options([["filaments", "Filaments"], ["trails", "Trails"], ["points", "Points"]]);
  const force = options([["attract", "Attract"], ["repel", "Repel"]]);
  const count = element("span");
  const power = element("span");
  const message = status("");
  const controls = element("div", "play-controls");
  controls.append(control("Particles", density), control("Strength", strength), control("Visual mode", mode), control("Pointer force", force));
  controls.children[0].firstChild.append(count);
  controls.children[1].firstChild.append(power);
  const actions = element("div", "play-actions");
  const play = button("Pause", toggle, true);
  actions.append(play, button("Reset field", reset));
  body.append(controls, element("p", "play-explanation", "Move over the field, drag on touch, or focus the canvas and use arrow keys to apply force. Escape releases the keyboard interaction point."), canvas, actions, message);

  let width = 0;
  let height = 0;
  let particles = [];
  let running = !reducedMotion.matches;
  let pointer = null;
  let clear = true;
  const run = frameLoop(canvas, exhibit, update);

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(devicePixelRatio || 1, 1.7, Math.sqrt(1_600_000 / (w * h)));
    if (width === w && height === h && canvas.width === Math.round(w * scale)) return;
    for (const particle of particles) {
      particle.x *= w / (width || w);
      particle.y *= h / (height || h);
    }
    width = w;
    height = h;
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    context.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    if (!particles.length) seed();
    clear = true;
    paint();
  }

  function seed() {
    particles = Array.from({ length: Number(density.value) }, () => ({
      x: 3 + Math.random() * Math.max(1, width - 6),
      y: 3 + Math.random() * Math.max(1, height - 6),
      vx: (Math.random() - .5) * 2.3,
      vy: (Math.random() - .5) * 2.3,
      r: 1 + Math.random() * 1.65,
    }));
  }

  function paint() {
    if (!width || !height) return;
    context.fillStyle = mode.value === "trails" && !clear ? "rgba(9,13,26,.18)" : "#090d1a";
    context.fillRect(0, 0, width, height);
    clear = false;
    if (mode.value === "filaments") {
      context.beginPath();
      context.strokeStyle = "#567ad147";
      context.lineWidth = .75;
      for (let i = 0; i < particles.length; i++) {
        const first = particles[i];
        let drawn = 0;
        for (let j = i + 1; j < particles.length && drawn < 4; j++) {
          const second = particles[j];
          const dx = first.x - second.x;
          const dy = first.y - second.y;
          if (dx * dx + dy * dy > 2400) continue;
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          drawn++;
        }
      }
      context.stroke();
    }
    context.beginPath();
    context.fillStyle = "#a9c0ff";
    for (const p of particles) {
      context.moveTo(p.x + p.r, p.y);
      context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    }
    context.fill();
    if (pointer) {
      context.beginPath();
      context.strokeStyle = force.value === "repel" ? "#dfbb80" : "#9eb8ff";
      context.arc(pointer.x, pointer.y, 12, 0, Math.PI * 2);
      context.stroke();
    }
  }

  function update(dt) {
    const time = dt / 16.667;
    const drag = Math.pow(.986, time);
    const pull = Number(strength.value) / 100 * (force.value === "attract" ? 1 : -1);
    for (const p of particles) {
      if (pointer) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 3 && distance < 155) {
          const forceFactor = (1 - distance / 155) * pull * time / distance;
          p.vx += dx * forceFactor;
          p.vy += dy * forceFactor;
        }
      }
      p.vx = Math.max(-7, Math.min(7, p.vx * drag + (Math.random() - .5) * .055 * time));
      p.vy = Math.max(-7, Math.min(7, p.vy * drag + (Math.random() - .5) * .055 * time));
      p.x += p.vx * time;
      p.y += p.vy * time;
      if (p.x < p.r || p.x > width - p.r) {
        p.x = Math.max(p.r, Math.min(width - p.r, p.x));
        p.vx *= -.9;
      }
      if (p.y < p.r || p.y > height - p.r) {
        p.y = Math.max(p.r, Math.min(height - p.r, p.y));
        p.vy *= -.9;
      }
    }
    paint();
  }

  function setRunning(active) {
    running = active;
    run(active);
    play.textContent = active ? "Pause" : "Play";
    message.textContent = active ? "Field running." : "Field paused.";
  }

  function toggle() {
    setRunning(!running);
  }

  function reset() {
    density.value = "104";
    strength.value = "85";
    mode.value = "filaments";
    force.value = "attract";
    pointer = null;
    refresh();
    message.textContent = "Field reset. " + (running ? "Running." : "Paused.");
  }

  function refresh() {
    count.textContent = " · " + density.value;
    power.textContent = " · " + strength.value;
    if (width && height) seed();
    clear = true;
    paint();
  }

  function updatePointer(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (!running) paint();
  }

  function release() {
    pointer = null;
    if (!running) paint();
  }

  canvas.addEventListener("pointerdown", updatePointer);
  canvas.addEventListener("pointermove", updatePointer, { passive: true });
  canvas.addEventListener("pointerleave", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("pointerup", (event) => { if (event.pointerType !== "mouse") release(); });
  canvas.addEventListener("blur", release);
  canvas.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { release(); return; }
    const offset = { ArrowLeft: [-14,0], ArrowRight: [14,0], ArrowUp: [0,-14], ArrowDown: [0,14] }[event.key];
    if (!offset) return;
    event.preventDefault();
    if (!pointer) pointer = { x: width / 2, y: height / 2 };
    pointer.x = Math.max(0, Math.min(width, pointer.x + offset[0]));
    pointer.y = Math.max(0, Math.min(height, pointer.y + offset[1]));
    if (!running) paint();
  });
  density.addEventListener("input", refresh);
  strength.addEventListener("input", () => { power.textContent = " · " + strength.value; });
  mode.addEventListener("change", () => { clear = true; paint(); });
  force.addEventListener("change", () => { if (!running) paint(); });
  reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) setRunning(false); });
  exhibit.addEventListener("toggle", () => { if (!exhibit.open) release(); });
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);
  refresh();
  resize();
  setRunning(running);
}

