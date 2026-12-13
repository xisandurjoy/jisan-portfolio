import { element } from "./project-ui.js";
import { svgNode } from "./project-diagram.js";

export function renderDemo(kind) {
  const figure = element("figure", "demo-figure");
  const board = svgNode("svg", { viewBox: "0 0 520 286", "aria-hidden": "true" });
  const controls = element("div", "demo-controls");
  const result = element("figcaption", "demo-result");
  result.setAttribute("role", "status");
  figure.append(board, controls, result);

  if (kind === "football") football(board, controls, result);
  if (kind === "queue") queue(board, controls, result);
  if (kind === "shop") shop(board, controls, result);
  return figure;
}

function addButton(parent, label, action) {
  const button = element("button", "demo-control", label);
  button.type = "button";
  button.addEventListener("click", action);
  parent.append(button);
  return button;
}

function label(x, y, text, small = false) {
  return svgNode("text", { x, y, class: small ? "demo-small" : "demo-text" }, text);
}

function rectangle(x, y, width, height, className) {
  return svgNode("rect", { x, y, width, height, rx: 6, class: className });
}

function football(board, controls, result) {
  let formation = 0;
  let drafted = new Set();
  let offered = undefined;
  const shape = [
    [[1, "GK"], [4, "DEF"], [3, "MID"], [3, "FWD"]],
    [[1, "GK"], [4, "DEF"], [4, "MID"], [2, "FWD"]],
  ];
  const formations = ["4–3–3", "4–4–2"];
  const slots = () => shape[formation].flatMap(([count, role], column) =>
    Array.from({ length: count }, (_, index) => ({ x: 62 + column * 124, y: 66 + (index + 1) * 167 / (count + 1), role })));

  const formationButtons = formations.map((text, index) => addButton(controls, text, () => {
    formation = index;
    drafted = new Set();
    offered = undefined;
    redraw(formations[index] + " selected. Roll the dice to reveal a sample pick.");
  }));
  const roll = addButton(controls, "Roll dice", () => {
    const available = slots().map((slot, index) => ({ ...slot, index })).filter(({ index }) => !drafted.has(index));
    const dice = 1 + Math.floor(Math.random() * 6);
    offered = available[(dice - 1) % available.length];
    redraw("Rolled " + dice + ". Sample player available for " + offered.role + ".");
  });
  const pick = addButton(controls, "Draft player", () => {
    const role = offered.role;
    drafted.add(offered.index);
    offered = undefined;
    redraw(drafted.size === 11 ? "Lineup complete. All eleven positions are filled." : "Drafted a " + role + ". " + drafted.size + " of 11 positions filled.");
  });
  addButton(controls, "Reset", () => {
    drafted = new Set();
    offered = undefined;
    redraw("Draft reset. Roll the dice to reveal a sample pick.");
  });

  function redraw(message) {
    const points = slots();
    const route = points.map((slot) => slot.x + "," + slot.y).join(" ");
    board.replaceChildren(label(260, 39, formations[formation] + " · " + drafted.size + " / 11"),
      rectangle(24, 62, 472, 177, "demo-outline"),
      svgNode("path", { d: "M260 62v177M24 104h53v94H24m472-94h-53v94h53", class: "demo-outline" }),
      svgNode("circle", { cx: 260, cy: 150.5, r: 31, class: "demo-outline" }),
      svgNode("polyline", { points: route, class: "demo-outline demo-flow" }));
    for (const [index, slot] of points.entries()) {
      const className = drafted.has(index) ? "demo-player demo-picked" : offered?.index === index ? "demo-current" : "demo-player";
      board.append(svgNode("circle", { cx: slot.x, cy: slot.y, r: offered?.index === index ? 12 : 9, class: className }));
    }
    board.append(label(260, 266, "Illustrative draft"));
    formationButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === formation)));
    pick.disabled = !offered;
    roll.disabled = drafted.size === 11;
    result.textContent = message;
  }

  redraw("Roll the dice to reveal a sample pick, then add the player to the highlighted position.");
}

function queue(board, controls, result) {
  let waiting = [];
  let called = null;
  let recalls = 0;
  const bangla = new Intl.NumberFormat("bn-BD");
  const next = addButton(controls, "Call next", () => {
    called = waiting.shift();
    recalls = 0;
    redraw("Now calling serial " + called + ". The board shows the next entries below.");
  });
  const recall = addButton(controls, "Recall serial", () => {
    recalls++;
    redraw("Announcing serial " + called + " again. Recall " + recalls + ".");
  });
  addButton(controls, "Reset", reset);

  function reset() {
    waiting = [18, 19, 20, 21, 22];
    called = null;
    recalls = 0;
    redraw("Call the first waiting serial to see how the announcement and upcoming list change.");
  }

  function redraw(message) {
    board.replaceChildren(
      rectangle(30, 26, 460, 110, "demo-muted"),
      label(260, 61, "Now calling", true),
      label(260, 103, called ? "Serial " + called + "  /  " + bangla.format(called) : "Waiting for next call"),
      label(260, 171, "Upcoming serials", true),
    );
    const upcoming = svgNode("g", { class: "queue-arrival" });
    for (let index = 0; index < 3; index++) {
      const x = 30 + index * 155;
      upcoming.append(rectangle(x, 187, 150, 63, index === 0 ? "demo-current" : "demo-muted"),
        label(x + 75, 225, String(waiting[index] ?? "—")));
    }
    board.append(upcoming);
    next.disabled = !waiting.length;
    recall.disabled = !called;
    result.textContent = message;
  }

  reset();
}

function shop(board, controls, result) {
  let items = 0;
  let ordered = false;
  const add = addButton(controls, "Add sample item", () => {
    ordered = false;
    items++;
    redraw(items + (items === 1 ? " item" : " items") + " in the sample cart.");
  });
  const order = addButton(controls, "Create sample order", () => {
    const quantity = items;
    items = 0;
    ordered = true;
    redraw("A local sample order was created for " + quantity + (quantity === 1 ? " item." : " items."));
  });
  addButton(controls, "Reset", () => {
    items = 0;
    ordered = false;
    redraw("Add a sample item to start the storefront workflow.");
  });

  function redraw(message) {
    const captions = ["Catalog", "Cart", "Order"];
    const values = ["Sample item", String(items), ordered ? "Created" : "Pending"];
    const selected = ordered ? 2 : items ? 1 : 0;

    board.replaceChildren(label(260, 51, "Shopping workflow"),
      svgNode("path", { d: "M105 144h310", class: "demo-outline demo-flow" }));
    captions.forEach((caption, i) => {
      const x = 24 + i * 161;
      board.append(rectangle(x, 89, 150, 118, i === selected ? "demo-current" : "demo-muted"),
        label(x + 75, 133, caption), label(x + 75, 163, values[i], true));
    });
    board.append(label(260, 250, "Local simulation"));
    order.disabled = items === 0;
    add.disabled = items >= 9;
    result.textContent = message;
  }

  redraw("Add a sample item, then create an order to advance the illustration.");
}

