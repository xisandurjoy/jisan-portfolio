import { reducedMotion } from "./animations.js";
import { element } from "./project-ui.js";

const sample = { id: 1, name: "USB-C adapter", inStock: true };
const snippets = {
  HTML: '<button id="load">Check availability</button>\n<output id="result"></output>',
  JavaScript: 'const response = await fetch("/api/workbench/tools/1");\nif (!response.ok) throw new Error("Request failed");\nconst tool = await response.json();\nresult.textContent = tool.name + ": " +\n  (tool.inStock ? "In stock" : "Unavailable");',
  Java: '@GetMapping("/api/workbench/tools/{id}")\nToolDto findTool(@PathVariable long id) {\n    return toolService.findById(id);\n}',
  JSON: JSON.stringify(sample, null, 2),
};
const stages = [
  ["User interface", "The visitor asks to check availability using a control in the browser.", "HTML"],
  ["HTTP request", "The browser would send a GET request for one resource by ID.", "JavaScript"],
  ["Backend", "A Java controller matches the GET route and hands the ID to the service.", "Java"],
  ["Business logic", "The service looks up the tool and prepares the fields the client can display.", "Java"],
  ["Database", "The lookup reads the sample record. This demonstration uses an object already stored in the page.", "Java"],
  ["Response", "The backend would return HTTP 200 with JSON in the response body.", "JSON"],
  ["Updated interface", "The browser reads the response and updates the availability text next to the button.", "JavaScript"],
];
const stepDuration = 350;

export function renderWorkflow() {
  const section = element("section", "expertise-workflow");
  section.dataset.workflow = "";
  section.setAttribute("aria-labelledby", "expertise-workflow-title");
  const heading = element("div", "workflow-heading");
  const intro = element("div", "section-heading");
  intro.dataset.reveal = "text";
  const title = element("h3", "expertise-subtitle", "Follow a request");
  title.id = "expertise-workflow-title";
  intro.append(title, element("p", "workflow-note", "Educational simulation · Sample data stays in this page."));
  const run = element("button", "button button-primary workflow-run", "Run Request");
  run.type = "button";
  run.setAttribute("aria-disabled", "false");
  heading.append(intro, run);

  const list = element("ol", "workflow-stages");
  list.setAttribute("aria-label", "Request stages");
  const lane = element("div", "workflow-lane");
  const packet = element("span", "workflow-packet");
  packet.hidden = true;
  packet.setAttribute("aria-hidden", "true");
  lane.append(list, packet);

  const inspector = element("div", "workflow-inspector");
  const stageTitle = element("h4", "workflow-stage-title");
  const stageDescription = element("p", "workflow-stage-description");
  const outcome = element("p", "workflow-interface");
  const interfaceResult = element("strong");
  outcome.append(element("span", "eyebrow", "Demo interface"), interfaceResult);
  const progress = element("p", "workflow-status", "Ready to run.");
  progress.setAttribute("role", "status");
  inspector.append(stageTitle, stageDescription, outcome, progress);

  const codePanel = element("div", "workflow-code");
  const languageControls = element("div", "workflow-code-controls");
  languageControls.setAttribute("role", "group");
  languageControls.setAttribute("aria-label", "Illustrative code examples");
  const code = element("code");
  const pre = element("pre");
  pre.append(code);
  codePanel.append(languageControls, pre);

  const body = element("div", "workflow-body");
  body.append(inspector, codePanel);
  section.append(heading, lane, body);

  let running = false;
  let visible = true;
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let activeStage = -1;
  let follow = true;
  let route = [];

  const stageButtons = stages.map(([label], index) => {
    const row = element("li");
    const button = element("button", "workflow-step");
    button.type = "button";
    button.append(element("span", "workflow-step-number", String(index + 1).padStart(2, "0")), element("span", "", label));
    button.addEventListener("click", () => {
      follow = false;
      inspectStage(index);
    });
    row.append(button);
    list.append(row);
    return button;
  });

  const codeButtons = Object.keys(snippets).map((language) => {
    const button = element("button", "workflow-code-button", language);
    button.type = "button";
    button.addEventListener("click", () => {
      follow = false;
      showCode(language);
    });
    languageControls.append(button);
    return button;
  });

  function showCode(language) {
    for (const button of codeButtons) button.setAttribute("aria-pressed", String(button.textContent === language));
    code.textContent = snippets[language];
  }

  function inspectStage(index) {
    stageButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    const [label, description, language] = stages[index];
    stageTitle.textContent = label;
    stageDescription.textContent = description;
    showCode(language);
  }

  function advance(index) {
    if (activeStage === index) return;
    activeStage = index;
    stageButtons.forEach((button, i) => {
      button.classList.toggle("is-current", i === index);
      button.classList.toggle("is-complete", i < index);
    });
    if (follow) inspectStage(index);
    progress.textContent = index === 5 ? "HTTP 200 · JSON response received." : stages[index][0] + " in progress.";
  }

  function measureRoute() {
    const origin = lane.getBoundingClientRect();
    route = stageButtons.map((button) => {
      const rect = button.getBoundingClientRect();
      return { x: rect.left + rect.width / 2 - origin.left, y: rect.top + 9 - origin.top };
    });
  }

  function placePacket(from, to, fraction) {
    const first = route[from];
    const next = route[to];
    const x = first.x + (next.x - first.x) * fraction;
    const y = first.y + (next.y - first.y) * fraction;
    packet.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function finish() {
    running = false;
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    advance(stages.length - 1);
    if (follow) showCode("JSON");
    packet.hidden = true;
    run.setAttribute("aria-disabled", "false");
    interfaceResult.textContent = sample.name + (sample.inStock ? " · In stock" : " · Unavailable");
    progress.textContent = "Request complete · HTTP 200.";
  }

  function tick(now) {
    frame = 0;
    if (previous) elapsed += Math.min(now - previous, 64);
    previous = now;
    const position = elapsed / stepDuration;
    const stage = Math.floor(position);
    if (stage >= stages.length - 1) {
      finish();
      return;
    }
    advance(stage);
    placePacket(stage, stage + 1, position - stage);
    syncLoop();
  }

  function syncLoop() {
    if (running && visible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
  }

  run.addEventListener("click", () => {
    if (running) return;
    running = true;
    elapsed = 0;
    activeStage = -1;
    follow = true;
    run.setAttribute("aria-disabled", "true");
    interfaceResult.textContent = "Checking availability…";
    advance(0);
    if (reducedMotion.matches) {
      finish();
    } else {
      packet.hidden = false;
      measureRoute();
      placePacket(0, 0, 0);
      syncLoop();
    }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncLoop();
    }).observe(section);
  }
  addEventListener("resize", () => { if (running) measureRoute(); });
  document.addEventListener("visibilitychange", syncLoop);
  reducedMotion.addEventListener("change", () => {
    if (running && reducedMotion.matches) finish();
  });

  interfaceResult.textContent = "Waiting for a request.";
  inspectStage(0);
  return section;
}

