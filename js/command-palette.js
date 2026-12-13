import { profile } from "./data.js";
import { projects } from "./project-data.js";
import { categories, technologies } from "./expertise-data.js";
import { element, projectHref } from "./project-ui.js";

const sectionEntries = [
  ["Home", "home", "hero introduction"],
  ["About", "about", "profile biography"],
  ["Projects", "projects", "work portfolio case studies"],
  ["Technical expertise", "skills", "skills technologies"],
  ["Education", "education", "university degree"],
  ["Beyond the Code", "leadership", "football athletics achievements sports"],
  ["The Playground", "playground", "experiments lab"],
  ["Contact", "contact", "email phone whatsapp"],
];
const exhibits = [
  ["Sorting visualizer", "sorting", "bubble selection insertion merge quick"],
  ["Pathfinding", "pathfinding", "BFS Dijkstra A* maze"],
  ["Particle field", "particles", "physics canvas"],
  ["Developer terminal", "terminal", "commands console"],
];

function searchable(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function initCommandPalette(homePage) {
  const jump = (id) => (homePage ? "" : "index.html") + "#" + id;
  const categoryNames = new Map(categories.map(({ id, name }) => [id, name]));
  const actions = [
    { label: "GitHub", type: "Profile", href: profile.contact.github, external: true },
    { label: "LinkedIn", type: "Profile", href: profile.contact.linkedin, external: true },
    ...(profile.resume.available ? [
      { label: "Download CV", type: "Résumé", href: profile.resume.path, download: true, keywords: "resume PDF" },
      { label: "View Résumé", type: "Résumé", href: profile.resume.path, external: true, keywords: "resume CV PDF" },
    ] : [{ label: "Résumé", type: "Contact", href: jump("resume"), keywords: "resume CV" }]),
  ];
  const catalog = [
    ...sectionEntries.map(([label,id,keywords]) => ({ label, type: "Section", href: jump(id), keywords })),
    ...actions,
    ...exhibits.map(([label,id,keywords]) => ({ label, type: "Experiment", href: jump("experiment-" + id), keywords })),
    ...projects.map((project) => ({ label: project.name, type: "Project", href: project.study ? projectHref(project) : jump(project.id), keywords: project.category })),
    ...technologies.map((tech) => ({ label: tech.name, type: "Technology", href: jump("technology-" + tech.id), keywords: categoryNames.get(tech.categoryId) + " " + (tech.shortName ?? "") })),
  ].map((item) => ({ ...item, words: searchable([item.label, item.type, item.keywords ?? ""].join(" ")) }));

  const dialog = element("dialog", "command-palette");
  dialog.id = "command-palette";
  dialog.setAttribute("aria-labelledby", "command-title");
  const heading = element("div", "command-heading");
  const title = element("h2", "", "Search portfolio");
  title.id = "command-title";
  const closeButton = element("button", "play-button", "Close");
  closeButton.type = "button";
  heading.append(title, closeButton);
  const input = element("input", "command-input");
  input.type = "search";
  input.placeholder = "Try Java, FootballVerse, or contact";
  input.autocomplete = "off";
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-label", "Search projects, technologies and sections");
  input.setAttribute("aria-controls", "command-results");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  const results = element("ul", "command-results");
  results.id = "command-results";
  results.setAttribute("role", "listbox");
  results.setAttribute("aria-label", "Search results");
  const summary = element("p", "command-status");
  summary.setAttribute("role", "status");
  dialog.append(heading, input, results, summary);
  document.body.append(dialog);

  const triggers = [...document.querySelectorAll("[data-command-open]")];
  let previous;
  let filtered = [];
  let active = 0;

  function show() {
    if (dialog.open) { input.focus(); return; }
    previous = document.activeElement;
    dialog.show();
    triggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "true"));
    input.value = "";
    render();
    input.focus({ preventScroll: true });
  }

  function dismiss(restore = true) {
    if (!dialog.open) return;
    dialog.close();
    input.setAttribute("aria-expanded", "false");
    triggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    if (restore && previous instanceof HTMLElement && previous !== document.body) previous.focus({ preventScroll: true });
  }

  function activate(index, scroll = false) {
    active = index;
    [...results.children].forEach((row, i) => row.setAttribute("aria-selected", String(index === i)));
    if (!filtered.length) {
      input.removeAttribute("aria-activedescendant");
      return;
    }
    const selected = results.children[active];
    input.setAttribute("aria-activedescendant", selected.id);
    if (scroll) selected.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  function render() {
    const query = searchable(input.value.trim());
    const words = query.split(/\s+/).filter(Boolean);
    const matching = catalog.filter((item) => words.every((word) => item.words.includes(word)));
    if (query) {
      const rank = (item) => {
        const name = searchable(item.label);
        return name === query ? 0 : name.startsWith(query) ? 1 : name.includes(query) ? 2 : 3;
      };
      matching.sort((a, b) => rank(a) - rank(b));
    }
    filtered = matching.slice(0, query ? 12 : 10);
    results.replaceChildren(...filtered.map((item, index) => {
      const row = element("li", "command-result");
      row.id = "command-result-" + index;
      row.setAttribute("role", "option");
      row.append(element("span", "", item.label), element("span", "command-type", item.type));
      row.addEventListener("pointermove", () => { if (active !== index) activate(index); });
      row.addEventListener("click", () => go(item));
      return row;
    }));
    results.scrollTop = 0;
    input.setAttribute("aria-expanded", String(filtered.length > 0));
    summary.textContent = query ?
      (matching.length > filtered.length ? "Showing " + filtered.length + " of " + matching.length + " matches." :
        matching.length ? matching.length + (matching.length === 1 ? " match." : " matches.") : "No matches. Try a project or technology name.") :
      "Use ↑ and ↓ to choose, Enter to open, or Escape to close.";
    activate(0);
  }

  function go(item) {
    dismiss(true);
    if (item.download) {
      const link = element("a");
      link.href = item.href;
      link.download = item.href.split("/").at(-1);
      document.body.append(link);
      link.click();
      link.remove();
    } else if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else if (item.href.startsWith("#") && location.hash === item.href) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      location.assign(item.href);
    }
  }

  triggers.forEach((trigger) => {
    trigger.disabled = false;
    trigger.setAttribute("aria-controls", dialog.id);
    trigger.setAttribute("aria-expanded", "false");
    trigger.addEventListener("click", show);
  });
  closeButton.addEventListener("click", () => dismiss());
  input.addEventListener("input", render);
  input.addEventListener("keydown", (event) => {
    if (event.isComposing || !filtered.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      activate((active + (event.key === "ArrowDown" ? 1 : -1) + filtered.length) % filtered.length, true);
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(filtered[active]);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.open) dismiss();
      else show();
    } else if (dialog.open && event.key === "Escape") {
      event.preventDefault();
      dismiss();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (dialog.open && !dialog.contains(event.target) && !event.target.closest("[data-command-open]")) dismiss(false);
  });
  document.addEventListener("focusin", (event) => {
    if (dialog.open && !dialog.contains(event.target) && !event.target.closest("[data-command-open]")) dismiss(false);
  });
}

