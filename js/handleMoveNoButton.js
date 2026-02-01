const noButton = document.getElementById("noBtn");

export function moveNoButton() {
  const btnRec = noButton.getBoundingClientRect();
  const padding = 16;

  const maxX = window.innerWidth - btnRec.width - padding;
  const maxY = window.innerHeight - btnRec.height - padding;

  const randomX = padding + Math.random() * maxX;
  const randomY = padding + Math.random() * maxY;

  noButton.style.position = "fixed";
  noButton.style.left = `${randomX}px`;
  noButton.style.top = `${randomY}px`;
}
