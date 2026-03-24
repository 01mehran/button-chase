"use strict";

// elements;
import { noButton, successMessage, yesButton } from "./elements.js";

// components;
import { moveNoButton } from "./handleMoveNoButton.js";
import { handleShowHideOverlay } from "./overlay.js";

document.addEventListener("DOMContentLoaded", () => {
  handleShowHideOverlay();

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
    clearInterval(handleShowHideOverlay);
  });
});
