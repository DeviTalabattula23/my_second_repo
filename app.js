var card = document.getElementById("resumeCard");
var flipBtn = document.getElementById("flipBtn");
var backBtn = document.getElementById("backBtn");
flipBtn.addEventListener("click", function () {
  card.classList.add("flipped");
});
backBtn.addEventListener("click", function () {
  card.classList.remove("flipped");
});
