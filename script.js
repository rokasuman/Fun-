const hateBtn = document.getElementById("hateBtn");
const hateWidth = hateBtn.offsetWidth;
const hateHeight = hateBtn.offsetHeight;

// Initial position
let posX = 50;
let posY = 150;

hateBtn.style.left = posX + "px";
hateBtn.style.top = posY + "px";

document.addEventListener("mousemove", (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const btnRect = hateBtn.getBoundingClientRect();
  const btnX = btnRect.left + hateWidth / 2;
  const btnY = btnRect.top + hateHeight / 2;

  // Calculate distance from cursor to button center
  const distX = mouseX - btnX;
  const distY = mouseY - btnY;
  const distance = Math.sqrt(distX * distX + distY * distY);

  // If mouse is close, move button away
  if (distance < 150) { // distance threshold
    const moveX = -(distX / distance) * (150 - distance);
    const moveY = -(distY / distance) * (150 - distance);

    posX = Math.min(Math.max(posX + moveX, 0), window.innerWidth - hateWidth);
    posY = Math.min(Math.max(posY + moveY, 0), window.innerHeight - hateHeight);

    hateBtn.style.left = posX + "px";
    hateBtn.style.top = posY + "px";
  }
});

function loveClick() {
  alert("❤️ I love you too!");
}
