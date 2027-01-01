'use strict';



/**
 * PRELOAD
 * 
 * loading will be end after document is loaded
 */

const preloader = document.querySelector("[data-preaload]");

window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});



/**
 * add event listener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

const trackAnalyticsEvent = function (eventName, callback) {
  window.dataLayer = window.dataLayer || [];

  const analyticsEvent = { event: eventName };
  if (callback) {
    analyticsEvent.eventCallback = callback;
    analyticsEvent.eventTimeout = 1000;
  }

  window.dataLayer.push(analyticsEvent);
}

document.querySelectorAll('a[href*="CARTA_ANKAWASI.pdf"]').forEach(function (link) {
  link.addEventListener("click", function () {
    trackAnalyticsEvent("menu_pdf_open");
  });
});

document.querySelectorAll('a[href*="google.com/maps"]').forEach(function (link) {
  link.addEventListener("click", function () {
    trackAnalyticsEvent("directions_click");
  });
});



/**
 * NAVBAR
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  const isOpen = navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");

  navTogglers.forEach(function (toggler) {
    if (toggler.tagName === "BUTTON") {
      toggler.setAttribute("aria-expanded", String(isOpen));
    }
  });
}

addEventOnElements(navTogglers, "click", toggleNavbar);



/**
 * HEADER & BACK TOP BTN
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

let lastScrollPos = 0;

const hideHeader = function () {
  const isScrollBottom = lastScrollPos < window.scrollY;
  if (isScrollBottom) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScrollPos = window.scrollY;
}

window.addEventListener("scroll", function () {
  if (window.scrollY >= 50) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
    hideHeader();
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * HERO SLIDER
 */

const heroSlider = document.querySelector("[data-hero-slider]");
const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");
const heroSliderToggleBtn = document.querySelector("[data-slider-toggle]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let currentSlidePos = 0;
let lastActiveSliderItem = heroSliderItems[0];
let isAutoSlidePaused = prefersReducedMotion.matches;

const updateSliderPos = function () {
  lastActiveSliderItem.classList.remove("active");
  const activeSliderItem = heroSliderItems[currentSlidePos];
  activeSliderItem.classList.add("active");

  const deferredImage = activeSliderItem.querySelector("img[data-slide-src]");
  if (deferredImage) {
    deferredImage.src = deferredImage.dataset.slideSrc;
    deferredImage.removeAttribute("data-slide-src");
  }

  lastActiveSliderItem = activeSliderItem;
}

const slideNext = function () {
  if (currentSlidePos >= heroSliderItems.length - 1) {
    currentSlidePos = 0;
  } else {
    currentSlidePos++;
  }

  updateSliderPos();
}

heroSliderNextBtn.addEventListener("click", slideNext);

const slidePrev = function () {
  if (currentSlidePos <= 0) {
    currentSlidePos = heroSliderItems.length - 1;
  } else {
    currentSlidePos--;
  }

  updateSliderPos();
}

heroSliderPrevBtn.addEventListener("click", slidePrev);

/**
 * auto slide
 */

let autoSlideInterval;

const stopAutoSlide = function () {
  clearInterval(autoSlideInterval);
  autoSlideInterval = null;
}

const updateSliderToggle = function () {
  heroSlider.classList.toggle("is-paused", isAutoSlidePaused);
  heroSliderToggleBtn.setAttribute("aria-pressed", String(isAutoSlidePaused));
  heroSliderToggleBtn.setAttribute(
    "aria-label",
    isAutoSlidePaused ? "Reanudar carrusel" : "Pausar carrusel"
  );
  heroSliderToggleBtn.querySelector("ion-icon").setAttribute(
    "name",
    isAutoSlidePaused ? "play-outline" : "pause-outline"
  );
}

const autoSlide = function () {
  if (isAutoSlidePaused) {
    return;
  }

  stopAutoSlide();
  autoSlideInterval = setInterval(function () {
    slideNext();
  }, 7000);
}

const toggleAutoSlide = function () {
  isAutoSlidePaused = !isAutoSlidePaused;
  updateSliderToggle();

  if (isAutoSlidePaused) {
    stopAutoSlide();
  } else {
    autoSlide();
  }
}

heroSliderToggleBtn.addEventListener("click", toggleAutoSlide);
updateSliderToggle();

const sliderControls = [heroSliderNextBtn, heroSliderPrevBtn, heroSliderToggleBtn];
addEventOnElements(sliderControls, "mouseover", stopAutoSlide);
addEventOnElements(sliderControls, "mouseout", autoSlide);
addEventOnElements(sliderControls, "focus", stopAutoSlide);
addEventOnElements(sliderControls, "blur", autoSlide);

const handleReducedMotionChange = function (event) {
  if (event.matches) {
    isAutoSlidePaused = true;
    stopAutoSlide();
    updateSliderToggle();
  }
}

if (prefersReducedMotion.addEventListener) {
  prefersReducedMotion.addEventListener("change", handleReducedMotionChange);
} else if (prefersReducedMotion.addListener) {
  prefersReducedMotion.addListener(handleReducedMotionChange);
}

window.addEventListener("load", autoSlide);



/**
 * PARALLAX EFFECT
 */

const parallaxItems = document.querySelectorAll("[data-parallax-item]");

let x, y;

const updateParallax = function (event) {

  x = (event.clientX / window.innerWidth * 10) - 5;
  y = (event.clientY / window.innerHeight * 10) - 5;

  // reverse the number eg. 20 -> -20, -5 -> 5
  x = x - (x * 2);
  y = y - (y * 2);

  for (let i = 0, len = parallaxItems.length; i < len; i++) {
    x = x * Number(parallaxItems[i].dataset.parallaxSpeed);
    y = y * Number(parallaxItems[i].dataset.parallaxSpeed);
    parallaxItems[i].style.transform = `translate3d(${x}px, ${y}px, 0px)`;
  }
}

if (!prefersReducedMotion.matches) {
  window.addEventListener("mousemove", updateParallax);
}



/**
 * RESERVATION DATE
 * Keep the sample reservation date from being set in the past.
 */

document.addEventListener('DOMContentLoaded', function() {
  const dateInput = document.querySelector('input[name="reservation-date"]');

  if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    dateInput.setAttribute("min", `${year}-${month}-${day}`);
  }
});

