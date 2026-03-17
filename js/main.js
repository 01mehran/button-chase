"use strict";

// elements;
import { noButton, overlay, successMessage, yesButton } from "./elements.js";

// components;
import { moveNoButton } from "./handleMoveNoButton.js";

document.addEventListener("DOMContentLoaded", () => {
  // show overlay;
  let overlayInterval = setInterval(() => {
    overlay.classList.remove("hidden");

    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 5000);
  }, 20000);
  function showYesButtonHint() {
    successMessage.style.opacity = "1";

    setTimeout(() => {
      successMessage.style.opacity = "0";
    }, 3000);
  }

  // listeners;
  yesButton.addEventListener("click", showYesButtonHint);
  noButton.addEventListener("mouseenter", moveNoButton);

  // clear interval;
  window.addEventListener("beforeunload", () => {
    clearInterval(overlayInterval);
  });
});
