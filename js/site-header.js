(() => {
  const trigger = document.getElementById("about-button");
  const overlay = document.getElementById("about-overlay");
  if (!trigger || !overlay) return;
  const closeButton = overlay.querySelector(".about-close");
  let previousFocus = null;

  function closeAbout() {
    overlay.classList.remove("visible");
    trigger.setAttribute("aria-expanded", "false");
    previousFocus?.focus();
  }

  trigger.addEventListener("click", () => {
    previousFocus = document.activeElement;
    trigger.setAttribute("aria-expanded", "true");
    overlay.classList.add("visible");
    closeButton.focus();
  });
  closeButton.addEventListener("click", closeAbout);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeAbout();
  });
  document.addEventListener("keydown", (event) => {
    if (!overlay.classList.contains("visible")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeAbout();
    }
    if (event.key === "Tab") {
      const links = overlay.querySelectorAll("a[href], button");
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
