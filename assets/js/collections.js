const page = document.body.dataset.page;
const apiUrl = "https://api-hirono-dimoo.onrender.com/api";
const collection = document.querySelector(".collection-grid");

async function getSeriesData() {
  try {
    const reponse = await fetch(apiUrl + "/series?collection=" + page);
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const resultat = await reponse.json();
    resultat.series.forEach(element => {
        collection.innerHTML+= `
        <button type="button" class="serie-btn" data-id="${element.id}">
            <img src="${element.image}" alt="${element.name}">
        </button>`
    });
  } catch (erreur) {
    console.error(erreur.message);
  }
}

getSeriesData()

// Modals
const modal = document.querySelector(".modal");
const closeModalBtn = document.getElementById("close-modal");

async function modalContent(serieId) {
  try {
    const reponse = await fetch(apiUrl + "/series/" + serieId);
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const resultat = await reponse.json();

    const modalInfos = document.getElementById("modal-informations");

    modalInfos.innerHTML =`
        <img src="${resultat.image}" alt="">
        <div class="modal-text">
          <h2 id="modal-title">${resultat.name}</h2>
          <p id="modal-desc">${resultat.description}</p>
          <a href="${resultat.product_url}" title="Pop mart blind box - new tab" class="button" target="_blank">See the Blind box</a>
        </div>`
    
    modal.showModal();
  } catch (erreur) {
    console.error(erreur.message);
  }
}

collection.addEventListener("click", (e) => {
    const bouton = e.target.closest('.serie-btn');
    if (!bouton) return;
    
    const id = bouton.dataset.id;
    modalContent(id);
});

closeModalBtn.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});