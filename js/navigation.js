export function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".site-nav");
  const links = [...nav.querySelectorAll("a")];
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)));
  const compact = matchMedia("(max-width: 43.999rem)");
  let active = links[0];
  let frame = 0;

  function setExpanded(expanded) {
    toggle.setAttribute("aria-expanded", String(expanded));
    nav.classList.toggle("is-open", expanded);
    nav.inert = compact.matches && !expanded;
  }

  function syncLayout() {
    const focused = document.activeElement;
    toggle.hidden = !compact.matches;
    setExpanded(compact.matches && nav.contains(focused));
    if (!compact.matches && focused === toggle) active.focus();
    requestUpdate();
  }

  function update() {
    frame = 0;
    header.classList.toggle("is-scrolled", scrollY > 12);
    const readingLine = header.offsetHeight + innerHeight * 0.22;
    let index = 0;
    for (let i = 1; i < targets.length; i++) {
      if (targets[i].getBoundingClientRect().top <= readingLine) index = i;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) index = links.length - 1;
    if (links[index] !== active) {
      active.removeAttribute("aria-current");
      active = links[index];
      active.setAttribute("aria-current", "location");
    }
  }

  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  toggle.addEventListener("click", () => setExpanded(nav.inert));
  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !compact.matches || nav.inert) return;
    toggle.focus();
    setExpanded(false);
  });
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    targets[links.indexOf(link)].focus({ preventScroll: true });
    if (compact.matches) setExpanded(false);
  });

  function closeOutside(event) {
    if (compact.matches && !nav.inert && !header.contains(event.target)) setExpanded(false);
  }

  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", requestUpdate);
  addEventListener("hashchange", requestUpdate);
  compact.addEventListener("change", syncLayout);
  header.classList.add("nav-enhanced");
  syncLayout();
}
