import { education, footballPositions, leadership } from "./data.js";
import { finePointer, reducedMotion } from "./animations.js";
import { element } from "./project-ui.js";
import { svgNode } from "./project-diagram.js";

export function renderEducation(container) {
  const summary = element("div", "academic-summary");
  summary.dataset.reveal = "text";
  summary.append(element("h3", "academic-university", education.university),
    element("p", "academic-degree", education.degree));

  const timeline = element("ol", "academic-timeline");
  timeline.setAttribute("aria-label", "Academic milestones");
  const milestones = [
    ["Admission", education.admitted],
    ["Current semester", education.semester],
    ["Expected graduation", education.expectedGraduation],
  ];
  for (const [label, value] of milestones) {
    const item = element("li", "academic-milestone");
    const marker = element(typeof value === "number" ? "time" : "span", "academic-milestone-value", String(value));
    if (typeof value === "number") marker.dateTime = String(value);
    item.append(marker, element("span", "academic-milestone-label", label));
    timeline.append(item);
  }

  const period = element("p", "eyebrow academic-period", education.admitted + "–" + education.expectedGraduation + " (Expected)");
  summary.append(period);
  container.replaceChildren(summary, timeline);
  observeMotion(timeline);
}

export function renderAthletics(container) {
  const layout = element("div", "athletics-layout");
  const achievement = element("div", "athletics-record");
  const championships = leadership.filter((entry) => entry.achievement === "Champion");
  const counters = element("dl", "athletics-counters");
  counters.append(counter("Championships", championships.length),
    counter("Title-winning captaincies", championships.filter((entry) => entry.captaincy).length));
  achievement.append(counters, buildLeadershipTimeline());
  layout.append(buildPitch(), achievement);
  container.replaceChildren(layout);
  observeMotion(counters);
}

function observeMotion(element) {
  if (!("IntersectionObserver" in window)) return;
  new IntersectionObserver(([entry]) => {
    element.classList.toggle("in-view", entry.isIntersecting);
    if (entry.isIntersecting) element.classList.add("has-entered");
  }).observe(element);
}

function counter(label, value) {
  const entry = element("div", "athletics-count");
  const term = element("dt", "athletics-count-label", label);
  const number = element("dd", "athletics-count-value");
  const track = element("span", "athletics-count-track");
  track.setAttribute("aria-hidden", "true");
  track.style.setProperty("--counter-travel", "-" + value + "em");
  for (let step = 0; step <= value; step++) {
    track.append(element("span", "", String(step).padStart(2, "0")));
  }
  number.append(track, element("span", "journey-sr-only", String(value)));
  entry.append(term, number);
  return entry;
}

function buildLeadershipTimeline() {
  const timeline = element("div", "leadership-timeline");
  const tabs = element("div", "leadership-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Leadership timeline");
  const stage = element("div", "leadership-stage");
  const buttons = [];
  const panels = [];
  let selected = 0;

  for (const [index, entry] of leadership.entries()) {
    const button = element("button", "leadership-tab", entry.label);
    button.type = "button";
    button.id = "leadership-tab-" + entry.id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "leadership-panel-" + entry.id);
    button.addEventListener("click", () => select(index));
    tabs.append(button);
    buttons.push(button);

    const panel = element("article", "leadership-panel");
    panel.id = "leadership-panel-" + entry.id;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", button.id);
    const copy = element("div", "leadership-panel-copy");
    if (entry.achievement) {
      panel.classList.add("championship-panel");
      copy.append(element("p", "eyebrow championship-status", entry.achievement + " · " + entry.season));
    }
    const title = element("h3", "leadership-panel-title");
    title.append(element("span", "", entry.title));
    copy.append(title, element("p", "leadership-role", entry.role));
    if (entry.positions) {
      const positions = footballPositions.filter((position) => entry.positions.includes(position.id));
      copy.append(element("p", "leadership-detail", positions.map(({ title, abbreviation }) => title + " (" + abbreviation + ")").join(" · ")));
    }
    if (entry.detail) copy.append(element("p", "leadership-detail", entry.detail));
    if (entry.terms) {
      const terms = element("ul", "leadership-terms");
      for (const term of entry.terms) terms.append(element("li", "", term));
      copy.append(terms);
    }
    panel.append(copy);
    if (entry.achievement) panel.append(trophy(entry.id === "inter-department"));
    stage.append(panel);
    panels.push(panel);
  }

  function select(index) {
    selected = index;
    buttons.forEach((button, i) => {
      const active = i === index;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
      panels[i].inert = !active;
      panels[i].tabIndex = active ? 0 : -1;
      panels[i].classList.toggle("is-active", active);
    });
  }

  tabs.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (selected + 1) % buttons.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (selected + buttons.length - 1) % buttons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = buttons.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    buttons[next].focus();
  });

  select(0);
  timeline.append(tabs, stage);
  return timeline;
}

