(() => {
  "use strict";

  const figure = document.querySelector("[data-cw-bottleneck]");
  if (!figure) return;

  const controls = figure.querySelector("[data-cw-controls]");
  const buttons = controls.querySelectorAll("button[data-cw-beta]");
  const panels = figure.querySelectorAll("[data-cw-panel]");
  const status = figure.querySelector("[data-cw-status]");

  function select(button) {
    const beta = button.dataset.cwBeta;
    for (const item of buttons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    for (const panel of panels) {
      for (const point of panel.querySelectorAll("[data-cw-point]")) {
        const selected = point.dataset.cwPoint === beta;
        point.classList.toggle("is-selected", selected);
        if (selected) {
          const label = point.querySelector("text").textContent;
          panel.querySelector("[data-cw-reading]").textContent = "≈ " + label + " m";
        }
      }
    }
    status.textContent = button.dataset.cwComment;
  }

  for (const button of buttons) {
    button.addEventListener("click", () => select(button));
  }
  controls.hidden = false;
})();
