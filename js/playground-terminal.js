import { profile, education, leadership } from "./data.js";
import { projects } from "./project-data.js";
import { categories, technologies } from "./expertise-data.js";
import { projectHref } from "./project-ui.js";
import { element, button } from "./playground-ui.js";

const commands = ["help", "about", "skills", "projects", "education", "achievements", "github", "linkedin", "contact", "clear"];

export function mount(body) {
  const output = element("div", "terminal-output");
  output.setAttribute("role", "log");
  output.setAttribute("aria-label", "Terminal output");
  output.tabIndex = 0;
  const form = element("form", "terminal-form");
  const label = element("label", "", "Command");
  const input = element("input");
  input.id = "play-terminal-command";
  label.htmlFor = input.id;
  input.autocomplete = "off";
  input.autocapitalize = "off";
  input.spellcheck = false;
  input.maxLength = 80;
  input.setAttribute("aria-describedby", "play-terminal-help");
  const submit = element("button", "play-button play-primary", "Run");
  submit.type = "submit";
  form.append(label, input, submit);

  const hints = element("p", "play-explanation", "Up and Down recall commands. Tab completes a unique hint.");
  hints.id = "play-terminal-help";
  const shortcuts = element("div", "terminal-shortcuts");
  shortcuts.setAttribute("role", "group");
  shortcuts.setAttribute("aria-label", "Command shortcuts");
  for (const command of commands) shortcuts.append(button(command, () => execute(command)));
  body.append(output, form, hints, shortcuts);
  const history = [];
  let historyIndex = 0;
  let draft = "";

  function line(text) {
    output.append(element("p", "", text));
  }

  function link(text, href) {
    const row = element("p");
    const anchor = element("a", "", text);
    anchor.href = href;
    if (href.startsWith("https:")) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    row.append(anchor);
    output.append(row);
  }

  const handlers = new Map([
    ["help", () => line(commands.join(" · "))],
    ["about", () => {
      line(profile.name + " · " + profile.location);
      line(profile.about);
      link("Read about Jisan", "#about");
    }],
    ["skills", () => {
      line(technologies.length + " technologies across " + categories.length + " categories.");
      link("Open expertise", "#skills");
    }],
    ["projects", () => {
      for (const project of projects) link(project.name, projectHref(project));
    }],
    ["education", () => {
      line(education.university + " · " + education.degree + " · " + education.admitted + "–" + education.expectedGraduation + " (expected) · " + education.semester);
      link("Open education", "#education");
    }],
    ["achievements", () => {
      for (const entry of leadership) line(entry.title + " · " + (entry.achievement ? entry.achievement + " · " : "") + entry.role);
      link("Open leadership and athletics", "#leadership");
    }],
    ["github", () => link("Open GitHub", profile.contact.github)],
    ["linkedin", () => link("Open LinkedIn", profile.contact.linkedin)],
    ["contact", () => {
      link(profile.contact.email, "mailto:" + profile.contact.email);
      link("Contact on WhatsApp", profile.contact.whatsapp);
      link("Open contact", "#contact");
    }],
    ["clear", () => output.replaceChildren()],
  ]);

  function execute(raw) {
    const value = raw.trim().toLowerCase();
    if (!value) return;
    if (history.at(-1) !== value) {
      history.push(value);
      if (history.length > 60) history.shift();
    }
    historyIndex = history.length;
    input.value = draft = "";
    line("› " + value);
    const handler = handlers.get(value);
    if (handler) handler();
    else line("Unknown command. Run help to see the available commands.");
    while (output.childElementCount > 100) output.firstElementChild.remove();
    output.scrollTop = output.scrollHeight;
  }

  form.addEventListener("submit", (event) => { event.preventDefault(); execute(input.value); });
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (!history.length) return;
      event.preventDefault();
      if (historyIndex === history.length) draft = input.value;
      historyIndex = Math.max(0, Math.min(history.length, historyIndex + (event.key === "ArrowUp" ? -1 : 1)));
      input.value = history[historyIndex] ?? draft;
    } else if (event.key === "Tab" && !event.shiftKey && input.value) {
      const prefix = input.value.trim().toLowerCase();
      const matching = prefix ? commands.filter((command) => command.startsWith(prefix)) : [];
      if (matching.length === 1 && matching[0] !== prefix) {
        event.preventDefault();
        input.value = matching[0];
      }
    }
  });
  line("Portfolio terminal. Type help or choose a command below.");
}

