const modale = document.querySelector(".modale");
const seriesCard = document.querySelector(".series_card");
const closeModaleBtn = document.getElementById("close-modale");

seriesCard.addEventListener("click", () => {
  modale.classList.add("active");
});
closeModaleBtn.addEventListener("click", () => {
  modale.classList.remove("active");
});
