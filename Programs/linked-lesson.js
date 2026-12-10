const preview = document.getElementById("linked-preview");
const toggle = document.getElementById("highlight-button");
const statusText = document.getElementById("linked-status");

toggle.addEventListener("click", () => {
    const highlighted = preview.classList.toggle("is-highlighted");
    toggle.setAttribute("aria-pressed", String(highlighted));
    statusText.textContent = highlighted ? "Highlight is on." : "Highlight is off.";
});
