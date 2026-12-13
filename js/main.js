import { profile } from "./data.js";
import { initContact } from "./contact.js";
import { initAnimations } from "./animations.js";
import { initHeroCanvas } from "./hero-canvas.js";
import { initPointerEffects } from "./pointer.js";
import { initNavigation } from "./navigation.js";
import { renderPlayground } from "./playground.js";
import { initCommandPalette } from "./command-palette.js";
import { renderProjects } from "./projects.js";
import { renderExpertise } from "./expertise.js";
import { renderEducation, renderAthletics } from "./journey.js";

function initProfile() {
  const portrait = document.querySelector("[data-profile-image]");
  if (portrait.getAttribute("src") !== profile.image.src) portrait.src = profile.image.src;
  portrait.alt = profile.image.alt;
  portrait.width = profile.image.width;
  portrait.height = profile.image.height;

  for (const element of document.querySelectorAll("[data-profile]")) {
    element.textContent = profile[element.dataset.profile];
  }
}

initProfile();
initContact();
const revealProject = renderProjects(document.querySelector("[data-projects]"));
document.querySelector("[data-project-index]").hidden = false;
const chooseTechnology = renderExpertise(document.querySelector("[data-expertise]"));
renderEducation(document.querySelector("[data-education]"));
renderAthletics(document.querySelector("[data-leadership]"));
renderPlayground(document.getElementById("playground"));
initCommandPalette(true);

function resolvePortfolioLink(initial = false) {
  const id = location.hash.slice(1);
  let target;
  if (id.startsWith("technology-") && chooseTechnology(id.slice("technology-".length))) {
    target = document.getElementById("technology-title");
  } else if (id.startsWith("experiment-")) {
    const exhibit = document.getElementById(id);
    if (exhibit) {
      exhibit.open = true;
      target = exhibit.querySelector("summary");
    }
  } else {
    target = revealProject(id);
    if (!target && ["home", "about", "projects", "skills", "education", "leadership", "playground", "contact", "resume", "all-projects"].includes(id)) {
      target = document.getElementById(id);
    }
  }
  if (!target) return;
  target.scrollIntoView({ behavior: initial ? "instant" : "auto" });
  if (!initial) {
    if (!target.hasAttribute("tabindex") && !target.matches("summary")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
}

if (performance.getEntriesByType("navigation")[0]?.type === "navigate") resolvePortfolioLink(true);
else if (location.hash.startsWith("#technology-") || location.hash.startsWith("#experiment-")) resolvePortfolioLink(true);
window.addEventListener("hashchange", () => resolvePortfolioLink());
initNavigation();
const hero = document.querySelector(".hero");
initAnimations(hero);
initHeroCanvas(hero, initPointerEffects(hero));