function trophy(interDepartment) {
  const svg = svgNode("svg", { viewBox: "0 0 150 152", class: "championship-trophy", "aria-hidden": "true" });
  svg.append(svgNode("path", {
    d: "M48 24h54v31c0 22-11 34-27 37-16-3-27-15-27-37zm4 45C33 69 24 54 24 35h24m50 34c19 0 28-15 28-34h-24M75 92v21m-15 0h30l10 15H50zm-18 15h66v13H42z",
    class: "trophy-body",
  }));
  svg.append(svgNode("path", {
    d: interDepartment ? "m75 36 4 10 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1z" : "m75 36 13 15-13 15-13-15z",
    class: "trophy-detail",
  }), svgNode("path", {
    d: interDepartment ? "M36 20 29 12m85 8 7-8M55 13l-3-8m43 8 3-8" : "m34 85-9 10m91-10 9 10M31 106l-8 3m96-3 8 3",
    class: "trophy-rays",
  }));
  return svg;
}

const positionMarks = {
  cb: { x: 246, y: 183, path: "M246 183C229 153 244 110 303 111S352 151 397 148" },
  rb: { x: 213, y: 328, path: "M213 328C287 359 366 365 425 327S469 262 505 257" },
};

function buildPitch() {
  const figure = element("figure", "tactics-board");
  const frame = element("div", "pitch-frame");
  const pitch = svgNode("svg", {
    class: "football-pitch", viewBox: "0 0 760 440", role: "img", "aria-labelledby": "football-pitch-title football-pitch-desc",
  });
  pitch.append(svgNode("title", { id: "football-pitch-title" }, "Illustrated football pitch"),
    svgNode("desc", { id: "football-pitch-desc" }, "A schematic showing centre-back and right-back positions with example movement lines."));
  const field = svgNode("g", { class: "pitch-markings" });
  field.append(svgNode("rect", { x: 48, y: 37, width: 664, height: 366, rx: 4 }));
  for (const x of [131, 214, 297, 463, 546, 629]) {
    field.append(svgNode("path", { d: "M" + x + " 37v366", class: "pitch-stripe" }));
  }
  field.append(svgNode("path", { d: "M380 37v366M48 114h122v212H48m664-212H590v212h122M48 173h48v94H48m664-94h-48v94h48M48 190H33v60h15m664-60h15v60h-15M170 174a69 69 0 0 1 0 92m420-92a69 69 0 0 0 0 92" }),
    svgNode("circle", { cx: 380, cy: 220, r: 52 }),
    svgNode("path", { d: "M59 37c0 7-4 11-11 11m664 0c-7 0-11-4-11-11M48 392c7 0 11 4 11 11m642 0c0-7 4-11 11-11" }));
  pitch.append(field);

  for (const [cx, cy] of [[127,220],[213,114],[242,261],[361,109],[343,294],[476,146],[495,298],[604,220]]) {
    pitch.append(svgNode("circle", { cx, cy, r: 6, class: "pitch-reference" }));
  }
  for (const position of footballPositions) {
    const { x, y, path } = positionMarks[position.id];
    const route = svgNode("g", { class: "pitch-route", "data-pitch-role": position.id });
    route.append(svgNode("path", { d: path, class: "pitch-route-base", pathLength: 1 }),
      svgNode("path", { d: path, class: "pitch-route-pulse", pathLength: 1 }));
    pitch.append(route);
    const token = svgNode("g", { class: "pitch-token", "data-pitch-role": position.id });
    token.append(svgNode("circle", { cx: x, cy: y, r: 28, class: "pitch-token-ring" }),
      svgNode("circle", { cx: x, cy: y, r: 22, class: "pitch-token-core" }),
      svgNode("text", { x, y: y + 6 }, position.abbreviation));
    pitch.append(token);
  }
  frame.append(pitch);
  const caption = element("figcaption", "pitch-caption");
  const controls = element("div", "pitch-controls");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Highlight a playing position");
  const description = element("p", "pitch-description");
  description.setAttribute("role", "status");
  const buttons = footballPositions.map((position) => {
    const button = element("button", "pitch-button", position.abbreviation);
    button.type = "button";
    button.setAttribute("aria-label", position.title + " (" + position.abbreviation + ")");
    button.addEventListener("click", () => highlight(position));
    controls.append(button);
    return button;
  });

  function highlight(position) {
    figure.dataset.position = position.id;
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(footballPositions[index].id === position.id)));
    description.replaceChildren(element("strong", "", position.title), " · " + position.description);
  }

  highlight(footballPositions[0]);
  const label = element("p", "eyebrow pitch-note", "Illustrative positioning");
  caption.append(controls, description, label);
  figure.append(frame, caption);
  observeMotion(figure);
  initPitchPointer(figure, frame);
  return figure;
}

function initPitchPointer(figure, frame) {
  let animation = 0;

  function reset() {
    cancelAnimationFrame(animation);
    animation = 0;
    frame.style.removeProperty("--pitch-x");
    frame.style.removeProperty("--pitch-y");
  }

  frame.addEventListener("pointermove", (event) => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== "mouse" || !figure.classList.contains("in-view")) return;
    cancelAnimationFrame(animation);
    animation = requestAnimationFrame(() => {
      animation = 0;
      if (!figure.classList.contains("in-view")) return;
      const bounds = frame.getBoundingClientRect();
      frame.style.setProperty("--pitch-x", (((event.clientX - bounds.left) / bounds.width - .5) * 10) + "px");
      frame.style.setProperty("--pitch-y", (((event.clientY - bounds.top) / bounds.height - .5) * 7) + "px");
    });
  }, { passive: true });
  frame.addEventListener("pointerleave", reset);
  reducedMotion.addEventListener("change", reset);
  finePointer.addEventListener("change", reset);
}

