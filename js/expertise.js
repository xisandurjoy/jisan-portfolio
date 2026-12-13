import { categories, connections, engineeringHighlights, technologies } from "./expertise-data.js";
import { projects } from "./project-data.js";
import { element, projectHref } from "./project-ui.js";
import { createConstellation } from "./expertise-constellation.js";
import { renderWorkflow } from "./expertise-workflow.js";
import { svgNode } from "./project-diagram.js";

const projectsById = new Map(projects.map((project) => [project.id, project]));
const technologyById = new Map(technologies.map((technology) => [technology.id, technology]));

export function renderExpertise(container) {
  const explorer = element("div", "expertise-explorer");
  const constellation = element("figure", "constellation");
  const constellationCaption = element("figcaption", "constellation-caption");
  constellationCaption.append(element("span", "", "Select a cluster, then a technology."),
    element("span", "constellation-legend", "Applied in projects"));

  const mobile = element("div", "expertise-mobile");
  const label = element("label", "eyebrow", "Technology category");
  label.htmlFor = "technology-category";
  const select = element("select", "expertise-select");
  select.id = label.htmlFor;
  for (const category of categories) select.append(new Option(category.name, category.id));
  const mobileList = element("div", "expertise-mobile-list");
  mobileList.setAttribute("role", "group");
  mobileList.setAttribute("aria-label", "Technologies in this category");
  mobile.append(label, select, mobileList);

  const panel = element("section", "technology-panel");
  panel.id = "technology-details";
  panel.setAttribute("aria-labelledby", "technology-title");
  const categoryLabel = element("p", "eyebrow technology-category");
  const title = element("h3", "technology-title");
  title.id = "technology-title";
  title.tabIndex = -1;
  const classification = element("p", "technology-classification");
  const purpose = element("p", "technology-purpose");
  const evidence = element("div", "technology-evidence");
  const trail = element("div", "technology-trail");
  const announcement = element("span", "expertise-announcement");
  announcement.setAttribute("role", "status");
  panel.append(categoryLabel, title, classification, purpose, evidence, trail);

  const mobileQuery = matchMedia("(max-width: 59.999rem)");
  const graph = createConstellation(categories, chooseCategory, chooseTechnology);
  constellation.append(graph.svg, constellationCaption);
  explorer.append(constellation, mobile, panel, announcement);

  let categoryId = categories[0].id;
  let technologyId = "java";
  let expanded = !mobileQuery.matches;
  let visibleMobileCategory = "";
  select.addEventListener("change", () => chooseCategory(select.value));
  mobileQuery.addEventListener("change", update);

  function chooseCategory(id) {
    if (categoryId !== id) technologyId = technologies.find((technology) => technology.categoryId === id).id;
    categoryId = id;
    expanded = true;
    update();
  }

  function chooseTechnology(id) {
    if (!technologyById.has(id)) return false;
    technologyId = id;
    categoryId = technologyById.get(id).categoryId;
    expanded = true;
    update();
    return true;
  }

  function updateMobile(members) {
    select.value = categoryId;
    if (visibleMobileCategory !== categoryId) {
      visibleMobileCategory = categoryId;
      mobileList.replaceChildren(...members.map((member) => {
        const button = element("button", "expertise-choice");
        button.type = "button";
        button.dataset.technology = member.id;
        button.setAttribute("aria-controls", panel.id);
        const dot = element("span", member.evidence.length ? "applied-mark" : "foundation-mark");
        dot.setAttribute("aria-hidden", "true");
        const icon = svgNode("svg", { viewBox: "0 0 20 20", class: "expertise-family-icon", "aria-hidden": "true" });
        const family = categories.find((entry) => entry.id === member.categoryId);
        icon.append(svgNode("path", { d: family.icon }));
        button.append(icon, element("span", "", member.name), dot);
        button.addEventListener("click", () => {
          if (member.id === technologyId && expanded) {
            expanded = false;
            update();
          } else {
            chooseTechnology(member.id);
          }
        });
        return button;
      }));
    }
    for (const button of mobileList.children) {
      button.setAttribute("aria-expanded", String(expanded && button.dataset.technology === technologyId));
    }
  }

  function update() {
    const category = categories.find((entry) => entry.id === categoryId);
    const technology = technologyById.get(technologyId);
    const members = technologies.filter((entry) => entry.categoryId === categoryId);
    const connection = connections.find(({ technologyIds }) => technologyIds.includes(technologyId));
    const relatedIds = new Set(connection?.technologyIds);
    const relatedCategories = new Set([...relatedIds].map((id) => technologyById.get(id).categoryId));
    constellation.hidden = mobileQuery.matches;
    mobile.hidden = !mobileQuery.matches;
    panel.hidden = mobileQuery.matches && !expanded;
    if (mobileQuery.matches) updateMobile(members);
    else graph.update(categoryId, members, technologyId, relatedIds, relatedCategories);

    if (title.textContent === technology.name) return;
    categoryLabel.textContent = category.name;
    title.textContent = technology.name;
    purpose.textContent = technology.purpose;
    classification.textContent = technology.classification;
    classification.classList.toggle("is-applied", technology.evidence.length > 0);
    showEvidence(evidence, technology.evidence);
    showTrail(trail, connection, technologyId, chooseTechnology);
    announcement.textContent = technology.name + ". " + technology.classification + ".";
  }

  update();
  container.append(explorer, renderWorkflow(), renderHighlights());
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => constellation.classList.toggle("in-view", entry.isIntersecting))
      .observe(constellation);
  }
  return chooseTechnology;
}

