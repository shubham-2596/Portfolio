
// ===== Floating Game Widget =====

const gameFloatButton = document.getElementById("gameFloatButton");
const gamePopup = document.getElementById("gamePopup");
const gamePopupClose = document.getElementById("gamePopupClose");

function toggleGamePopup() {
  const isOpen = gamePopup.classList.toggle("active");

  gameFloatButton.setAttribute("aria-expanded", isOpen);
}

gameFloatButton.addEventListener("click", toggleGamePopup);

gamePopupClose.addEventListener("click", () => {
  gamePopup.classList.remove("active");
  gameFloatButton.setAttribute("aria-expanded", "false");
});

// Close popup when clicking outside
document.addEventListener("click", (event) => {
  const widget = document.getElementById("gameFloatWidget");

  if (!widget.contains(event.target)) {
    gamePopup.classList.remove("active");
    gameFloatButton.setAttribute("aria-expanded", "false");
  }
});
