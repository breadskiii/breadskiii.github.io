const button = document.getElementById("reveal-button");
const message = document.getElementById("birthday-message");

button.addEventListener("click", function () {

    message.hidden = !message.hidden;

    button.textContent = message.hidden
        ? "open the letter :3"
        : "close the letter :3";

});
function createHeartBurst(button) {
  const rect = button.getBoundingClientRect();

  const particles = ["♥", "♡", "✦", "✨"];

  for (let i = 0; i < 14; i++) {
    const particle = document.createElement("span");

    particle.className = "heart-burst";
    particle.textContent =
      particles[Math.floor(Math.random() * particles.length)];

    const angle = Math.random() * Math.PI * 2;
    const distance = 45 + Math.random() * 85;

    particle.style.setProperty("--start-x", `${rect.left + rect.width / 2}px`);
    particle.style.setProperty("--start-y", `${rect.top + rect.height / 2}px`);
    particle.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1200);
  }
}

if (!letter.classList.contains("show")) {
  createHeartBurst(letterButton);
}
