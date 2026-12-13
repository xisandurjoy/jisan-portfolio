import { element } from "./project-ui.js";

export function svgNode(tag, attributes = {}, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (text) node.textContent = text;
  return node;
}

const wide = {
  view: "0 0 748 266",
  width: 186,
  points: [[22, 105], [281, 105], [281, 21], [540, 21], [540, 105], [281, 189]],
};
const narrow = {
  view: "0 0 352 284",
  width: 147,
  points: [[10, 18], [194, 18], [10, 111], [194, 111], [194, 204], [10, 204]],
};
const nodeHeight = 52;

export function renderArchitecture(project) {
  const graph = project.study.architecture;
  const figure = element("figure", "architecture");
  const svg = svgNode("svg", { role: "group", "aria-label": project.name + " architecture" });
  const reading = element("figcaption", "arch-reading");
  reading.setAttribute("aria-live", "polite");
  const media = matchMedia("(min-width: 44rem)");
  let selected = 0;
  let buttons = [];

  function select(index) {
    if (selected === index && reading.firstChild) return;
    selected = index;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    reading.replaceChildren(element("strong", "", graph.nodes[index][0]), graph.nodes[index][1]);
  }

  function draw() {
    const layout = media.matches ? wide : narrow;
    const focusIndex = buttons.indexOf(document.activeElement);
    svg.setAttribute("viewBox", layout.view);
    const marker = svgNode("marker", { id: "arch-arrowhead", markerWidth: 8, markerHeight: 8, refX: 7, refY: 4, orient: "auto" });
    marker.append(svgNode("path", { d: "M0 0l7 4-7 4z", class: "arch-arrow" }));
    const defs = svgNode("defs");
    defs.append(marker);
    const infrastructure = svgNode("path", {
      d: deploymentPath(layout),
      class: "arch-edge",
      "stroke-dasharray": "3 5",
    });
    svg.replaceChildren(defs, infrastructure);

    for (const [from, to] of graph.edges) {
      const d = connect(layout, from, to);
      svg.append(svgNode("path", { d, class: "arch-edge", "marker-end": "url(#arch-arrowhead)" }),
        svgNode("path", { d, class: "arch-pulse" }));
    }

    buttons = graph.nodes.map(([label], index) => {
      const [x, y] = layout.points[index];
      const button = svgNode("g", { class: "arch-node", role: "button", tabindex: 0, "aria-label": label, "aria-pressed": String(index === selected) });
      button.append(svgNode("rect", { x, y, width: layout.width, height: nodeHeight, rx: 5 }),
        svgNode("text", { x: x + layout.width / 2, y: y + nodeHeight / 2 + 5, "text-anchor": "middle" }, label));
      button.addEventListener("click", () => select(index));
      button.addEventListener("focus", () => select(index));
      button.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") select(index);
      });
      button.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select(index);
        }
      });
      return button;
    });
    svg.append(...buttons);
    if (focusIndex >= 0) buttons[focusIndex].focus({ preventScroll: true });
    select(selected);
  }

  media.addEventListener("change", draw);
  draw();
  figure.append(svg, reading);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => figure.classList.toggle("in-view", entry.isIntersecting)).observe(figure);
  }
  return figure;
}

function deploymentPath(layout) {
  const [x, y] = layout.points[5];
  if (layout === wide) return "M" + (x + layout.width / 2) + " " + y + "v-" + (y - layout.points[1][1] - nodeHeight);
  const [apiX, apiY] = layout.points[1];
  const centerY = y + nodeHeight / 2;
  const mid = (x + layout.width + apiX) / 2;
  return `M ${x + layout.width} ${centerY} H ${mid} V ${apiY + nodeHeight / 2 + 12} H ${apiX}`;
}

function connect(layout, from, to) {
  const [sx, sy] = layout.points[from];
  const [tx, ty] = layout.points[to];

  if (sx === tx) {
    const center = sx + layout.width / 2;
    const downward = sy < ty;
    return `M ${center} ${sy + (downward ? nodeHeight : 0)} V ${ty + (downward ? 0 : nodeHeight)}`;
  }
  const forward = sx < tx;
  const x1 = sx + (forward ? layout.width : 0);
  const x2 = tx + (forward ? 0 : layout.width);
  const y1 = sy + nodeHeight / 2;
  const y2 = ty + nodeHeight / 2;
  const mid = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
}

