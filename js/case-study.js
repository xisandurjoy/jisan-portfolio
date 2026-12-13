import { initCommandPalette } from "./command-palette.js";
import { initContact } from "./contact.js";
import { projects } from "./project-data.js";
import { element, projectActions, projectPreview, technologyList } from "./project-ui.js";
import { renderArchitecture } from "./project-diagram.js";
import { renderDemo } from "./project-demos.js";

const projectId = new URLSearchParams(location.search).get("project");
const current = projects.find((project) => project.id === projectId && project.study);
const main = document.querySelector("[data-case-study]");

function block(title, ...content) {
  const section = element("section", "case-block");
  section.append(element("h2", "", title), ...content);
  return section;
}

function copy(title, body) {
  const item = element("div", "case-copy");
  item.append(element("h3", "", title), element("p", "", body));
  return item;
}

function showCase(project) {
  const study = project.study;
  document.title = project.name + " · Case study | Md Jisan Ahmed";
  for (const selector of ['[property="og:title"]', '[name="twitter:title"]']) {
    document.querySelector("meta" + selector).content = document.title;
  }
  for (const selector of ['[name="description"]', '[property="og:description"]', '[name="twitter:description"]']) {
    document.querySelector("meta" + selector).content = project.description;
  }
  main.classList.add("theme-" + project.id);
  const header = element("header", "case-header");
  header.append(element("p", "eyebrow featured-category", project.category),
    element("h1", "case-title", project.name),
    element("p", "featured-description", project.description),
    projectActions(project, { includeCase: false }));
  if (project.live) {
    header.append(element("p", "project-demo-note", project.liveNote ?? "Render-hosted demos may take a moment to start."));
  }

  const overview = element("div", "case-grid");
  overview.append(copy("Problem", study.problem), copy("Solution", study.solution));
  const implementation = element("div", "case-grid");
  const features = element("div", "case-copy");
  const list = element("ul");
  study.features.forEach((feature) => list.append(element("li", "", feature)));
  features.append(element("h3", "", "Verified features"), list);
  const stack = element("div", "case-copy");
  stack.append(element("h3", "", "Technology stack"), technologyList(project.technologies));
  implementation.append(features, stack);

  const technical = element("div", "case-grid");
  technical.append(copy("Data and interfaces", study.design));
  if (study.challenge) technical.append(copy("Implementation challenge", study.challenge));
  const technicalBlock = block(study.architecture ? "System architecture" : "Application design", technical);
  if (study.architecture) technicalBlock.append(renderArchitecture(project));

  const bottom = element("div", "case-links-bottom");
  const returnLink = element("a", "text-link", "← All projects");
  returnLink.href = "index.html#all-projects";
  bottom.append(returnLink);

  main.append(header, block("Overview", overview), block("Implementation", implementation), technicalBlock);
  if (study.demo) {
    const note = element("p", "project-demo-note", "Portfolio demonstration · Runs locally using sample data.");
    main.append(block("Try the workflow", note, renderDemo(study.demo)));
  }
  if (project.media?.length || project.art) {
    const media = element("div", "case-media-grid");
    if (project.media?.length) {
      for (const shot of project.media) {
        const preview = projectPreview(project, shot);
        if (shot.height > shot.width) preview.classList.add("is-mobile");
        media.append(preview);
      }
    } else {
      media.append(projectPreview(project));
    }
    main.append(block(project.media?.length ? "Screenshots" : "Project illustration", media));
  }
  const limitations = element("div", "case-copy");
  limitations.append(element("p", "", study.limitations));
  main.append(block("Known limitations", limitations), bottom);
}

if (current) {
  showCase(current);
} else {
  const header = element("header", "case-header");
  const link = element("a", "text-link", "Browse the project collection");
  link.href = "index.html#all-projects";
  header.append(element("h1", "case-title", "Case study unavailable"), link);
  main.append(header);
}
initContact();
initCommandPalette(false);
