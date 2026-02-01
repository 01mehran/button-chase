"use strict";

import { moveNoButton } from "./handleMoveNoButton.js";

// select elements;
const overlay = document.getElementById("overlay");
const yesButton = document.getElementById("yesBtn");
const successMessage = document.getElementById("successMessage");
const noButton = document.getElementById("noBtn");

document.addEventListener("DOMContentLoaded", () => {
  // show overlay and it's message;
  let overlayInterval = setInterval(() => {
    overlay.classList.remove("hidden");

    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 5000);
  }, 15000);

  function showYesButtonHint() {
    successMessage.style.opacity = "1";

    setTimeout(() => {
      successMessage.style.opacity = "0";
    }, 3000);
  }

  // function moveNoButton() {
  //   const btnRec = noButton.getBoundingClientRect();
  //   const padding = 16;

  //   const maxX = window.innerWidth - btnRec.width - padding;
  //   const maxY = window.innerHeight - btnRec.height - padding;

  //   const randomX = padding + Math.random() * maxX;
  //   const randomY = padding + Math.random() * maxY;

  //   noButton.style.position = "fixed";
  //   noButton.style.left = `${randomX}px`;
  //   noButton.style.top = `${randomY}px`;
  // }

  // listeners;
  yesButton.addEventListener("click", showYesButtonHint);
  noButton.addEventListener("mouseenter", moveNoButton);

  // clear interval;
  window.addEventListener("beforeunload", () => {
    clearInterval(overlayInterval);
  });
});
