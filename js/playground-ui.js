import { element } from "./project-ui.js";
export { element };

export function control(label, input) {
  const wrapper = element("label", "play-control");
  wrapper.append(element("span", "", label), input);
  return wrapper;
}

export function button(label, action, primary = false) {
  const node = element("button", "play-button" + (primary ? " play-primary" : ""), label);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

export function options(entries) {
  const select = element("select");
  for (const [value, label] of entries) select.append(new Option(label, value));
  return select;
}

export function range(min, max, value) {
  const input = element("input");
  input.type = "range";
  Object.assign(input, { min, max, value });
  return input;
}

export function status(text) {
  const output = element("p", "play-status", text);
  output.setAttribute("role", "status");
  return output;
}

// One on-demand frame loop per mounted scene. Closing its disclosure or hiding the
// scene suspends playback without advancing its clock while it is out of view.
export function frameLoop(scene, exhibit, step) {
  let visible = !("IntersectionObserver" in window);
  let running = false;
  let frame = 0;
  let previous = 0;

  function draw(now) {
    frame = 0;
    if (!running || !visible || !exhibit.open || document.hidden) return;
    const dt = previous ? Math.min(now - previous, 55) : 16;
    previous = now;
    step(dt);
    sync();
  }

  function sync() {
    if (running && visible && exhibit.open && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(frame);
      frame = previous = 0;
    }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.01 }).observe(scene);
  }
  exhibit.addEventListener("toggle", sync);
  document.addEventListener("visibilitychange", sync);
  return (active) => { running = active; sync(); };
}

