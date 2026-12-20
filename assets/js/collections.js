const page = document.body.dataset.page;
const apiUrl = "https://api-hirono-dimoo.onrender.com/api";
const collection = document.querySelector(".collection-grid");

const modal = document.querySelector(".modal");
const closeModalBtn = document.getElementById("close-modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalLink = document.getElementById("modal-link");


async function fetchJson(path) {
  const response = await fetch(apiUrl + path);
  if (!response.ok) {
    throw new Error(`Response status : ${response.status}`);
  }
  return response.json();
}

async function renderSeries() {
  try {
    const { series } = await fetchJson("/series?collection=" + page);
    collection.innerHTML = series
      .map(
        (serie) => `
      <button type="button" class="serie-btn" data-id="${serie.id}">
        <img src="${serie.image}" alt="${serie.name}">
      </button>`,
      )
      .join("");
  } catch (error) {
    console.error(error.message);
  }
}

renderSeries();

// Modals
async function openSerieModal(serieId) {
  try {
    const result = await fetchJson("/series/" + serieId);

    modalImage.src = result.image;
    modalTitle.textContent = result.name;
    modalDesc.textContent = result.description;
    modalLink.href = result.product_url;

    modal.showModal();
  } catch (error) {
    console.error(error.message);
  }
}

collection.addEventListener("click", (e) => {
  const button = e.target.closest(".serie-btn");
  if (!button) return;

  const id = button.dataset.id;
  if (!modal.open){
    openSerieModal(id);
  }
});

closeModalBtn.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});
