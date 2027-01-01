'use strict';

/**
 * MODAL POPUP
 * 
 * Modal que se abre automáticamente al cargar la página
 * Se puede cerrar haciendo clic en la X o fuera del modal
 */

// Obtener elementos del modal
const modal = document.getElementById("imageModal");
const modalClose = document.querySelector(".modal-close");
const modalImage = modal.querySelector("img[data-lazy-src]");

// Abrir modal después de que la página cargue
window.addEventListener("load", function() {
  setTimeout(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const isDecemberWindow = [2027, 2028].includes(currentYear)
      && currentDate.getMonth() === 11
      && currentDate.getDate() >= 1
      && currentDate.getDate() <= 29;
    const shownYear = localStorage.getItem("ankawasiModalShownYear");

    if (!isDecemberWindow || shownYear === String(currentYear)) {
      return;
    }

    localStorage.setItem("ankawasiModalShownYear", String(currentYear));
    if (modalImage && modalImage.dataset.lazySrc) {
      modalImage.src = modalImage.dataset.lazySrc;
      modalImage.removeAttribute("data-lazy-src");
    }

    modal.classList.add("show");
  }, 1000); // Espera 1 segundo después de cargar

  const currentDate = new Date();
  const isFireworksWindow = currentDate.getFullYear() === 2027
    && currentDate.getMonth() === 0
    && currentDate.getDate() <= 7;

  if (!isFireworksWindow) {
    return;
  }

  const fireworks = document.createElement("div");
  fireworks.className = "fireworks";
  fireworks.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 5; i++) {
    const firework = document.createElement("span");
    firework.className = "firework";
    fireworks.appendChild(firework);
  }

  document.body.appendChild(fireworks);

  const endOfWindow = new Date(2027, 0, 8);
  setTimeout(function() {
    fireworks.remove();
  }, endOfWindow.getTime() - currentDate.getTime());
});

// Cerrar modal al hacer clic en la X
modalClose.addEventListener("click", function() {
  modal.classList.remove("show");
});

// Cerrar modal al hacer clic fuera de la imagen
modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

// Cerrar modal con la tecla ESC
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape" && modal.classList.contains("show")) {
    modal.classList.remove("show");
  }
});
