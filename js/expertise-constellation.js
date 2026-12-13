import { svgNode } from "./project-diagram.js";

const center = [390, 260];
const clusterPositions = [[202, 73], [390, 48], [578, 73], [685, 190], [685, 351], [575, 458], [390, 482], [205, 458], [92, 272]];

function svgButton(className, label, x, y, width, height, activate) {
  const group = svgNode("g", {
    class: className, role: "button", tabindex: 0, "aria-label": label,
    "aria-controls": "technology-details", transform: `translate(${x} ${y})`,
  });
  group.append(svgNode("rect", { x: -width / 2, y: -height / 2, width, height, rx: 3, class: "constellation-node-frame" }));
  group.addEventListener("click", activate);
  group.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
  return group;
}

function branch(x, y, radius, className) {
  const [cx, cy] = center;
  const dx = x - cx;
  const dy = y - cy;
  const distance = Math.hypot(dx, dy);
  return svgNode("path", {
    d: `M ${cx + dx / distance * radius} ${cy + dy / distance * radius} L ${x} ${y}`,
    pathLength: 1, class: className,
  });
}

export function createConstellation(categories, chooseCategory, chooseTechnology) {
  const svg = svgNode("svg", {
    class: "expertise-constellation", viewBox: "0 0 780 527",
    role: "group", "aria-label": "Technology constellation. Select a category, then a technology.",
  });
  const guides = svgNode("g", { class: "constellation-guides", "aria-hidden": "true" });
  guides.append(
    svgNode("ellipse", { cx: center[0], cy: center[1], rx: 293, ry: 217 }),
    svgNode("ellipse", { cx: center[0], cy: center[1], rx: 205, ry: 145, class: "constellation-dashes" }),
    svgNode("path", { d: "M27 260h726M390 13v498M30 29h22m-22 0v22m720-22h-22m22 0v22M30 498h22m-22 0v-22m720 22h-22m22 0v-22" }),
  );
  const clusterLines = svgNode("g", { "aria-hidden": "true" });
  const technologyLines = svgNode("g", { "aria-hidden": "true", class: "technology-branches" });
  const hub = svgNode("g", { class: "constellation-hub", "aria-hidden": "true", transform: "translate(390 260)" });
  hub.append(svgNode("circle", { r: 66 }), svgNode("circle", { r: 56, class: "hub-ring" }),
    svgNode("path", { d: "M0-46 7-41 0-36-7-41z" }), svgNode("text", { y: -5 }, "ENGINEERING"),
    svgNode("text", { y: 14 }, "ECOSYSTEM"));
  const clusterNodes = svgNode("g", { role: "group", "aria-label": "Expertise categories" });
  const technologyNodes = svgNode("g", { role: "group", "aria-label": "Technologies in the selected category" });
  svg.append(guides, clusterLines, technologyLines, hub, clusterNodes, technologyNodes);

  const clusters = categories.map((category, index) => {
    const [x, y] = clusterPositions[index];
    const line = branch(x, y, 67, "cluster-branch");
    const node = svgButton("cluster-node", category.name, x, y, 128, 46, () => chooseCategory(category.id));
    const label = svgNode("text", { x: -29, y: category.label.length === 1 ? 4 : -3 });
    category.label.forEach((part, i) => label.append(svgNode("tspan", { x: -29, dy: i === 0 ? 0 : 13 }, part)));
    node.append(svgNode("path", { d: category.icon, transform: "translate(-54 -9) scale(.92)", class: "cluster-icon" }), label);
    node.dataset.category = category.id;
    clusterNodes.append(node);
    clusterLines.append(line);
    return { id: category.id, node, line };
  });

  let currentCategory;
  let nodes = [];
  function update(categoryId, members, selectedId, relatedIds, relatedCategories) {
    for (const cluster of clusters) {
      const selected = cluster.id === categoryId;
      cluster.node.setAttribute("aria-pressed", String(selected));
      cluster.line.classList.toggle("is-active", selected);
      cluster.line.classList.toggle("is-linked", relatedCategories.has(cluster.id));
      cluster.node.classList.toggle("is-linked", relatedCategories.has(cluster.id));
    }

    if (currentCategory !== categoryId) {
      currentCategory = categoryId;
      technologyLines.replaceChildren();
      technologyNodes.replaceChildren();
      nodes = members.map((tech, index) => {
        const angle = index / members.length * Math.PI * 2 - Math.PI / 2;
        const x = center[0] + 165 * Math.cos(angle);
        const y = center[1] + 112 * Math.sin(angle);
        const label = tech.shortName ?? tech.name;
        const width = Math.max(92, Math.min(172, label.length * 8.5 + 32));
        const line = branch(x, y, 62, "technology-branch");
        const node = svgButton("technology-node", tech.name, x, y, width, 36, () => chooseTechnology(tech.id));
        node.dataset.technology = tech.id;
        node.append(svgNode("circle", { cx: -width / 2 + 13, cy: 0, r: 3, class: tech.evidence.length ? "applied-dot" : "foundation-dot" }),
          svgNode("text", { x: -width / 2 + 23, y: 4 }, label));
        node.addEventListener("pointerenter", () => line.classList.add("is-hovered"));
        node.addEventListener("pointerleave", () => line.classList.remove("is-hovered"));
        technologyLines.append(line);
        technologyNodes.append(node);
        return { id: tech.id, node, line };
      });
    }

    for (const item of nodes) {
      const selected = item.id === selectedId;
      item.node.setAttribute("aria-pressed", String(selected));
      item.node.classList.toggle("is-linked", relatedIds.has(item.id));
      item.line.classList.toggle("is-active", selected);
      item.line.classList.toggle("is-linked", relatedIds.has(item.id));
    }
  }

  return { svg, update };
}

