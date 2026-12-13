import { reducedMotion } from "./animations.js";
import { element, control, button, options, range, status, frameLoop } from "./playground-ui.js";
import { sortMethods } from "./sorting-algorithms.js";

export function mount(body, exhibit) {
  const method = options(Object.entries(sortMethods).map(([id, [name]]) => [id, name]));
  const size = range(8, 48, 24);
  const speed = range(15, 240, 85);
  const sizeLabel = element("span");
  const speedLabel = element("span");
  const figure = element("div", "sort-figure");
  figure.setAttribute("role", "img");
  const message = status("Ready to sort.");
  const metrics = element("dl", "play-metrics");
  const comparisonLabel = meter("Comparisons");
  const swapLabel = meter("Swaps");
  const writeLabel = meter("Array writes");
  const specifics = element("p", "play-explanation");
  const details = element("p", "play-explanation");
  const actions = element("div", "play-actions");
  const controls = element("div", "play-controls");
  const start = button("Start", begin, true);
  const pause = button("Pause", () => hold(true));
  const resume = button("Resume", () => hold(false));
  actions.append(start, pause, resume, button("Reset", restore), button("Randomize", randomize));
  controls.append(control("Algorithm", method), control("Dataset size", size), control("Speed", speed));
  controls.children[1].firstChild.append(sizeLabel);
  controls.children[2].firstChild.append(speedLabel);
  metrics.append(comparisonLabel.parentNode, swapLabel.parentNode, writeLabel.parentNode);
  body.append(controls, specifics, details, figure, metrics, actions, message);

  const run = frameLoop(figure, exhibit, tick);
  let original = [];
  let values = [];
  let bars = [];
  let iterator;
  let running = false;
  let completed = false;
  let counts = { compare: 0, swap: 0, write: 0 };
  let budget = 0;
  let highlighted = [];

  function controlsState() {
    start.disabled = Boolean(iterator);
    pause.disabled = !iterator || !running;
    resume.disabled = !iterator || running;
    method.disabled = Boolean(iterator);
    size.disabled = Boolean(iterator);
  }

  function announceValues() {
    figure.setAttribute("aria-label", (completed ? "Sorted dataset: " : "Dataset: ") + values.join(", "));
  }

  function displayStats() {
    comparisonLabel.textContent = counts.compare;
    swapLabel.textContent = counts.swap;
    writeLabel.textContent = counts.write;
  }

  function restore() {
    iterator = undefined;
    running = completed = false;
    budget = 0;
    run(false);
    values = [...original];
    counts = { compare: 0, swap: 0, write: 0 };
    highlighted = [];
    figure.classList.remove("is-sorted");
    bars = values.map((value, index) => {
      const bar = element("span", "sort-bar");
      bar.style.setProperty("--bar-height", value + "%");
      bar.style.setProperty("--bar-index", index);
      return bar;
    });
    figure.replaceChildren(...bars);
    announceValues();
    displayStats();
    controlsState();
    message.textContent = "Ready to sort.";
  }

  function randomize() {
    original = Array.from({ length: Number(size.value) }, () => 9 + Math.floor(Math.random() * 92));
    sizeLabel.textContent = " · " + size.value;
    restore();
  }

  function begin() {
    if (completed) restore();
    iterator = sortMethods[method.value][4]([...values]);
    running = true;
    controlsState();
    message.textContent = "Sorting…";
    if (reducedMotion.matches) {
      while (iterator) advance(false);
      return;
    }
    run(true);
  }

  function hold(paused) {
    if (!iterator) return;
    running = !paused;
    run(running);
    controlsState();
    message.textContent = paused ? "Paused." : "Sorting…";
    if (paused) announceValues();
    if (!paused && reducedMotion.matches) {
      while (iterator) advance(false);
    }
  }

  function advance(animate) {
    const next = iterator.next();
    if (next.done) {
      iterator = undefined;
      running = false;
      completed = true;
      run(false);
      for (const index of highlighted) bars[index].classList.remove("is-active");
      bars.forEach((bar, index) => bar.style.setProperty("--bar-height", values[index] + "%"));
      figure.classList.add("is-sorted");
      displayStats();
      announceValues();
      controlsState();
      message.textContent = "Sorting complete.";
      return;
    }
    const { type, a, b, value } = next.value;
    counts[type]++;
    if (type === "swap") {
      [values[a], values[b]] = [values[b], values[a]];
      counts.write += 2;
    } else if (type === "write") {
      values[a] = value;
    }
    if (!animate) return;
    for (const index of highlighted) bars[index].classList.remove("is-active");
    highlighted = b === undefined ? [a] : [a, b];
    for (const index of highlighted) {
      bars[index].classList.add("is-active");
      bars[index].style.setProperty("--bar-height", values[index] + "%");
    }
  }

  function tick(dt) {
    budget += dt * Number(speed.value) / 1000;
    while (budget >= 1 && iterator) {
      budget--;
      advance(true);
    }
    displayStats();
  }

  function describe() {
    const [, time, memory, explanation] = sortMethods[method.value];
    specifics.textContent = explanation;
    details.textContent = "Time (best / average / worst) " + time + " · Auxiliary space " + memory + ". Writes count changes to the main array.";
  }

  function meter(label) {
    const wrap = element("div");
    const value = element("dd", "", "0");
    wrap.append(element("dt", "", label), value);
    return value;
  }

  method.addEventListener("change", () => { describe(); restore(); });
  size.addEventListener("input", randomize);
  speed.addEventListener("input", () => { speedLabel.textContent = " · " + speed.value + " steps/s"; });
  speedLabel.textContent = " · " + speed.value + " steps/s";
  reducedMotion.addEventListener("change", () => {
    if (running && reducedMotion.matches) while (iterator) advance(false);
  });
  describe();
  randomize();
}

