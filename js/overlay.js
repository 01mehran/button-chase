import { overlay } from "./elements.js";

export const handleShowHideOverlay = () => {
  let overlayInterval = setInterval(() => {
    overlay.classList.remove("hidden");

    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 5000);
  }, 20000);

  return overlayInterval;
};
