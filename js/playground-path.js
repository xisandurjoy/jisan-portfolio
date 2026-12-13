import { reducedMotion } from "./animations.js";
import { element, control, options, button, status, frameLoop } from "./playground-ui.js";
import { searchMethods, findPath, makeMaze } from "./pathfinding-algorithms.js";

export function mount(body, exhibit) {
  const compact = matchMedia("(max-width: 41.999rem)").matches;
  const rows = compact ? 11 : 13;
  const cols = compact ? 11 : 21;
  const defaultStart = Math.floor(rows / 2) * cols + 1;
  const defaultGoal = Math.floor(rows / 2) * cols + cols - 2;
  let start = defaultStart;
  let goal = defaultGoal;
  let terrain = new Uint8Array(rows * cols).fill(1);
  let result;
  let cursor = 0;
  let progress = 0;
  let paint;
  let suppressClick = false;
  const marked = new Set();

  const algorithm = options(Object.entries(searchMethods).map(([id, [name]]) => [id, name]));
  const brush = options([["wall", "Wall"], ["rough", "Rough terrain · cost 5"], ["erase", "Erase"], ["start", "Move start"], ["goal", "Move destination"]]);
  const explanation = element("p", "play-explanation", searchMethods.bfs[1]);
  const grid = element("div", "path-grid");
  grid.setAttribute("role", "grid");
  grid.setAttribute("aria-label", "Pathfinding grid");
  grid.style.setProperty("--path-cols", cols);
  const guide = element("p", "play-explanation", "Tap a cell to edit it. Use arrow keys to move and Enter or Space to apply the brush. Normal moves cost 1.");
  const message = status("Ready to search.");
  const controls = element("div", "play-controls");
  const actions = element("div", "play-actions");
  const legend = element("p", "path-legend");
  for (const [key, label] of [["start","Start"],["goal","Destination"],["wall","Wall"],["rough","Rough"],["visited","Visited"],["route","Route"]]) {
    const item = element("span", "path-key path-key-" + key, label);
    legend.append(item);
  }
  controls.append(control("Search", algorithm), control("Grid brush", brush));
  actions.append(button("Find path", search, true), button("Generate maze", () => {
    invalidate();
    terrain = makeMaze(rows, cols, start, goal);
    drawTerrain();
    message.textContent = "Maze ready.";
  }), button("Clear terrain", () => reset(false)), button("Reset", () => reset(true)));
  body.append(controls, explanation, guide, grid, legend, actions, message);
  const run = frameLoop(grid, exhibit, tick);
  const cells = [];

  for (let y = 0; y < rows; y++) {
    const row = element("div", "path-row");
    row.setAttribute("role", "row");
    for (let x = 0; x < cols; x++) {
      const index = y * cols + x;
      const slot = element("div", "path-slot");
      slot.setAttribute("role", "gridcell");
      const cell = element("button", "path-cell");
      cell.type = "button";
      cell.tabIndex = index === start ? 0 : -1;
      cell.dataset.index = index;
      slot.append(cell);
      row.append(slot);
      cells.push(cell);
    }
    grid.append(row);
  }
  let tabIndex = start;

  function focusCell(index) {
    cells[tabIndex].tabIndex = -1;
    tabIndex = index;
    cells[index].tabIndex = 0;
  }

  grid.addEventListener("focusin", (event) => {
    const cell = event.target.closest(".path-cell");
    if (cell) focusCell(Number(cell.dataset.index));
  });
  grid.addEventListener("keydown", (event) => {
    const cell = event.target.closest(".path-cell");
    if (!cell) return;
    const index = Number(cell.dataset.index);
    const x = index % cols;
    const y = Math.floor(index / cols);
    const offsets = { ArrowLeft: x > 0 ? -1 : 0, ArrowRight: x < cols - 1 ? 1 : 0,
      ArrowUp: y > 0 ? -cols : 0, ArrowDown: y < rows - 1 ? cols : 0 };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    cells[index + offsets[event.key]].focus();
  });
  grid.addEventListener("click", (event) => {
    const cell = event.target.closest(".path-cell");
    if (cell && !(suppressClick && event.detail)) edit(Number(cell.dataset.index));
    suppressClick = false;
  });
  grid.addEventListener("pointerdown", (event) => {
    suppressClick = false;
    const cell = event.target.closest(".path-cell");
    if (!cell || event.pointerType !== "mouse" || event.button !== 0 || !["wall", "rough", "erase"].includes(brush.value)) return;
    const index = Number(cell.dataset.index);
    paint = { type: terrainFor(index), last: index };
    suppressClick = true;
    edit(index, paint.type);
  });
  grid.addEventListener("pointermove", (event) => {
    if (!paint || !event.buttons) return;
    const cell = event.target.closest(".path-cell");
    if (!cell) return;
    const index = Number(cell.dataset.index);
    if (index !== paint.last) {
      edit(index, paint.type);
      paint.last = index;
    }
  });
  window.addEventListener("pointerup", () => { paint = undefined; });
  window.addEventListener("pointercancel", () => { paint = undefined; suppressClick = false; });

  function terrainFor(i) {
    if (brush.value === "wall") return terrain[i] === 0 ? 1 : 0;
    if (brush.value === "rough") return terrain[i] === 5 ? 1 : 5;
    return 1;
  }

  function edit(i, value = terrainFor(i)) {
    if ((brush.value === "start" && i === goal) || (brush.value === "goal" && i === start)) return;
    if (!["start", "goal"].includes(brush.value) && (i === start || i === goal)) return;
    invalidate();
    if (brush.value === "start" || brush.value === "goal") {
      const previous = brush.value === "start" ? start : goal;
      if (brush.value === "start") start = i;
      else goal = i;
      terrain[i] = 1;
      drawCell(previous);
    } else {
      terrain[i] = value;
    }
    drawCell(i);
    message.textContent = brush.value === "start" || brush.value === "goal" ? "Endpoint moved." : "Terrain updated.";
  }

  function drawCell(i) {
    const cell = cells[i];
    const kind = i === start ? "start" : i === goal ? "goal" : terrain[i] === 0 ? "wall" : terrain[i] === 5 ? "rough" : "open";
    cell.dataset.kind = kind;
    cell.textContent = kind === "start" ? "S" : kind === "goal" ? "D" : "";
    const explored = cell.classList.contains("is-route") ? ", on the route" : cell.classList.contains("is-visited") ? ", visited" : "";
    cell.setAttribute("aria-label", "Row " + (Math.floor(i / cols) + 1) + ", column " + (i % cols + 1) + ", " + (kind === "goal" ? "destination" : kind) + explored);
  }

  function drawTerrain() {
    cells.forEach((_, i) => drawCell(i));
  }

  function invalidate() {
    run(false);
    result = undefined;
    cursor = progress = 0;
    for (const i of marked) {
      cells[i].classList.remove("is-visited", "is-route");
      drawCell(i);
    }
    marked.clear();
  }

  function reset(all) {
    invalidate();
    if (all) {
      start = defaultStart;
      goal = defaultGoal;
      algorithm.value = "bfs";
      brush.value = "wall";
      explanation.textContent = searchMethods.bfs[1];
      focusCell(start);
    }
    terrain.fill(1);
    drawTerrain();
    message.textContent = all ? "Grid reset." : "Terrain cleared. Endpoints kept.";
  }

  function search() {
    invalidate();
    result = findPath({ rows, cols, terrain, start, goal }, algorithm.value);
    message.textContent = "Searching…";
    if (reducedMotion.matches) finishNow();
    else run(true);
  }

  function nextStep() {
    const { visited, path } = result;
    const isPath = cursor >= visited.length;
    const i = isPath ? path[cursor - visited.length] : visited[cursor];
    if (i === undefined) {
      run(false);
      message.textContent = path.length ?
        "Route found · " + (path.length - 1) + " moves · terrain cost " + result.cost + " · " + visited.length + " visited." :
        "No route found · " + visited.length + " visited.";
      result = undefined;
      return;
    }
    marked.add(i);
    cells[i].classList.add(isPath ? "is-route" : "is-visited");
    drawCell(i);
    cursor++;
  }

  function finishNow() {
    while (result) nextStep();
  }

  function tick(dt) {
    progress += dt * (cursor < result.visited.length ? 105 : 40) / 1000;
    while (progress >= 1 && result) {
      progress--;
      nextStep();
    }
  }

  algorithm.addEventListener("change", () => {
    invalidate();
    explanation.textContent = searchMethods[algorithm.value][1];
    message.textContent = "Ready to search.";
  });
  reducedMotion.addEventListener("change", () => { if (result && reducedMotion.matches) finishNow(); });
  drawTerrain();
}

