export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function projectHref(project) {
  return project.study ? "case-study.html?project=" + project.id : "#" + project.id;
}

export function projectActions(project, { includeCase = true } = {}) {
  const actions = element("div", "project-actions");
  if (includeCase && project.study) {
    actions.append(action("Case Study", projectHref(project), true));
  }
  if (project.live) actions.append(action("Live Demo", project.live, !includeCase, true));
  actions.append(action("GitHub", project.source, false, true));
  return actions;
}

function action(label, href, primary, external = false) {
  const link = element("a", "button " + (primary ? "button-primary" : "button-outline"));
  link.href = href;
  link.dataset.magnetic = "";
  const content = element("span", "button-content", label);
  content.append(element("span", "project-action-arrow", external ? "↗" : "→"));
  content.lastChild.setAttribute("aria-hidden", "true");
  link.append(content);
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", label + " (opens in a new tab)");
  }
  return link;
}

export function technologyList(items) {
  const list = element("ul", "tech-list project-technologies");
  list.setAttribute("aria-label", "Technologies");
  items.forEach((item) => list.append(element("li", "", item)));
  return list;
}

export function projectPreview(project, media = project.media?.[0]) {
  const figure = element("figure", "project-preview");
  const frame = element("div", "project-preview-frame");
  const fallback = element("div", "project-art project-art--" + project.id);
  if (project.art) fallback.style.backgroundImage = 'url("' + project.art + '")';
  const caption = element("figcaption", "eyebrow preview-caption");
  if (media) {
    const image = element("img");
    image.width = media.width;
    image.height = media.height;
    image.loading = "lazy";
    image.decoding = "async";
    image.alt = media.alt;
    function fallbackToIllustration() {
      image.remove();
      caption.textContent = "Project illustration";
      figure.classList.remove("has-screenshot");
    }
    image.addEventListener("error", fallbackToIllustration, { once: true });
    image.src = media.src;
    frame.append(image);
    figure.classList.add("has-screenshot");
    caption.textContent = media.caption;
  } else {
    caption.textContent = "Project illustration";
  }

  frame.prepend(fallback);
  figure.append(frame, caption);
  return figure;
}

