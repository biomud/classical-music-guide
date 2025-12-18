const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const toggles = document.querySelectorAll(".period-toggle");
toggles.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".period");
    if (!card) return;
    const extra = card.querySelector(".period-extra");
    if (!extra) return;

    const isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isOpen));
    btn.textContent = isOpen ? "Show listening focus" : "Hide listening focus";
    extra.hidden = isOpen;
  });
});

const modeToggle = document.getElementById("modeToggle");
const modeText = document.getElementById("modeText");

if (modeToggle && modeText) {
  modeToggle.addEventListener("click", () => {
    const on = document.body.classList.toggle("detail-mode");
    modeToggle.setAttribute("aria-pressed", String(on));
    modeToggle.textContent = on ? "Switch to “Story Mode”" : "Switch to “Detail Mode”";
    modeText.textContent = on
      ? "Current mode: Detail Mode (structure, technique, clarity)."
      : "Current mode: Story Mode (high-level, emotional).";
  });
}
