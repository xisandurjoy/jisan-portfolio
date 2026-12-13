import { projectCategories, projects } from "./project-data.js";
import { element, projectActions, projectPreview, technologyList } from "./project-ui.js";
import { finePointer, reducedMotion } from "./animations.js";

export function renderProjects(container) {
  const grid = element("div", "featured-grid");
  grid.append(...projects.filter((project) => project.featured).map(createFeaturedProject));
  const { section, revealProject } = createCollection(projects);
  container.replaceChildren(grid, section);
  return revealProject;
}

function createFeaturedProject(project) {
  const article = element("article", "featured-project");
  article.id = "featured-" + project.id;
  article.setAttribute("aria-labelledby", article.id + "-title");
  article.dataset.reveal = "project";

  const copy = element("div", "featured-copy");
  const title = element("h3", "featured-name", project.name);
  title.id = article.id + "-title";
  copy.append(element("p", "featured-category", project.category), title,
    element("p", "featured-description", project.description),
    technologyList(project.technologies.slice(0, 5)), projectActions(project));

  const preview = projectPreview(project);
  preview.addEventListener("pointermove", (event) => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== "mouse") return;
    const rect = preview.getBoundingClientRect();
    preview.style.setProperty("--tilt-x", ((.5 - (event.clientY - rect.top) / rect.height) * 3) + "deg");
    preview.style.setProperty("--tilt-y", (((event.clientX - rect.left) / rect.width - .5) * 4) + "deg");
  }, { passive: true });
  preview.addEventListener("pointerleave", () => {
    preview.style.removeProperty("--tilt-x");
    preview.style.removeProperty("--tilt-y");
  });
  article.append(preview, copy);
  return article;
}


function createCollection(collection) {
  const section = element("section", "project-collection");
  section.id = "all-projects";
  section.setAttribute("aria-labelledby", "all-projects-title");
  const title = element("h3", "collection-title", "All projects");
  title.id = "all-projects-title";
  const controls = element("div", "project-filters");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Filter the project collection");
  const status = element("p", "project-filter-status");
  status.setAttribute("role", "status");
  const list = element("div", "project-list");
  const rows = collection.map(createProject);
  list.append(...rows);

  const buttons = projectCategories.map(([key, label]) => {
    const button = element("button", "project-filter", label);
    button.type = "button";
    button.addEventListener("click", () => filter(key));
    return button;
  });

  function filter(key) {
    let count = 0;
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(projectCategories[index][0] === key)));
    rows.forEach((row, index) => {
      const visible = key === "all" || collection[index].filters.includes(key);
      if (visible) count++;
      if (visible && row.hidden && !reducedMotion.matches) {
        row.animate([{ opacity: .35, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], {
          duration: 220, easing: "ease-out",
        });
      }
      row.hidden = !visible;
    });
    status.textContent = count ? (count + (count === 1 ? " project" : " projects")) : "No additional projects in this category.";
  }

  controls.append(...buttons);
  section.append(title, controls, status, list);
  filter("all");
  return { section, revealProject(id) {
    const row = rows.find((item) => item.id === id);
    if (!row) return null;
    if (row.hidden) filter("all");
    row.open = true;
    return row.querySelector("summary");
  } };
}

function createProject(project) {
  const details = element("details", "project");
  details.id = project.id;
  const summary = element("summary");
  const heading = element("span");
  heading.append(element("span", "project-name", project.name), element("span", "project-category", project.category));
  const toggle = element("span", "project-toggle");
  toggle.setAttribute("aria-hidden", "true");
  summary.append(heading, toggle);

  const content = element("div", "project-content");
  content.append(element("p", "", project.description), technologyList(project.technologies), projectActions(project));
  if (project.liveNote) content.append(element("p", "project-demo-note", project.liveNote));
  if (project.media?.length) content.append(projectPreview(project));
  details.append(summary, content);
  return details;
}

