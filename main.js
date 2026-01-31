"use strict";

const overlay = document.getElementById("overlay");

document.addEventListener("DOMContentLoaded", () => {
  // show overlay and it's message;
  let overlayInterval = setInterval(() => {
    overlay.classList.remove("is-hidden");

    setTimeout(() => {
      overlay.classList.add("is-hidden");
    }, 5000);
  }, 15000);

  // clear interval;
  window.addEventListener("beforeunload", () => {
    clearInterval(overlayInterval);
  });
});
