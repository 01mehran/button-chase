"use strict";

// select elements;
const overlay = document.getElementById("overlay");
const yesButton = document.getElementById("yesBtn");
const successMessage = document.getElementById("successMessage");

document.addEventListener("DOMContentLoaded", () => {
  // show overlay and it's message;
  let overlayInterval = setInterval(() => {
    overlay.classList.remove("is-hidden");

    setTimeout(() => {
      overlay.classList.add("is-hidden");
    }, 5000);
  }, 15000);

  function showYesButtonHint() {
    successMessage.style.opacity = "1";

    setTimeout(() => {
      successMessage.style.opacity = "0";
    }, 3000);
  }

  // listeners;
  yesButton.addEventListener("mouseenter", showYesButtonHint);

  // clear interval;
  window.addEventListener("beforeunload", () => {
    clearInterval(overlayInterval);
  });
});