function projectLink(project) {
  const link = element("a", "", project.name);
  link.href = projectHref(project);
  return link;
}

function showEvidence(container, records) {
  const heading = element("h4", "eyebrow", records.length ? "Verified projects · " + records.length : "Verified projects");
  container.replaceChildren(heading);
  if (!records.length) {
    container.append(element("p", "technology-empty", "No verified project association in the current portfolio."));
    return;
  }
  const list = element("ul", "technology-projects");
  list.setAttribute("aria-label", "Verified projects and evidence");
  for (const record of records) {
    const project = projectsById.get(record.projectId);
    const row = element("li");
    const source = element("a", "technology-source", "↗");
    source.href = project.source + "/" + record.sourcePath;
    source.rel = "noopener noreferrer";
    source.target = "_blank";
    source.title = record.description;
    source.setAttribute("aria-label", project.name + " source evidence. " + record.description + " (opens in a new tab)");
    row.append(projectLink(project), source);
    list.append(row);
  }
  container.append(list);
}

function showTrail(container, connection, selectedId, chooseTechnology) {
  container.hidden = !connection;
  container.replaceChildren();
  if (!connection) return;
  const project = projectsById.get(connection.projectId);
  const heading = element("h4", "eyebrow", "Connected in " + project.name);
  const list = element("ol", "technology-trail-list");
  for (const id of connection.technologyIds) {
    const tech = technologyById.get(id);
    const row = element("li");
    if (id === selectedId) {
      const current = element("span", "trail-active", tech.shortName ?? tech.name);
      current.setAttribute("aria-current", "true");
      row.append(current);
    } else {
      const button = element("button", "", tech.shortName ?? tech.name);
      button.type = "button";
      button.addEventListener("click", () => {
        chooseTechnology(id);
        document.getElementById("technology-title").focus({ preventScroll: true });
      });
      row.append(button);
    }
    list.append(row);
  }
  container.append(heading, list);
}

function renderHighlights() {
  const section = element("section", "engineering-highlights");
  section.setAttribute("aria-labelledby", "engineering-highlights-title");
  const header = element("div", "section-heading");
  header.dataset.reveal = "text";
  const heading = element("h3", "expertise-subtitle", "Engineering in practice");
  heading.id = "engineering-highlights-title";
  header.append(heading);
  const list = element("dl", "engineering-list");
  for (const [concept, description, projectId] of engineeringHighlights) {
    const row = element("div", "engineering-row");
    const detail = element("dd");
    detail.append(element("p", "", description), projectLink(projectsById.get(projectId)));
    row.append(element("dt", "", concept), detail);
    list.append(row);
  }
  section.append(header, list);
  return section;
}

