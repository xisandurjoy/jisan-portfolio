const exhibits = [
  ["sorting", "Sorting visualizer", "Compare how five algorithms move the same data.", () => import("./playground-sort.js")],
  ["pathfinding", "Pathfinding", "Draw a maze and compare shortest-path searches.", () => import("./playground-path.js")],
  ["particles", "Particle field", "Shape a live canvas with attraction, repulsion and motion.", () => import("./playground-physics.js")],
  ["terminal", "Developer terminal", "Explore the portfolio through a small command interface.", () => import("./playground-terminal.js")],
];

export function renderPlayground(section) {
  const container = section.querySelector("[data-experiments]");
  for (const [id, title, description, load] of exhibits) {
    const exhibit = document.createElement("details");
    exhibit.className = "play-exhibit";
    exhibit.id = "experiment-" + id;
    exhibit.name = "playground-exhibits";
    const summary = document.createElement("summary");
    const heading = document.createElement("span");
    heading.className = "play-exhibit-title";
    heading.textContent = title;
    const intro = document.createElement("span");
    intro.className = "play-exhibit-description";
    intro.textContent = description;
    const arrow = document.createElement("span");
    arrow.className = "play-exhibit-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    summary.append(heading, intro, arrow);

    const body = document.createElement("div");
    body.className = "play-body";
    let mounted = false;
    let loading = false;
    exhibit.addEventListener("toggle", async () => {
      if (!exhibit.open || mounted || loading) return;
      loading = true;
      body.textContent = "Opening exhibit…";
      body.setAttribute("aria-busy", "true");
      try {
        const module = await load();
        body.replaceChildren();
        module.mount(body, exhibit);
        mounted = true;
      } catch (error) {
        body.textContent = "The exhibit could not open. Close and reopen it to retry.";
        console.error(error);
      } finally {
        loading = false;
        body.removeAttribute("aria-busy");
      }
    });
    exhibit.append(summary, body);
    container.append(exhibit);
  }
}

