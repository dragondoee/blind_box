const page = document.body.dataset.page;
const api_url = "https://api-hirono-dimoo.onrender.com/api";
const collection = document.querySelector(".collection_grid");

async function getSeriesData() {
  try {
    const reponse = await fetch(api_url+"/series?collection=" + page);
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const resultat = await reponse.json();
    resultat.series.forEach(element => {
        collection.innerHTML+= `
        <button type="button" class="serie_btn" data-id="${element.id}">
            <img src="${element.image}" alt="${element.name}">
        </button>`
    });
  } catch (erreur) {
    console.error(erreur.message);
  }
}

getSeriesData()

// Modals
const modale = document.querySelector(".modale");
const closeModaleBtn = document.getElementById("close-modale");

async function showModal(serie_id) {
  try {
    const reponse = await fetch(api_url+"/series/" + serie_id);
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const resultat = await reponse.json();

    const modalInfos = document.getElementById("modale-informations");

    modalInfos.innerHTML =`
        <img src="${resultat.image}" alt="">
        <div class="modale-text">
          <p id="modale-title">${resultat.name}</p>
          <p id="modale-desc">${resultat.description}</p>
          <a href="${resultat.product_url}" class="button">See the Blind box</a>
        </div>`
    
    modale.classList.add("active");
  } catch (erreur) {
    console.error(erreur.message);
  }
}

collection.addEventListener("click", (e) => {
    const bouton = e.target.closest('.serie_btn');
    if (!bouton) return;
    
    const id = bouton.dataset.id;
    showModal(id);
});

closeModaleBtn.addEventListener("click", () => {
  modale.classList.remove("active");
});