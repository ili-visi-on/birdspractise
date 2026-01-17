const openButton = document.querySelector(".open");
const closeButton = document.querySelector(".close");
const backdrop = document.querySelector(".backdrop");
const modal = document.querySelector(".modal");

openButton.addEventListener("click", function () {
  backdrop.classList.remove("hidden");
  setTimeout(function () {
    backdrop.classList.add("visual");
    modal.classList.add("modalVisual");
  }, 10);
});

closeButton.addEventListener("click", function () {
  backdrop.classList.remove("visual");
  modal.classList.remove("modalVisual");
  setTimeout(function () {
    backdrop.classList.add("hidden");
  }, 500);
});
