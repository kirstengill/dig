document.addEventListener("DOMContentLoaded", () => {
  const year = new Date().getFullYear();
  const footer = document.querySelector(".footer-content");
  if (footer) {
    const note = document.createElement("p");
    note.textContent = `© ${year} Bzte Bandit. All rights reserved.`;
    note.style.color = "#9fb0ca";
    footer.appendChild(note);
  }
});
