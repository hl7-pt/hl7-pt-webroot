"use strict";
const search = document.getElementById("search");
const groups = ["featured", "projects"];
const normalise = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-PT");
function filterGuides() {
  const query = normalise(search.value.trim());
  let total = 0;
  for (const group of groups) {
    const cards = [...document.querySelectorAll(`#${group}-grid [data-guide]`)];
    let visible = 0;
    for (const card of cards) {
      card.hidden = !normalise(card.dataset.guide).includes(query);
      if (!card.hidden) visible++;
    }
    document.getElementById(`${group}-empty`).hidden = visible > 0;
    total += visible;
  }
  document.getElementById("results").textContent = `${total} ${total === 1 ? "resultado" : "resultados"}`;
}
search.addEventListener("input", filterGuides);
document.getElementById("search-tools").hidden = false;
filterGuides();
