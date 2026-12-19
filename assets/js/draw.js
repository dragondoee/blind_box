const modale = document.querySelector(".modale");
const submitBtn = document.getElementById("submit");
const closeModaleBtn = document.getElementById("close-modale");

submitBtn.addEventListener("click", () => {
  modale.classList.add("active");
});
closeModaleBtn.addEventListener("click", () => {
  modale.classList.remove("active");
});
