const button = document.getElementById("reveal-button");
const message = document.getElementById("birthday-message");

button.addEventListener("click", function () {

    message.hidden = !message.hidden;

    button.textContent = message.hidden
        ? "open the letter :3"
        : "close the letter :3";

});