const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(reservationForm);
  const personCount = formData.get("person");
  const optionalMessage = String(formData.get("message") || "").trim();
  const reservationMessage = [
    "Hola, quiero solicitar una reserva en Ankawasi.",
    `Nombre: ${formData.get("name")}`,
    `Teléfono: ${formData.get("phone")}`,
    `Personas: ${personCount} ${personCount === "1" ? "persona" : "personas"}`,
    `Fecha: ${formData.get("reservation-date")}`,
    `Hora: ${formData.get("time")}`,
    optionalMessage ? `Mensaje: ${optionalMessage}` : ""
  ].filter(Boolean).join("\n");
  const whatsappUrl = `https://wa.me/51987163607?text=${encodeURIComponent(reservationMessage)}`;

  let navigationStarted = false;
  const navigateToWhatsApp = function () {
    if (navigationStarted) {
      return;
    }

    navigationStarted = true;
    window.location.assign(whatsappUrl);
  }

  trackAnalyticsEvent("reservation_whatsapp_click", navigateToWhatsApp);
  window.setTimeout(navigateToWhatsApp, 1100);
});

const lazyBackgroundElements = document.querySelectorAll("[data-background], [data-lazy-backgrounds]");
const lazyImages = document.querySelectorAll("img[data-lazy-src]");

const loadLazyBackground = function (element) {
  if (element.dataset.background) {
    element.style.backgroundImage = `url("${element.dataset.background}")`;
    delete element.dataset.background;
  }

  if (element.hasAttribute("data-lazy-backgrounds")) {
    element.classList.add("lazy-backgrounds-loaded");
    element.removeAttribute("data-lazy-backgrounds");
  }
}

const loadLazyImage = function (image) {
  image.src = image.dataset.lazySrc;
  image.removeAttribute("data-lazy-src");
}

if ("IntersectionObserver" in window) {
  const lazyImageObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        loadLazyImage(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "300px 0px" });

  lazyImages.forEach(function (image) {
    lazyImageObserver.observe(image);
  });

  const lazyBackgroundObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        loadLazyBackground(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "300px 0px" });

  lazyBackgroundElements.forEach(function (element) {
    lazyBackgroundObserver.observe(element);
  });
} else {
  lazyImages.forEach(loadLazyImage);
  lazyBackgroundElements.forEach(loadLazyBackground);
}