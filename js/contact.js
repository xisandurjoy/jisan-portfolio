import { profile } from "./data.js";

export function initContact() {
  const schemes = { email: "mailto:", phone: "tel:" };
  for (const link of document.querySelectorAll("[data-contact]")) {
    const kind = link.dataset.contact;
    link.href = (schemes[kind] ?? "") + profile.contact[kind];
    if (link.hasAttribute("data-contact-value")) link.textContent = profile.contact[kind];
  }

  for (const name of document.querySelectorAll("[data-footer-name]")) name.textContent = profile.name;
  for (const year of document.querySelectorAll("[data-year]")) year.textContent = String(new Date().getFullYear());

  const { path, available } = profile.resume;
  if (available) {
    for (const link of document.querySelectorAll("[data-resume-link]")) link.href = path;
  }

  const floatingContact = document.querySelector(".whatsapp");
  if (floatingContact) {
    document.addEventListener("focusin", ({ target }) => {
      if (floatingContact.contains(target) ||
          !target.matches("a, button, input, select, textarea, summary, [role=button], [role=tab], canvas[tabindex]")) return;
      requestAnimationFrame(() => {
        if (document.activeElement !== target) return;
        const control = target.getBoundingClientRect();
        const contact = floatingContact.getBoundingClientRect();
        if (control.bottom > contact.top && control.top < contact.bottom &&
            control.right > contact.left && control.left < contact.right) {
          window.scrollBy({ top: control.bottom - contact.top + 8, behavior: "instant" });
        }
      });
    });
  }

  const copyButton = document.querySelector("[data-copy-email]");
  if (!copyButton) return;
  const feedback = document.querySelector("[data-copy-feedback]");
  const address = document.querySelector(".contact-copy [data-contact=email]");
  copyButton.disabled = false;
  copyButton.addEventListener("click", async () => {
    feedback.textContent = "";
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      feedback.textContent = "Email copied.";
    } catch {
      const selection = window.getSelection();
      if (!selection) {
        feedback.textContent = "Copy the email address shown above.";
        return;
      }
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Email selected. Use your device’s Copy command.";
    }
  });
}

