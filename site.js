const menu = document.querySelector(".mobile-nav");

menu.querySelector("nav").addEventListener("click", (event) => {
  if (event.target.closest("a")) menu.open = false;
});

menu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

const filters = document.querySelectorAll(".shop-filters button");
const shades = document.querySelectorAll(".shop-grid li");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((button) => button.setAttribute("aria-pressed", String(button === filter)));
    shades.forEach((shade) => {
      shade.hidden = filter.dataset.filter !== "all" && shade.dataset.family !== filter.dataset.filter;
    });
  });
});

const shadeDialog = document.querySelector("#shade-dialog");
const shadeImage = document.querySelector("#shade-image");
const shadeName = document.querySelector("#shade-name");
const shadeTone = document.querySelector("#shade-tone");
const shadeLength = document.querySelector("#shade-length");
const hairSelection = document.querySelector("#hair-selection");
const hairSummary = document.querySelector("#hair-selection-summary");

document.querySelector(".shop-grid").addEventListener("click", (event) => {
  const card = event.target.closest(".product-card");
  if (!card) return;

  shadeName.textContent = card.querySelector(".product-name").textContent;
  shadeTone.textContent = card.querySelector(".product-tone").textContent;
  shadeImage.src = card.querySelector("img").src;
  shadeImage.alt = shadeName.textContent + " hair extension sample";
  shadeLength.value = "";
  shadeDialog.showModal();
});

document.querySelector("#shade-enquiry").addEventListener("click", () => {
  hairSummary.textContent = [shadeName.textContent, shadeLength.value || "Help me choose a length"].join(" · ");
  hairSelection.hidden = false;
  shadeDialog.close();
  hairSelection.focus({ preventScroll: true });
});
