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
        collection.innerHTML+= "<div><img src='"+ element.image +"' alt=''></div>"
    });
  } catch (erreur) {
    console.error(erreur.message);
  }
}

getSeriesData()

// Modals

const modale = document.querySelector(".modale");
const seriesCard = document.querySelector(".series_card");
const closeModaleBtn = document.getElementById("close-modale");

seriesCard.addEventListener("click", () => {
  modale.classList.add("active");
});
closeModaleBtn.addEventListener("click", () => {
  modale.classList.remove("active");
});